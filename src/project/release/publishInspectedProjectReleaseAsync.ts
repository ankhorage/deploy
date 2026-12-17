import type { DeploymentExecutionResult } from '../../domain/DeploymentExecutionResult';
import type { DeploymentPlan } from '../../domain/DeploymentPlan';
import type { ReleaseMutationResult } from '../../engine/release/ReleaseMutationResult';

import { mapDeploymentExecutionToReleaseMutation } from './mapDeploymentExecutionToReleaseMutation';
import type { ProjectReleasePublishTargetOptions } from './ProjectReleasePublishTargetOptions';

/*** Plan and execute the inspected store deployment and map its outcome to a release mutation. */
export async function publishInspectedProjectReleaseAsync<Inspection>(options: {
  readonly access: ProjectReleasePublishTargetOptions['access'];
  readonly inspected:
    | { readonly failure: { readonly code: string }; readonly ok: false }
    | { readonly inspection: Inspection; readonly ok: true };
  readonly createPlan: (inspection: Inspection) => DeploymentPlan;
  readonly executeAsync: (request: {
    readonly credentials: ProjectReleasePublishTargetOptions['access']['credentials'];
    readonly inspection: Inspection;
    readonly plan: DeploymentPlan;
    readonly resolveSecret: ProjectReleasePublishTargetOptions['access']['resolveSecret'];
  }) => Promise<{ readonly execution: DeploymentExecutionResult }>;
}): Promise<ReleaseMutationResult> {
  if (!options.inspected.ok) return { status: 'failed', code: options.inspected.failure.code };
  const { inspection } = options.inspected;
  const execution = await options.executeAsync({
    inspection,
    plan: options.createPlan(inspection),
    credentials: options.access.credentials,
    resolveSecret: options.access.resolveSecret,
  });
  return mapDeploymentExecutionToReleaseMutation(execution.execution);
}
