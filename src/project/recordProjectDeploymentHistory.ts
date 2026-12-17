import { parseProjectDeploymentHistoryRecord } from './history/parseProjectDeploymentHistoryRecord';
import type { ProjectDeploymentHistoryRecord } from './history/ProjectDeploymentHistoryRecord';
import { writeHistoryRecordAsync } from './utils/writeHistoryRecordAsync';

/*** Persist one immutable canonical deployment history record for a validated Deploy project. */
export async function recordProjectDeploymentHistory(options: {
  readonly projectRoot: string;
  readonly record: ProjectDeploymentHistoryRecord;
}): Promise<void> {
  const record = parseProjectDeploymentHistoryRecord(options.record);
  await writeHistoryRecordAsync({
    projectRoot: options.projectRoot,
    record,
    id: record.deploymentId,
    idLabel: 'deployment id',
    recordsRootSegments: [],
    fileName: 'deployment.json',
    alreadyExistsMessage: `Deployment history already exists: ${record.deploymentId}`,
  });
}
