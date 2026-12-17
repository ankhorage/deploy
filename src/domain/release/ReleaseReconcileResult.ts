import type { ReleasePlan } from './ReleasePlan';

export interface ReleaseReconcileResult {
  readonly currentRevision: string;
  readonly executedStepIds: readonly string[];
  readonly plan: ReleasePlan;
  readonly status: 'blocked' | 'completed' | 'drifted' | 'failed' | 'waiting';
  readonly attemptedStepId?: string;
  readonly code?: string;
}
