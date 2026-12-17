import type { ReleaseDesiredState } from '../../domain/release/ReleaseDesiredState';

import type { ProjectReleaseTargets } from './ProjectReleaseTargets';
import type { ResolvedProjectReleaseAccess } from './ResolvedProjectReleaseAccess';

export interface ProjectReleasePublishTargetOptions {
  readonly access: ResolvedProjectReleaseAccess;
  readonly desired: ReleaseDesiredState;
  readonly projectRoot: string;
  readonly targets: ProjectReleaseTargets;
}
