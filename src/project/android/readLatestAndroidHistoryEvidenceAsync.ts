import type { AndroidHistoryEvidence } from '../../types/projectHistoryEvidence';
import type { ProjectDeploymentHistoryRecord } from '../history/ProjectDeploymentHistoryRecord';
import { listProjectDeploymentHistory } from '../listProjectDeploymentHistory';

/*** Read the newest verified Android deployment evidence accepted by the matcher. */
export async function readLatestAndroidHistoryEvidenceAsync(
  projectRoot: string,
  matches: (item: AndroidHistoryEvidence) => boolean,
): Promise<AndroidHistoryEvidence | undefined> {
  const history = await listProjectDeploymentHistory({ projectRoot });
  return history
    .map(parseAndroidHistoryEvidence)
    .filter((item): item is AndroidHistoryEvidence => item !== null)
    .filter(matches)
    .sort((left, right) => right.recordedAt.localeCompare(left.recordedAt))[0];
}

/*** Parse a verified Android deployment history record into publication evidence. */
function parseAndroidHistoryEvidence(
  record: ProjectDeploymentHistoryRecord,
): AndroidHistoryEvidence | null {
  if (record.execution.status !== 'completed' || record.verification?.ok !== true) return null;
  const match = /^android-(\d+)-([a-f\d]{64})$/i.exec(record.deploymentId);
  if (match === null) return null;
  const versionCode = Number(match[1]);
  const revision = match[2];
  if (!Number.isSafeInteger(versionCode) || versionCode <= 0 || revision === undefined) return null;
  const desired = record.plan.changes.find((change) => change.target === 'android')?.desired;
  if (desired?.target !== 'android') return null;
  return { revision, versionCode, packageName: desired.package, recordedAt: record.recordedAt };
}
