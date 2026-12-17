import type { ReleasePlanStep } from './ReleasePlanStep';

type ReleaseExecutionStepStatus = 'cancelled' | 'completed' | 'failed' | 'pending' | 'waiting';

export interface ReleaseExecutionStep {
  readonly attempts: number;
  readonly status: ReleaseExecutionStepStatus;
  readonly step: ReleasePlanStep;
  readonly code?: string;
}
