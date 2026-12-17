import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';

import type { DeploymentObservedTarget } from './DeploymentCurrentState';

export const DEPLOYMENT_CHANGE_KINDS = ['create', 'update', 'remove', 'none'] as const;
export type DeploymentChangeKind = (typeof DEPLOYMENT_CHANGE_KINDS)[number];

export const DEPLOYMENT_CHANGE_REASONS = [
  'already-absent',
  'target-missing',
  'target-not-desired',
  'configuration-changed',
  'revision-changed',
  'already-current',
] as const;
export type DeploymentChangeReason = (typeof DEPLOYMENT_CHANGE_REASONS)[number];

export interface DeploymentTargetChange {
  readonly current: DeploymentObservedTarget | null;
  readonly desired: DeploymentObservedTarget | null;
  readonly kind: DeploymentChangeKind;
  readonly reason: DeploymentChangeReason;
  readonly target: AppDeployTargetId;
}
