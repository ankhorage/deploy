import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';

/*** Map a provider result that did not complete to its deployment step outcome. */
export function toIncompleteStepOutcome(
  result: Exclude<DeploymentProviderResult<unknown>, { readonly status: 'completed' }>,
): DeploymentStepOutcome {
  return result.status === 'action-required'
    ? { status: 'action-required', action: result.action }
    : { status: 'failed', error: result.failure };
}
