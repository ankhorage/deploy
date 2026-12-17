import type { DeploymentExecutionResult } from '../../domain/DeploymentExecutionResult';
import type { DeploymentPlan } from '../../domain/DeploymentPlan';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';
import { executeDeploymentPlan } from '../../engine/executeDeploymentPlan';
import { inspectRegisteredDeploymentProviderSetup } from '../../features/provider-registry/adapters/inbound/inspectRegisteredDeploymentProviderSetup.js';
import { areDeploymentPlansEqual } from '../areDeploymentPlansEqual';
import { createPreflightDeploymentExecution } from '../utils/createPreflightDeploymentExecution.js';
import { executeNoChangeDeploymentPlanAsync } from '../utils/executeNoChangeDeploymentPlanAsync.js';
import { finalizeDeploymentExecutionAsync } from '../utils/finalizeDeploymentExecutionAsync.js';
import { projectSetupBlockingOutcome } from '../setupBlockingOutcome';
import { createProjectAndroidDeploymentPlan } from './createProjectAndroidDeploymentPlan';
import { executeProjectAndroidStep } from './executeProjectAndroidStep';
import type { ProjectAndroidDeploymentAccess } from './ProjectAndroidDeploymentAccess';
import type { ProjectAndroidDeploymentExecution } from './ProjectAndroidDeploymentExecution';
import type { ProjectAndroidDeploymentInspection } from './ProjectAndroidDeploymentInspection';
import type { ProjectAndroidDeploymentRuntime } from './ProjectAndroidDeploymentRuntime';
import { projectAndroidDeploymentRuntime } from './ProjectAndroidDeploymentRuntime';
import type { ProjectAndroidExecutionState } from './ProjectAndroidExecutionState';
import { recordProjectAndroidDeployment } from './recordProjectAndroidDeployment';
import { resolveAndroidProviderPorts } from './resolveAndroidProviderPorts.js';
import { resolveProjectAndroidDeploymentAccess } from './resolveProjectAndroidDeploymentAccess';

export interface ExecuteProjectAndroidDeploymentOptions extends ProjectAndroidDeploymentAccess {
  readonly inspection: ProjectAndroidDeploymentInspection;
  readonly plan: DeploymentPlan;
}

export function executeProjectAndroidDeployment(
  options: ExecuteProjectAndroidDeploymentOptions,
): Promise<ProjectAndroidDeploymentExecution> {
  return executeProjectAndroidDeploymentWithRuntime(options, projectAndroidDeploymentRuntime);
}

export async function executeProjectAndroidDeploymentWithRuntime(
  options: ExecuteProjectAndroidDeploymentOptions,
  runtime: ProjectAndroidDeploymentRuntime,
): Promise<ProjectAndroidDeploymentExecution> {
  const expected = createProjectAndroidDeploymentPlan(options.inspection);
  if (!areDeploymentPlansEqual(expected, options.plan)) {
    return fromPreflight(
      failedOutcome('ANDROID_PLAN_MISMATCH', 'Android deployment plan is invalid.'),
    );
  }
  if (options.plan.steps.length === 0) return executeNoChange(options.plan);
  if (options.plan.steps[0]?.id === 'android:remove') return executeRemove(options, runtime);
  const packageName = desiredPackage(options.inspection);
  if (packageName === null) {
    return fromPreflight(failedOutcome('ANDROID_PACKAGE_MISSING', 'Android package is missing.'));
  }
  const access = resolveProjectAndroidDeploymentAccess(options);
  const blocker = await inspectExecutionSetup(options.inspection, access, runtime);
  if (blocker !== null) return fromPreflight(blocker);
  return executeMutablePlan(options, packageName, access, runtime);
}

async function inspectExecutionSetup(
  inspection: ProjectAndroidDeploymentInspection,
  access: ReturnType<typeof resolveProjectAndroidDeploymentAccess>,
  runtime: ProjectAndroidDeploymentRuntime,
): Promise<DeploymentStepOutcome | null> {
  const resolved = resolveAndroidProviderPorts(inspection.desired, runtime);
  if (!resolved.ok) return { status: 'failed', error: resolved.failure };
  const [build, publish] = await Promise.all([
    inspectRegisteredDeploymentProviderSetup({
      registration: resolved.value.buildRegistration,
      projectRoot: inspection.projectRoot,
      target: 'android',
      capability: 'build',
      ...access,
    }),
    inspectRegisteredDeploymentProviderSetup({
      registration: resolved.value.publishRegistration,
      projectRoot: inspection.projectRoot,
      target: 'android',
      capability: 'publish',
      ...access,
    }),
  ]);
  return buildBlocker(build) ?? publishBlocker(publish);
}

function buildBlocker(result: Parameters<typeof projectSetupBlockingOutcome>[0]) {
  return projectSetupBlockingOutcome(result, {
    target: 'android',
    capability: 'build',
    incompleteCode: 'ANDROID_BUILD_SETUP_INCOMPLETE',
    incompleteMessage: 'Android build setup requires provisioning before deployment.',
    unavailableCode: 'ANDROID_BUILD_UNAVAILABLE',
    unavailableMessage: 'The Android build capability is not available.',
  });
}

function publishBlocker(result: Parameters<typeof projectSetupBlockingOutcome>[0]) {
  return projectSetupBlockingOutcome(result, {
    target: 'android',
    capability: 'publish',
    incompleteCode: 'ANDROID_PUBLISH_SETUP_INCOMPLETE',
    incompleteMessage: 'Android publishing setup requires provisioning before deployment.',
    unavailableCode: 'ANDROID_PUBLISH_UNAVAILABLE',
    unavailableMessage: 'The Android publish capability is not available.',
  });
}

async function executeMutablePlan(
  options: ExecuteProjectAndroidDeploymentOptions,
  packageName: string,
  access: ReturnType<typeof resolveProjectAndroidDeploymentAccess>,
  runtime: ProjectAndroidDeploymentRuntime,
): Promise<ProjectAndroidDeploymentExecution> {
  const state: ProjectAndroidExecutionState = {
    fingerprint: null,
    build: null,
    publication: null,
    verification: null,
  };
  const execution = await executeDeploymentPlan({
    plan: options.plan,
    executeStep: (step) =>
      executeProjectAndroidStep({
        step,
        inspection: options.inspection,
        packageName,
        access,
        runtime,
        state,
      }),
  });
  return finalizeExecution(options, execution, state, runtime);
}

async function finalizeExecution(
  options: ExecuteProjectAndroidDeploymentOptions,
  execution: DeploymentExecutionResult,
  state: ProjectAndroidExecutionState,
  runtime: ProjectAndroidDeploymentRuntime,
): Promise<ProjectAndroidDeploymentExecution> {
  return finalizeDeploymentExecutionAsync({
    execution,
    publication: state.publication,
    verification: state.verification,
    createResult: (historyRecorded) => result(execution, state, historyRecorded),
    recordAsync: ({ publication, verification }) =>
      recordProjectAndroidDeployment({
        inspection: options.inspection,
        publication,
        plan: options.plan,
        execution,
        verification,
        recordedAt: runtime.now().toISOString(),
      }),
  });
}

function executeNoChange(plan: DeploymentPlan): Promise<ProjectAndroidDeploymentExecution> {
  return executeNoChangeDeploymentPlanAsync(plan);
}

async function executeRemove(
  options: ExecuteProjectAndroidDeploymentOptions,
  runtime: ProjectAndroidDeploymentRuntime,
): Promise<ProjectAndroidDeploymentExecution> {
  const state: ProjectAndroidExecutionState = {
    fingerprint: null,
    build: null,
    publication: null,
    verification: null,
  };
  const access = resolveProjectAndroidDeploymentAccess(options);
  const execution = await executeDeploymentPlan({
    plan: options.plan,
    executeStep: (step) =>
      executeProjectAndroidStep({
        step,
        inspection: options.inspection,
        packageName: currentPackage(options.inspection) ?? '',
        access,
        runtime,
        state,
      }),
  });
  return result(execution, state, false);
}

function fromPreflight(outcome: DeploymentStepOutcome): ProjectAndroidDeploymentExecution {
  return createPreflightDeploymentExecution(outcome, {
    code: 'ANDROID_PREFLIGHT_FAILED',
    message: 'Android deployment preflight failed.',
  });
}

function result(
  execution: DeploymentExecutionResult,
  state: ProjectAndroidExecutionState,
  historyRecorded: boolean,
): ProjectAndroidDeploymentExecution {
  return {
    execution,
    publication: state.publication,
    verification: state.verification,
    historyRecorded,
  };
}

function desiredPackage(inspection: ProjectAndroidDeploymentInspection): string | null {
  const android = inspection.desired.targets.android;
  return android?.enabled === true ? android.package : null;
}

function currentPackage(inspection: ProjectAndroidDeploymentInspection): string | null {
  return inspection.current.targets.android?.package ?? null;
}

function failedOutcome(code: string, message: string): DeploymentStepOutcome {
  return { status: 'failed', error: { code, message, target: 'android' } };
}
