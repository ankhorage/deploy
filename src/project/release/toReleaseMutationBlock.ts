import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { ReleaseMutationResult } from '../../engine/release/ReleaseMutationResult';

/*** Map a release inspection that did not complete to the mutation result that stops the step. */
export function toReleaseMutationBlock(
  inspection: Exclude<DeploymentProviderResult<unknown>, { readonly status: 'completed' }>,
): ReleaseMutationResult {
  return inspection.status === 'action-required'
    ? { status: 'blocked', code: inspection.action.code }
    : { status: 'failed', code: inspection.failure.code };
}
