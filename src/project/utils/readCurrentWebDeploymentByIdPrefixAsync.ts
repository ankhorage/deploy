import type {
  DeploymentCurrentState,
  DeploymentObservedWebTarget,
} from '../../domain/DeploymentCurrentState';
import type { ProjectDeploymentHistoryRecord } from '../history/ProjectDeploymentHistoryRecord';
import { listProjectDeploymentHistory } from '../listProjectDeploymentHistory';

/*** Read the latest verified Web deployment whose id starts with the given prefix. */
export async function readCurrentWebDeploymentByIdPrefixAsync(
  projectRoot: string,
  deploymentIdPrefix: string,
): Promise<DeploymentCurrentState> {
  const history = await listProjectDeploymentHistory({ projectRoot });
  const [record] = [...history]
    .filter((candidate) => isSuccessfulRecord(candidate, deploymentIdPrefix))
    .sort((left, right) => right.recordedAt.localeCompare(left.recordedAt));
  const web = record === undefined ? null : observedWebTarget(record);
  return { targets: web === null ? {} : { web } };
}

function isSuccessfulRecord(
  record: ProjectDeploymentHistoryRecord,
  deploymentIdPrefix: string,
): boolean {
  return (
    record.deploymentId.startsWith(deploymentIdPrefix) &&
    record.execution.status === 'completed' &&
    record.verification?.ok === true
  );
}

function observedWebTarget(
  record: ProjectDeploymentHistoryRecord,
): DeploymentObservedWebTarget | null {
  const desired = record.plan.changes.find((change) => change.target === 'web')?.desired;
  if (desired?.target !== 'web' || desired.revision === undefined) return null;
  return {
    revision: desired.revision,
    ...(desired.providers === undefined ? {} : { providers: desired.providers }),
  };
}
