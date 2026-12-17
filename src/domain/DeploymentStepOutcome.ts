import type { DeploymentFailure } from './DeploymentFailure';
import type { DeploymentRequiredAction } from './DeploymentRequiredAction';

export type DeploymentStepOutcome =
  | { readonly action: DeploymentRequiredAction; readonly status: 'action-required' }
  | { readonly error: DeploymentFailure; readonly status: 'failed' }
  | { readonly reason: string; readonly status: 'skipped' }
  | { readonly status: 'completed' };
