import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { ReleaseObservedTargetState } from '../../domain/release/ReleaseObservedTargetState';

import type { ProjectReleaseTargetInspection } from './ProjectReleaseTargetInspection';

/*** Map a release inspection that did not complete to a project target inspection. */
export function toReleaseInspectionBlock(
  inspected: Exclude<DeploymentProviderResult<unknown>, { readonly status: 'completed' }>,
  missingState: ReleaseObservedTargetState,
): ProjectReleaseTargetInspection {
  return inspected.status === 'failed'
    ? { ok: false, failure: inspected.failure }
    : { ok: true, state: missingState, actions: [inspected.action] };
}
