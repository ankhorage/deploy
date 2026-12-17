import type { ReleaseStepOperation } from './ReleaseStepOperation';
import type { ReleaseStepRetry } from './ReleaseStepRetry';
import type { ReleaseTarget } from './ReleaseTarget';

export interface ReleasePlanStep {
  readonly dependsOn: readonly string[];
  readonly id: string;
  readonly irreversible: boolean;
  readonly operation: ReleaseStepOperation;
  readonly retry: ReleaseStepRetry;
  readonly target: 'release' | ReleaseTarget;
}
