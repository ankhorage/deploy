import type { DeploymentExecutionResult } from '../../domain/DeploymentExecutionResult';
import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';

/*** Create the execution result for a deployment that stopped during preflight. */
export function createPreflightDeploymentExecution(
  outcome: DeploymentStepOutcome,
  fallbackFailure: DeploymentFailure,
): {
  readonly execution: DeploymentExecutionResult;
  readonly historyRecorded: false;
  readonly publication: null;
  readonly verification: null;
} {
  const execution: DeploymentExecutionResult =
    outcome.status === 'action-required'
      ? { status: 'action-required', action: outcome.action, records: [] }
      : {
          status: 'failed',
          failure: outcome.status === 'failed' ? outcome.error : fallbackFailure,
          records: [],
        };
  return { execution, publication: null, verification: null, historyRecorded: false };
}
