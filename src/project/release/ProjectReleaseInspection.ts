import type { DeploymentRequiredAction } from '../../domain/DeploymentRequiredAction';
import type { ReleaseDesiredState } from '../../domain/release/ReleaseDesiredState';
import type { ReleaseObservedState } from '../../domain/release/ReleaseObservedState';

export interface ProjectReleaseInspection {
  readonly actions: readonly DeploymentRequiredAction[];
  readonly currentRevision: string;
  readonly desired: ReleaseDesiredState;
  readonly observed: ReleaseObservedState;
  readonly projectRoot: string;
}
