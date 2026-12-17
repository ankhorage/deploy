import type { DeploymentExecutionResult } from '../../domain/DeploymentExecutionResult';
import type { DeploymentPlan } from '../../domain/DeploymentPlan';
import { executeDeploymentPlan } from '../../engine/executeDeploymentPlan';

/*** Execute a deployment plan that has no steps and report that nothing was published or recorded. */
export async function executeNoChangeDeploymentPlanAsync(plan: DeploymentPlan): Promise<{
  readonly execution: DeploymentExecutionResult;
  readonly historyRecorded: false;
  readonly publication: null;
  readonly verification: null;
}> {
  const execution = await executeDeploymentPlan({
    plan,
    executeStep: () => Promise.resolve({ status: 'completed' }),
  });
  return { execution, publication: null, verification: null, historyRecorded: false };
}
