import type { DeploymentFailure, ReleasePlan } from '../index.js';
import type { ProjectReleaseAccess, ProjectReleaseInspection } from '../project/index.js';

export type DeployCliInspectionResult =
  | {
      readonly access: ProjectReleaseAccess;
      readonly inspection: ProjectReleaseInspection;
      readonly ok: true;
      readonly plan: ReleasePlan;
    }
  | { readonly failure: DeploymentFailure; readonly ok: false };
