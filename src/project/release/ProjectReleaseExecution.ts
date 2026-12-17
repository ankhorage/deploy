import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { ReleaseReconcileResult } from '../../domain/release/ReleaseReconcileResult';

export interface ProjectReleaseExecution {
  readonly historyRecorded: boolean;
  readonly result: ReleaseReconcileResult;
  readonly historyFailure?: DeploymentFailure;
}
