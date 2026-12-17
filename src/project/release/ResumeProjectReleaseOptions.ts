import type { ProjectReleaseAccess } from './ProjectReleaseAccess';

export interface ResumeProjectReleaseOptions extends ProjectReleaseAccess {
  readonly executionId: string;
  readonly previousExecutionId: string;
  readonly projectRoot: string;
}
