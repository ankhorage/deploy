import type { AppDeployManifest } from '@ankhorage/contracts/deploy';

import type { DeploymentCurrentState } from '../../domain/DeploymentCurrentState';
import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentProviderSetupInspectionResult } from '../../domain/DeploymentProviderSetupInspectionResult';

export interface ProjectWebDeploymentInspection {
  readonly current: DeploymentCurrentState;
  readonly desired: AppDeployManifest;
  readonly projectRoot: string;
  readonly setup: DeploymentProviderSetupInspectionResult | null;
  readonly desiredRevision?: string;
}

export type ProjectWebDeploymentInspectionResult =
  | { readonly failure: DeploymentFailure; readonly ok: false }
  | { readonly inspection: ProjectWebDeploymentInspection; readonly ok: true };
