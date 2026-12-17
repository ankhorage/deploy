import type { DeploymentExecutionResult } from '../../domain/DeploymentExecutionResult';
import type { DeploymentPlan } from '../../domain/DeploymentPlan';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';
import type { WebDeploymentPublishIntent } from '../../domain/WebDeploymentPublishIntent';
import { executeDeploymentPlan } from '../../engine/executeDeploymentPlan';
import { inspectRegisteredDeploymentProviderSetup } from '../../features/provider-registry/adapters/inbound/inspectRegisteredDeploymentProviderSetup.js';
import { cleanupWebArtifact } from '../../targets/web/prepareWebArtifact';
import { createPreflightDeploymentExecution } from '../utils/createPreflightDeploymentExecution.js';
import { executeNoChangeDeploymentPlanAsync } from '../utils/executeNoChangeDeploymentPlanAsync.js';
import { finalizeDeploymentExecutionAsync } from '../utils/finalizeDeploymentExecutionAsync.js';

import { areDeploymentPlansEqual } from './areDeploymentPlansEqual';
import { createProjectWebDeploymentPlan } from './createProjectWebDeploymentPlan';
import { executeProjectWebStep } from './executeProjectWebStep';
import type { ProjectWebDeploymentAccess } from './ProjectWebDeploymentAccess';
import type { ProjectWebDeploymentExecution } from './ProjectWebDeploymentExecution';
import type { ProjectWebDeploymentInspection } from './ProjectWebDeploymentInspection';
import type { ProjectWebDeploymentRuntime } from './ProjectWebDeploymentRuntime';
import { projectWebDeploymentRuntime } from './ProjectWebDeploymentRuntime';
import type { ProjectWebExecutionState } from './ProjectWebExecutionState';
import { recordProjectWebDeployment } from './recordProjectWebDeployment';
import { resolveProjectWebDeploymentAccess } from './resolveProjectWebDeploymentAccess';
import { resolveWebProviderPort } from './resolveWebProviderPort.js';
import { setupBlockingOutcome } from './setupBlockingOutcome';

export interface ExecuteProjectWebDeploymentOptions extends ProjectWebDeploymentAccess {
  readonly inspection: ProjectWebDeploymentInspection;
  readonly plan: DeploymentPlan;
  readonly intent?: WebDeploymentPublishIntent;
}

export function executeProjectWebDeployment(
  options: ExecuteProjectWebDeploymentOptions,
): Promise<ProjectWebDeploymentExecution> {
  return executeProjectWebDeploymentWithRuntime(options, projectWebDeploymentRuntime);
}

export async function executeProjectWebDeploymentWithRuntime(
  options: ExecuteProjectWebDeploymentOptions,
  runtime: ProjectWebDeploymentRuntime,
): Promise<ProjectWebDeploymentExecution> {
  const expected = createProjectWebDeploymentPlan(options.inspection);
  if (!areDeploymentPlansEqual(expected, options.plan)) {
    return fromPreflight(failedOutcome('WEB_PLAN_MISMATCH', 'Web deployment plan is invalid.'));
  }
  if (options.plan.steps.length === 0) return executeNoChange(options.plan);
  if (options.plan.steps[0]?.id === 'web:remove') return executeRemove(options, runtime);

  const access = resolveProjectWebDeploymentAccess(options);
  const resolved = resolveWebProviderPort(options.inspection.desired, runtime);
  if (!resolved.ok) return fromPreflight({ status: 'failed', error: resolved.failure });
  const setup = await inspectRegisteredDeploymentProviderSetup({
    registration: resolved.value.registration,
    projectRoot: options.inspection.projectRoot,
    target: 'web',
    capability: 'publish',
    ...access,
  });
  const blocker = setupBlockingOutcome(setup);
  if (blocker !== null) return fromPreflight(blocker);

  return executeMutableWebPlan(options, access, runtime);
}

async function executeMutableWebPlan(
  options: ExecuteProjectWebDeploymentOptions,
  access: ReturnType<typeof resolveProjectWebDeploymentAccess>,
  runtime: ProjectWebDeploymentRuntime,
): Promise<ProjectWebDeploymentExecution> {
  const state: ProjectWebExecutionState = { artifact: null, publication: null, verification: null };
  let execution: DeploymentExecutionResult;
  try {
    execution = await executeDeploymentPlan({
      plan: options.plan,
      executeStep: (step) =>
        executeProjectWebStep({
          step,
          projectRoot: options.inspection.projectRoot,
          desired: options.inspection.desired,
          ...(options.inspection.desiredRevision === undefined
            ? {}
            : { expectedRevision: options.inspection.desiredRevision }),
          intent: options.intent ?? { mode: 'preview' },
          access,
          runtime,
          state,
        }),
    });
  } finally {
    if (state.artifact !== null) await cleanupWebArtifact(state.artifact.directory);
  }
  return finalizeExecution(options, execution, state, runtime);
}

async function finalizeExecution(
  options: ExecuteProjectWebDeploymentOptions,
  execution: DeploymentExecutionResult,
  state: ProjectWebExecutionState,
  runtime: ProjectWebDeploymentRuntime,
): Promise<ProjectWebDeploymentExecution> {
  return finalizeDeploymentExecutionAsync({
    execution,
    publication: state.publication,
    verification: state.verification,
    createResult: (historyRecorded) => result(execution, state, historyRecorded),
    recordAsync: ({ publication, verification }) =>
      recordProjectWebDeployment({
        inspection: options.inspection,
        plan: options.plan,
        execution,
        verification,
        publication,
        recordedAt: runtime.now().toISOString(),
      }),
  });
}

function executeNoChange(plan: DeploymentPlan): Promise<ProjectWebDeploymentExecution> {
  return executeNoChangeDeploymentPlanAsync(plan);
}

async function executeRemove(
  options: ExecuteProjectWebDeploymentOptions,
  runtime: ProjectWebDeploymentRuntime,
): Promise<ProjectWebDeploymentExecution> {
  const state: ProjectWebExecutionState = { artifact: null, publication: null, verification: null };
  const access = resolveProjectWebDeploymentAccess(options);
  const execution = await executeDeploymentPlan({
    plan: options.plan,
    executeStep: (step) =>
      executeProjectWebStep({
        step,
        projectRoot: options.inspection.projectRoot,
        desired: options.inspection.desired,
        intent: options.intent ?? { mode: 'preview' },
        access,
        runtime,
        state,
      }),
  });
  return result(execution, state, false);
}

function fromPreflight(outcome: DeploymentStepOutcome): ProjectWebDeploymentExecution {
  return createPreflightDeploymentExecution(outcome, {
    code: 'WEB_PREFLIGHT_FAILED',
    message: 'Web deployment preflight failed.',
  });
}

function failedOutcome(code: string, message: string): DeploymentStepOutcome {
  return { status: 'failed', error: { code, message, target: 'web' } };
}

function result(
  execution: DeploymentExecutionResult,
  state: ProjectWebExecutionState,
  historyRecorded: boolean,
): ProjectWebDeploymentExecution {
  return {
    execution,
    publication: state.publication,
    verification: state.verification,
    historyRecorded,
  };
}
