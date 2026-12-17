import type { StoreListingDiagnostic } from './StoreListingDiagnostic';
import type { StoreListingPlanStep } from './StoreListingPlanStep';

export interface StoreListingPlan {
  readonly currentRevision: string;
  readonly desiredRevision: string;
  readonly diagnostics: readonly StoreListingDiagnostic[];
  readonly status: 'blocked' | 'changes' | 'no-change';
  readonly steps: readonly StoreListingPlanStep[];
}
