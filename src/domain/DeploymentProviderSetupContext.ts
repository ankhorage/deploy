import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';

import type { DeploymentCredentialReference } from './DeploymentCredentialReference';
import type { DeploymentSecretResolver } from './DeploymentSecretResolver';

export interface DeploymentProviderSetupContext {
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly projectRoot: string;
  readonly resolveSecret: DeploymentSecretResolver;
  readonly target?: AppDeployTargetId;
}
