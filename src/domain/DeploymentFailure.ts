import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';

export interface DeploymentFailure {
  readonly code: string;
  readonly message: string;
  readonly provider?: string;
  readonly target?: AppDeployTargetId;
}
