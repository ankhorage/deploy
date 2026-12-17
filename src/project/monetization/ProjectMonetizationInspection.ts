import type { DeploymentRequiredAction } from '../../domain/DeploymentRequiredAction';
import type { MonetizationDesiredState } from '../../domain/monetization/MonetizationDesiredState';
import type { MonetizationTargetState } from '../../domain/monetization/MonetizationTargetState';

import type { ProjectMonetizationTargets } from './ProjectMonetizationTargets';

export interface ProjectMonetizationInspection {
  readonly actions: readonly DeploymentRequiredAction[];
  readonly currentRevision: string;
  readonly desired: MonetizationDesiredState;
  readonly projectRoot: string;
  readonly states: readonly MonetizationTargetState[];
  readonly targets: ProjectMonetizationTargets;
}
