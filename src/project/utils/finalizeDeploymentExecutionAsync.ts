import type { DeploymentExecutionResult } from '../../domain/DeploymentExecutionResult';
import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentVerificationResult } from '../../domain/DeploymentVerificationResult';

/*** Record a completed and verified deployment in history and attach a recording failure to the result. */
export async function finalizeDeploymentExecutionAsync<
  Publication,
  Result extends object,
>(options: {
  readonly execution: DeploymentExecutionResult;
  readonly publication: null | Publication;
  readonly verification: DeploymentVerificationResult | null;
  readonly createResult: (historyRecorded: boolean) => Result;
  readonly recordAsync: (evidence: {
    readonly publication: Publication;
    readonly verification: DeploymentVerificationResult;
  }) => Promise<
    { readonly failure: DeploymentFailure; readonly recorded: false } | { readonly recorded: true }
  >;
}): Promise<Result | (Result & { readonly historyFailure: DeploymentFailure })> {
  const { publication, verification } = options;
  if (
    options.execution.status !== 'completed' ||
    publication === null ||
    verification?.ok !== true
  ) {
    return options.createResult(false);
  }
  const history = await options.recordAsync({ publication, verification });
  return history.recorded
    ? options.createResult(true)
    : { ...options.createResult(false), historyFailure: history.failure };
}
