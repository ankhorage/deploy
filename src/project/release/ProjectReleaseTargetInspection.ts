import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentRequiredAction } from '../../domain/DeploymentRequiredAction';
import type { ReleaseObservedTargetState } from '../../domain/release/ReleaseObservedTargetState';

export type ProjectReleaseTargetInspection =
  | {
      readonly actions: readonly DeploymentRequiredAction[];
      readonly ok: true;
      readonly state: ReleaseObservedTargetState;
    }
  | { readonly failure: DeploymentFailure; readonly ok: false };
