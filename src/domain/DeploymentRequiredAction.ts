import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';

export interface DeploymentAuthenticationRequiredAction {
  readonly code: string;
  readonly message: string;
  readonly provider: string;
  readonly type: 'authentication';
  readonly target?: AppDeployTargetId;
}

export interface DeploymentManualAction {
  readonly code: string;
  readonly message: string;
  readonly target: AppDeployTargetId;
  readonly type: 'manual-action';
  readonly provider?: string;
  readonly url?: string;
}

export type DeploymentRequiredAction =
  DeploymentAuthenticationRequiredAction | DeploymentManualAction;
