import type { DeploymentFailure } from './DeploymentFailure';
import type { DeploymentPlanDiagnostic } from './DeploymentPlanDiagnostic';
import type { DeploymentPlanStep } from './DeploymentPlanStep';
import type { DeploymentRequiredAction } from './DeploymentRequiredAction';
import type { DeploymentStepOutcome } from './DeploymentStepOutcome';

export interface DeploymentStepExecutionRecord {
  readonly outcome: DeploymentStepOutcome;
  readonly step: DeploymentPlanStep;
}

export type DeploymentExecutionResult =
  | {
      readonly action: DeploymentRequiredAction;
      readonly records: readonly DeploymentStepExecutionRecord[];
      readonly status: 'action-required';
    }
  | {
      readonly diagnostics: readonly DeploymentPlanDiagnostic[];
      readonly records: readonly DeploymentStepExecutionRecord[];
      readonly status: 'blocked';
    }
  | {
      readonly failure: DeploymentFailure;
      readonly records: readonly DeploymentStepExecutionRecord[];
      readonly status: 'failed';
    }
  | {
      readonly records: readonly DeploymentStepExecutionRecord[];
      readonly status: 'completed';
    };
