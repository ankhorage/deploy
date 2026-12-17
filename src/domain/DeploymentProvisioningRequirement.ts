import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';

import type {
  DeploymentAuthenticationRequiredAction,
  DeploymentManualAction,
} from './DeploymentRequiredAction';

export interface DeploymentAutomatedProvisioningRequirement {
  readonly code: string;
  readonly id: string;
  readonly message: string;
  readonly provider: string;
  readonly type: 'automated';
  readonly target?: AppDeployTargetId;
}

export type DeploymentProvisioningRequirement =
  | DeploymentAutomatedProvisioningRequirement
  | { readonly action: DeploymentAuthenticationRequiredAction; readonly type: 'authentication' }
  | { readonly action: DeploymentManualAction; readonly type: 'manual-action' };
