import type { DeploymentFailure } from '../../domain/DeploymentFailure';

import type { ProjectReleaseInspection } from './ProjectReleaseInspection';

export type ProjectReleaseInspectionResult =
  | { readonly failure: DeploymentFailure; readonly ok: false }
  | { readonly inspection: ProjectReleaseInspection; readonly ok: true };
