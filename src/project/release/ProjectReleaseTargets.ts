import type { AndroidDeploymentTrack } from '../../domain/AndroidDeploymentIntent';

import type { ProjectReleaseWebContext } from './ProjectReleaseWebContext';

export interface ProjectReleaseTargets {
  readonly android?: {
    readonly packageName: string;
    readonly provider: string;
    readonly track: AndroidDeploymentTrack;
    readonly buildProfile?: string;
  };
  readonly ios?: {
    readonly bundleIdentifier: string;
    readonly provider: string;
    readonly buildProfile?: string;
  };
  readonly web?: ProjectReleaseWebContext;
}
