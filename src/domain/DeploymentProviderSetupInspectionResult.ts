import type { DeploymentFailure } from './DeploymentFailure';
import type { DeploymentProviderSetupInspection } from './DeploymentProviderSetupInspection';

export type DeploymentProviderSetupInspectionResult =
  | { readonly failure: DeploymentFailure; readonly ok: false }
  | { readonly inspection: DeploymentProviderSetupInspection; readonly ok: true };
