import type { MonetizationDiagnostic } from './MonetizationDiagnostic';
import type { MonetizationPlanStep } from './MonetizationPlanStep';

export interface MonetizationPlan {
  readonly currentRevision: string;
  readonly desiredRevision: string;
  readonly diagnostics: readonly MonetizationDiagnostic[];
  readonly status: 'blocked' | 'changes' | 'no-change';
  readonly steps: readonly MonetizationPlanStep[];
}
