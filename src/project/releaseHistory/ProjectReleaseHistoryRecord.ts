import type { ReleaseDesiredState } from '../../domain/release/ReleaseDesiredState';
import type { ReleaseExecutionState } from '../../domain/release/ReleaseExecutionState';
import type { ReleasePlan } from '../../domain/release/ReleasePlan';
import type { ReleaseReconcileResult } from '../../domain/release/ReleaseReconcileResult';

export interface ProjectReleaseHistoryRecord {
  readonly desired: ReleaseDesiredState;
  readonly execution: ReleaseExecutionState;
  readonly executionId: string;
  readonly initialPlan: ReleasePlan;
  readonly recordedAt: string;
  readonly result: ReleaseReconcileResult;
  readonly schemaVersion: 1;
}
