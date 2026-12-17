import type { ReleaseNote } from './ReleaseNote';
import type { ReleaseRollout } from './ReleaseRollout';
import type { ReleaseTarget } from './ReleaseTarget';

export interface ReleaseDesiredState {
  readonly notes: readonly ReleaseNote[];
  readonly revision: string;
  readonly rollout: ReleaseRollout;
  readonly targets: readonly ReleaseTarget[];
  readonly version: string;
}
