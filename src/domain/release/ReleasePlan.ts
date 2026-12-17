import type { ReleaseDiagnostic } from './ReleaseDiagnostic';
import type { ReleasePlanStatus } from './ReleasePlanStatus';
import type { ReleasePlanStep } from './ReleasePlanStep';

export interface ReleasePlan {
  readonly currentRevision: string;
  readonly desiredRevision: string;
  readonly diagnostics: readonly ReleaseDiagnostic[];
  readonly status: ReleasePlanStatus;
  readonly steps: readonly ReleasePlanStep[];
}
