import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { MonetizationTargetState } from '../../domain/monetization/MonetizationTargetState';

import type { ProjectMonetizationInspection } from './ProjectMonetizationInspection';

/*** Collect a provider's remote monetization state or required action and return its failure. */
export function collectMonetizationInspection(
  result: DeploymentProviderResult<MonetizationTargetState>,
  states: MonetizationTargetState[],
  actions: ProjectMonetizationInspection['actions'][number][],
): DeploymentFailure | null {
  if (result.status === 'completed') states.push(result.value);
  if (result.status === 'action-required') actions.push(result.action);
  return result.status === 'failed' ? result.failure : null;
}
