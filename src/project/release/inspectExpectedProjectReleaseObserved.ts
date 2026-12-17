import type { ReleaseObservedState } from '../../domain/release/ReleaseObservedState';

import { inspectProjectReleaseWithRuntime } from './inspectProjectReleaseWithRuntime';
import type { ProjectReleaseAccess } from './ProjectReleaseAccess';
import type { ProjectReleaseRuntime } from './ProjectReleaseRuntime';

export async function inspectExpectedProjectReleaseObserved(options: {
  readonly access: ProjectReleaseAccess;
  readonly expectedRevision: string;
  readonly projectRoot: string;
  readonly runtime: ProjectReleaseRuntime;
}): Promise<null | ReleaseObservedState> {
  const inspected = await inspectProjectReleaseWithRuntime(
    { projectRoot: options.projectRoot, ...options.access },
    options.runtime,
  );
  if (!inspected.ok || inspected.inspection.desired.revision !== options.expectedRevision) {
    return null;
  }
  return inspected.inspection.observed;
}
