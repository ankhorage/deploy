import type { ReleasePlan } from '../../domain/release/ReleasePlan';

import type { ProjectReleaseAccess } from './ProjectReleaseAccess';
import type { ProjectReleaseInspection } from './ProjectReleaseInspection';

export interface ExecuteProjectReleaseOptions extends ProjectReleaseAccess {
  readonly executionId: string;
  readonly inspection: ProjectReleaseInspection;
  readonly plan: ReleasePlan;
}
