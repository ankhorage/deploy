import type { ReleaseDiagnostic } from './ReleaseDiagnostic';
import type { ReleasePlanStep } from './ReleasePlanStep';

export interface ReleaseTargetPlanContribution {
  readonly complete: boolean;
  readonly diagnostics: readonly ReleaseDiagnostic[];
  readonly steps: readonly ReleasePlanStep[];
  readonly waiting: boolean;
  readonly terminalStepId?: string;
}
