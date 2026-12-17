import type { IosHistoryEvidence } from '../../types/projectHistoryEvidence';
import type { ProjectDeploymentHistoryRecord } from '../history/ProjectDeploymentHistoryRecord';
import { listProjectDeploymentHistory } from '../listProjectDeploymentHistory';

/*** Read the newest verified iOS deployment evidence accepted by the matcher. */
export async function readLatestIosHistoryEvidenceAsync(
  projectRoot: string,
  matches: (item: IosHistoryEvidence) => boolean,
): Promise<IosHistoryEvidence | undefined> {
  const history = await listProjectDeploymentHistory({ projectRoot });
  return history
    .map(parseIosHistoryEvidence)
    .filter((item): item is IosHistoryEvidence => item !== null)
    .filter(matches)
    .sort((left, right) => right.recordedAt.localeCompare(left.recordedAt))[0];
}

/*** Parse a verified iOS deployment history record into publication evidence. */
function parseIosHistoryEvidence(
  record: ProjectDeploymentHistoryRecord,
): IosHistoryEvidence | null {
  if (record.execution.status !== 'completed' || record.verification?.ok !== true) return null;
  const match = /^ios-(.+)-([a-f\d]{64})$/i.exec(record.deploymentId);
  if (match === null) return null;
  const buildNumber = match[1];
  const revision = match[2];
  if (buildNumber === undefined || buildNumber.length === 0 || revision === undefined) return null;
  const desired = record.plan.changes.find((change) => change.target === 'ios')?.desired;
  if (desired?.target !== 'ios') return null;
  return {
    revision,
    buildNumber,
    bundleIdentifier: desired.bundleIdentifier,
    recordedAt: record.recordedAt,
  };
}
