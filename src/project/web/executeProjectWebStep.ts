import type { AppDeployManifest } from '@ankhorage/contracts/deploy';

import type { DeploymentPlanStep } from '../../domain/DeploymentPlanStep';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';
import type { WebDeploymentPublishIntent } from '../../domain/WebDeploymentPublishIntent';
import { cleanupWebArtifact, prepareWebArtifact } from '../../targets/web/prepareWebArtifact';
import { verifyWebPublication } from '../../targets/web/verifyWebPublication';

import type { ProjectWebDeploymentRuntime } from './ProjectWebDeploymentRuntime';
import type { ProjectWebExecutionState } from './ProjectWebExecutionState';
import type { ResolvedProjectWebDeploymentAccess } from './resolveProjectWebDeploymentAccess';
import { resolveWebProviderPort } from './resolveWebProviderPort.js';

export async function executeProjectWebStep(options: {
  readonly access: ResolvedProjectWebDeploymentAccess;
  readonly desired: AppDeployManifest;
  readonly intent: WebDeploymentPublishIntent;
  readonly projectRoot: string;
  readonly runtime: ProjectWebDeploymentRuntime;
  readonly state: ProjectWebExecutionState;
  readonly step: DeploymentPlanStep;
  readonly expectedRevision?: string;
}): Promise<DeploymentStepOutcome> {
  switch (options.step.id) {
    case 'web:prepare':
      return prepareStep(options);
    case 'web:publish':
      return publishStep(options);
    case 'web:verify':
      return verifyStep(options);
    case 'web:remove':
      return removeStep();
    default:
      return failed('WEB_STEP_UNSUPPORTED', 'Unsupported Web deployment step.');
  }
}

async function prepareStep(
  options: Parameters<typeof executeProjectWebStep>[0],
): Promise<DeploymentStepOutcome> {
  if (options.expectedRevision === undefined) {
    return failed('WEB_REVISION_MISSING', 'Planned Web revision is missing.');
  }
  const result = await prepareWebArtifact({
    projectRoot: options.projectRoot,
    runProcess: options.runtime.runProcess,
  });
  if (!result.ok) return { status: 'failed', error: result.failure };
  if (result.artifact.revision !== options.expectedRevision) {
    await cleanupWebArtifact(result.artifact.directory);
    return failed(
      'WEB_SOURCE_CHANGED_AFTER_PLAN',
      'Web source changed after the deployment plan was created.',
    );
  }
  options.state.artifact = result.artifact;
  return { status: 'completed' };
}

async function publishStep(
  options: Parameters<typeof executeProjectWebStep>[0],
): Promise<DeploymentStepOutcome> {
  if (options.state.artifact === null || options.expectedRevision === undefined) {
    return failed('WEB_ARTIFACT_MISSING', 'Prepared Web artifact is missing.');
  }
  const resolved = resolveWebProviderPort(options.desired, options.runtime);
  if (!resolved.ok) return { status: 'failed', error: resolved.failure };
  const result = await resolved.value.publisher.publishAsync({
    projectRoot: options.projectRoot,
    exportDirectory: options.state.artifact.directory,
    revision: options.expectedRevision,
    intent: options.intent,
    ...options.access,
  });
  if (result.status === 'failed') return { status: 'failed', error: result.failure };
  if (result.status === 'action-required') {
    return { status: 'action-required', action: result.action };
  }
  options.state.publication = result.value;
  return { status: 'completed' };
}

async function verifyStep(
  options: Parameters<typeof executeProjectWebStep>[0],
): Promise<DeploymentStepOutcome> {
  if (options.state.publication === null) {
    return failed('WEB_PUBLICATION_MISSING', 'Web publication result is missing.');
  }
  const verification = await verifyWebPublication(
    options.state.publication,
    options.runtime.probeHttp,
  );
  options.state.verification = verification;
  return verification.ok
    ? { status: 'completed' }
    : failed('WEB_VERIFICATION_FAILED', 'Published Web deployment verification failed.');
}

function removeStep(): DeploymentStepOutcome {
  return {
    status: 'action-required',
    action: {
      code: 'WEB_REMOVAL_REQUIRES_MANUAL_ACTION',
      message: 'Review the configured Web publication before removing the deployment target.',
      target: 'web',
      type: 'manual-action',
    },
  };
}

function failed(code: string, message: string): DeploymentStepOutcome {
  return { status: 'failed', error: { code, message, target: 'web' } };
}
