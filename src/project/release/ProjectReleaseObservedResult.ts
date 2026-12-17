import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentRequiredAction } from '../../domain/DeploymentRequiredAction';
import type { ReleaseObservedState } from '../../domain/release/ReleaseObservedState';

export type ProjectReleaseObservedResult =
  | {
      readonly actions: readonly DeploymentRequiredAction[];
      readonly observed: ReleaseObservedState;
      readonly ok: true;
    }
  | { readonly failure: DeploymentFailure; readonly ok: false };
