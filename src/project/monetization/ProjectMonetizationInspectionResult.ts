import type { DeploymentFailure } from '../../domain/DeploymentFailure';

import type { ProjectMonetizationInspection } from './ProjectMonetizationInspection';

export type ProjectMonetizationInspectionResult =
  | { readonly failure: DeploymentFailure; readonly ok: false }
  | { readonly inspection: ProjectMonetizationInspection; readonly ok: true };
