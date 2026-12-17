import type { DeploymentPlanStep } from '../../domain/DeploymentPlanStep';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';
import { createIosDeploymentRevision } from '../../targets/ios/createIosDeploymentRevision';
import { runProviderStepAsync } from '../utils/runProviderStepAsync.js';
import { runStorePublishStepAsync } from '../utils/runStorePublishStepAsync.js';
import { runStoreVerifyStepAsync } from '../utils/runStoreVerifyStepAsync.js';
import type { ProjectIosDeploymentInspection } from './ProjectIosDeploymentInspection';
import type { ProjectIosDeploymentRuntime } from './ProjectIosDeploymentRuntime';
import type { ProjectIosExecutionState } from './ProjectIosExecutionState';
import { resolveIosProviderPorts } from './resolveIosProviderPorts.js';
import type { ResolvedProjectIosDeploymentAccess } from './resolveProjectIosDeploymentAccess';

export async function executeProjectIosStep(options: {
  readonly step: DeploymentPlanStep;
  readonly inspection: ProjectIosDeploymentInspection;
  readonly bundleIdentifier: string;
  readonly access: ResolvedProjectIosDeploymentAccess;
  readonly runtime: ProjectIosDeploymentRuntime;
  readonly state: ProjectIosExecutionState;
}): Promise<DeploymentStepOutcome> {
  switch (options.step.id) {
    case 'ios:prepare':
      return prepareStep(options);
    case 'ios:build':
      return buildStep(options);
    case 'ios:publish':
      return publishStep(options);
    case 'ios:verify':
      return verifyStep(options);
    case 'ios:remove':
      return removeStep();
    default:
      return failed('IOS_STEP_UNSUPPORTED', 'Unsupported iOS deployment step.');
  }
}

function resolvePorts(options: Parameters<typeof executeProjectIosStep>[0]) {
  return resolveIosProviderPorts(options.inspection.desired, options.runtime);
}

async function prepareStep(
  options: Parameters<typeof executeProjectIosStep>[0],
): Promise<DeploymentStepOutcome> {
  const expected = options.inspection.desiredRevision;
  if (expected === undefined) {
    return failed('IOS_REVISION_MISSING', 'Planned iOS revision is missing.');
  }
  return runProviderStepAsync({
    resolved: resolvePorts(options),
    invokeAsync: (ports) =>
      ports.builder.inspectAsync({
        projectRoot: options.inspection.projectRoot,
        bundleIdentifier: options.bundleIdentifier,
        buildProfile: options.inspection.intent.buildProfile,
        ...options.access,
      }),
    onCompleted: (inspected) => {
      const revision = createIosDeploymentRevision(
        inspected.fingerprint,
        options.inspection.intent,
      );
      if (revision !== expected) {
        return failed(
          'IOS_SOURCE_CHANGED_AFTER_PLAN',
          'iOS source changed after the deployment plan was created.',
        );
      }
      options.state.fingerprint = inspected.fingerprint;
      return { status: 'completed' };
    },
  });
}

async function buildStep(
  options: Parameters<typeof executeProjectIosStep>[0],
): Promise<DeploymentStepOutcome> {
  const expectedFingerprint = options.state.fingerprint;
  if (expectedFingerprint === null) {
    return failed('IOS_FINGERPRINT_MISSING', 'Prepared iOS fingerprint is missing.');
  }
  return runProviderStepAsync({
    resolved: resolvePorts(options),
    invokeAsync: (ports) =>
      ports.builder.buildAsync({
        projectRoot: options.inspection.projectRoot,
        bundleIdentifier: options.bundleIdentifier,
        buildProfile: options.inspection.intent.buildProfile,
        expectedFingerprint,
        version: options.inspection.intent.version,
        ...options.access,
      }),
    onCompleted: (build) => {
      options.state.build = build;
      return { status: 'completed' };
    },
  });
}

function publishStep(
  options: Parameters<typeof executeProjectIosStep>[0],
): Promise<DeploymentStepOutcome> {
  return runStorePublishStepAsync(
    {
      ...publisherContext(options),
      publishAsync: (ports, request) => ports.publisher.publishAsync(request),
    },
    failed('IOS_BUILD_MISSING', 'Completed iOS build is missing.'),
  );
}

function verifyStep(
  options: Parameters<typeof executeProjectIosStep>[0],
): Promise<DeploymentStepOutcome> {
  return runStoreVerifyStepAsync(
    {
      ...publisherContext(options),
      verifyAsync: (ports, request) => ports.publisher.verifyAsync(request),
    },
    failed('IOS_PUBLICATION_MISSING', 'iOS publication result is missing.'),
    {
      target: 'ios',
      code: 'IOS_VERIFICATION_FAILED',
      message: 'Published iOS deployment verification failed.',
      isVerified: (verified, artifact) =>
        verified.version === options.inspection.intent.version &&
        verified.buildNumber === artifact.buildNumber,
    },
  );
}

function publisherContext(options: Parameters<typeof executeProjectIosStep>[0]) {
  return {
    resolved: resolvePorts(options),
    revision: options.inspection.desiredRevision,
    artifact: options.state.build,
    state: options.state,
    requestBase: {
      bundleIdentifier: options.bundleIdentifier,
      version: options.inspection.intent.version,
      ...options.access,
    },
  };
}

function removeStep(): DeploymentStepOutcome {
  return {
    status: 'action-required',
    action: {
      type: 'manual-action',
      target: 'ios',
      code: 'IOS_REMOVAL_REQUIRES_MANUAL_ACTION',
      message: 'Review the configured iOS store release before removing the deployment target.',
    },
  };
}

function failed(code: string, message: string): DeploymentStepOutcome {
  return { status: 'failed', error: { code, message, target: 'ios' } };
}
