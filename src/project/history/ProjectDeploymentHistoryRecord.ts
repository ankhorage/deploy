import type { AppDeployManifest } from '@ankhorage/contracts/deploy';

import type { DeploymentExecutionResult } from '../../domain/DeploymentExecutionResult';
import type { DeploymentPlan } from '../../domain/DeploymentPlan';
import type { DeploymentVerificationResult } from '../../domain/DeploymentVerificationResult';

export interface ProjectDeploymentHistoryRecord {
  readonly deploymentId: string;
  readonly desired: AppDeployManifest | null;
  readonly execution: DeploymentExecutionResult;
  readonly plan: DeploymentPlan;
  readonly recordedAt: string;
  readonly schemaVersion: 1;
  readonly verification?: DeploymentVerificationResult;
}
