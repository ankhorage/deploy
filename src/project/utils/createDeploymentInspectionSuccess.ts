import type { AppDeployManifest } from '@ankhorage/contracts/deploy';

import type { DeploymentCurrentState } from '../../domain/DeploymentCurrentState';
import type { DeploymentProviderSetupInspectionResult } from '../../domain/DeploymentProviderSetupInspectionResult';

/*** Create a successful project deployment inspection from its resolved parts. */
export function createDeploymentInspectionSuccess<Intent>(options: {
  readonly current: DeploymentCurrentState;
  readonly desired: AppDeployManifest;
  readonly desiredRevision: string | undefined;
  readonly intent: Intent;
  readonly projectRoot: string;
  readonly setups: readonly DeploymentProviderSetupInspectionResult[];
}) {
  const { current, desired, desiredRevision, intent, projectRoot, setups } = options;
  return {
    ok: true as const,
    inspection: {
      projectRoot,
      desired,
      current,
      intent,
      ...(desiredRevision === undefined ? {} : { desiredRevision }),
      setups,
    },
  };
}
