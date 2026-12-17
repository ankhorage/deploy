import type { DeploymentPlanStep } from '../../domain/DeploymentPlanStep';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';
import { createAndroidDeploymentRevision } from '../../targets/android/createAndroidDeploymentRevision';
import { runProviderStepAsync } from '../utils/runProviderStepAsync.js';
import { runStorePublishStepAsync } from '../utils/runStorePublishStepAsync.js';
import { runStoreVerifyStepAsync } from '../utils/runStoreVerifyStepAsync.js';
import type { ProjectAndroidDeploymentInspection } from './ProjectAndroidDeploymentInspection';
import type { ProjectAndroidDeploymentRuntime } from './ProjectAndroidDeploymentRuntime';
import type { ProjectAndroidExecutionState } from './ProjectAndroidExecutionState';
import { resolveAndroidProviderPorts } from './resolveAndroidProviderPorts.js';
import type { ResolvedProjectAndroidDeploymentAccess } from './resolveProjectAndroidDeploymentAccess';

export async function executeProjectAndroidStep(options: {
  readonly step: DeploymentPlanStep;
  readonly inspection: ProjectAndroidDeploymentInspection;
  readonly packageName: string;
  readonly access: ResolvedProjectAndroidDeploymentAccess;
  readonly runtime: ProjectAndroidDeploymentRuntime;
  readonly state: ProjectAndroidExecutionState;
}): Promise<DeploymentStepOutcome> {
  switch (options.step.id) {
    case 'android:prepare':
      return prepareStep(options);
    case 'android:build':
      return buildStep(options);
    case 'android:publish':
      return publishStep(options);
    case 'android:verify':
      return verifyStep(options);
    case 'android:remove':
      return removeStep();
    default:
      return failed('ANDROID_STEP_UNSUPPORTED', 'Unsupported Android deployment step.');
  }
}

function resolvePorts(options: Parameters<typeof executeProjectAndroidStep>[0]) {
  return resolveAndroidProviderPorts(options.inspection.desired, options.runtime);
}

async function prepareStep(
  options: Parameters<typeof executeProjectAndroidStep>[0],
): Promise<DeploymentStepOutcome> {
  const expected = options.inspection.desiredRevision;
  if (expected === undefined) {
    return failed('ANDROID_REVISION_MISSING', 'Planned Android revision is missing.');
  }
  return runProviderStepAsync({
    resolved: resolvePorts(options),
    invokeAsync: (ports) =>
      ports.builder.inspectAsync({
        projectRoot: options.inspection.projectRoot,
        packageName: options.packageName,
        buildProfile: options.inspection.intent.buildProfile,
        ...options.access,
      }),
    onCompleted: (inspected) => {
      const revision = createAndroidDeploymentRevision(
        inspected.fingerprint,
        options.inspection.intent,
      );
      if (revision !== expected) {
        return failed(
          'ANDROID_SOURCE_CHANGED_AFTER_PLAN',
          'Android source changed after the deployment plan was created.',
        );
      }
      options.state.fingerprint = inspected.fingerprint;
      return { status: 'completed' };
    },
  });
}

async function buildStep(
  options: Parameters<typeof executeProjectAndroidStep>[0],
): Promise<DeploymentStepOutcome> {
  const expectedFingerprint = options.state.fingerprint;
  if (expectedFingerprint === null) {
    return failed('ANDROID_FINGERPRINT_MISSING', 'Prepared Android fingerprint is missing.');
  }
  return runProviderStepAsync({
    resolved: resolvePorts(options),
    invokeAsync: (ports) =>
      ports.builder.buildAsync({
        projectRoot: options.inspection.projectRoot,
        packageName: options.packageName,
        buildProfile: options.inspection.intent.buildProfile,
        expectedFingerprint,
        ...options.access,
      }),
    onCompleted: (build) => {
      options.state.build = build;
      return { status: 'completed' };
    },
  });
}

function publishStep(
  options: Parameters<typeof executeProjectAndroidStep>[0],
): Promise<DeploymentStepOutcome> {
  return runStorePublishStepAsync(
    {
      ...publisherContext(options),
      publishAsync: (ports, request) => ports.publisher.publishAsync(request),
    },
    failed('ANDROID_BUILD_MISSING', 'Completed Android build is missing.'),
  );
}

function verifyStep(
  options: Parameters<typeof executeProjectAndroidStep>[0],
): Promise<DeploymentStepOutcome> {
  return runStoreVerifyStepAsync(
    {
      ...publisherContext(options),
      verifyAsync: (ports, request) => ports.publisher.verifyAsync(request),
    },
    failed('ANDROID_PUBLICATION_MISSING', 'Android publication result is missing.'),
    {
      target: 'android',
      code: 'ANDROID_VERIFICATION_FAILED',
      message: 'Published Android deployment verification failed.',
      isVerified: (verified, artifact) =>
        verified.activeVersionCodes.includes(artifact.versionCode),
    },
  );
}

function publisherContext(options: Parameters<typeof executeProjectAndroidStep>[0]) {
  return {
    resolved: resolvePorts(options),
    revision: options.inspection.desiredRevision,
    artifact: options.state.build,
    state: options.state,
    requestBase: {
      packageName: options.packageName,
      track: options.inspection.intent.track,
      releaseStatus: options.inspection.intent.releaseStatus,
      ...options.access,
    },
  };
}

function removeStep(): DeploymentStepOutcome {
  return {
    status: 'action-required',
    action: {
      type: 'manual-action',
      target: 'android',
      code: 'ANDROID_REMOVAL_REQUIRES_MANUAL_ACTION',
      message: 'Review the configured Android store release before removing the deployment target.',
    },
  };
}

function failed(code: string, message: string): DeploymentStepOutcome {
  return { status: 'failed', error: { code, message, target: 'android' } };
}
