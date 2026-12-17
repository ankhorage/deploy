import type { DeploymentFailure } from '../../domain/DeploymentFailure';

import type { ProjectReleaseExecution } from './ProjectReleaseExecution';

export type ProjectReleaseExecutionResult =
  | { readonly execution: ProjectReleaseExecution; readonly ok: true }
  | { readonly failure: DeploymentFailure; readonly ok: false };
