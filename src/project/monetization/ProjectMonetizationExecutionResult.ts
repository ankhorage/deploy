import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentRequiredAction } from '../../domain/DeploymentRequiredAction';

import type { ProjectMonetizationInspection } from './ProjectMonetizationInspection';
import type { ProjectMonetizationPlan } from './ProjectMonetizationPlan';

export type ProjectMonetizationExecutionResult =
  | { readonly actions: readonly DeploymentRequiredAction[]; readonly status: 'action-required' }
  | { readonly failure: DeploymentFailure; readonly status: 'failed' }
  | {
      readonly inspection: ProjectMonetizationInspection;
      readonly plan: ProjectMonetizationPlan;
      readonly status: 'completed';
    };
