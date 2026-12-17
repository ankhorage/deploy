import { promises as fs } from 'node:fs';
import path from 'node:path';

import { assertContainedWritePath } from '../io/assertContainedPath';
import { assertSafeSegment } from '../io/assertSafeSegment';
import { atomicWriteJson } from '../io/atomicWriteJson';
import { resolveDeployProject } from '../resolveDeployProject';

/*** Persist one immutable history record in its own directory below the project history root. */
export async function writeHistoryRecordAsync(options: {
  readonly alreadyExistsMessage: string;
  readonly fileName: string;
  readonly id: string;
  readonly idLabel: string;
  readonly projectRoot: string;
  readonly record: unknown;
  readonly recordsRootSegments: readonly string[];
}): Promise<void> {
  assertSafeSegment(options.id, options.idLabel);
  const project = await resolveDeployProject({ projectRoot: options.projectRoot });
  const recordsRoot = path.join(project.paths.historyRoot, ...options.recordsRootSegments);
  const recordRoot = path.join(recordsRoot, options.id);
  const recordPath = path.join(recordRoot, options.fileName);
  await assertContainedWritePath(project.projectRoot, recordPath);
  await fs.mkdir(recordsRoot, { recursive: true });
  await createRecordDirectory(recordRoot, options.alreadyExistsMessage);
  try {
    await atomicWriteJson({
      projectRoot: project.projectRoot,
      filePath: recordPath,
      value: options.record,
    });
  } catch (error) {
    await fs.rm(recordRoot, { recursive: true, force: true });
    throw error;
  }
}

async function createRecordDirectory(
  recordRoot: string,
  alreadyExistsMessage: string,
): Promise<void> {
  try {
    await fs.mkdir(recordRoot);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'EEXIST') {
      throw new Error(alreadyExistsMessage, { cause: error });
    }
    throw error;
  }
}
