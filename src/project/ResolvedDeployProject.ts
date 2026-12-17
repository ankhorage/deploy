import type { AppManifest } from '@ankhorage/contracts';
import type { AppDeployManifest } from '@ankhorage/contracts/deploy';

import type { ProjectDeploymentPaths } from './ProjectDeploymentPaths';

export interface ResolvedDeployProject {
  readonly deploy: AppDeployManifest | null;
  readonly manifest: AppManifest;
  readonly manifestPath: string;
  readonly paths: ProjectDeploymentPaths;
  readonly projectRoot: string;
}
