import { writeHistoryRecordAsync } from '../utils/writeHistoryRecordAsync';

import { parseProjectReleaseHistoryRecord } from './parseProjectReleaseHistoryRecord';
import type { ProjectReleaseHistoryRecord } from './ProjectReleaseHistoryRecord';

export async function recordProjectReleaseHistory(options: {
  readonly projectRoot: string;
  readonly record: ProjectReleaseHistoryRecord;
}): Promise<void> {
  const record = parseProjectReleaseHistoryRecord(options.record);
  await writeHistoryRecordAsync({
    projectRoot: options.projectRoot,
    record,
    id: record.executionId,
    idLabel: 'release execution id',
    recordsRootSegments: ['releases'],
    fileName: 'release.json',
    alreadyExistsMessage: `Release history already exists: ${record.executionId}`,
  });
}
