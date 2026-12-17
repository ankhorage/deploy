import type { AndroidDeploymentTrack } from '../index.js';

export interface DeployCliOptions {
  readonly dryRun: boolean;
  readonly format: 'human' | 'json';
  readonly projectRoot: string;
  readonly yes: boolean;
  readonly androidBuildProfile?: string;
  readonly androidTrack?: AndroidDeploymentTrack;
  readonly executionId?: string;
  readonly iosBuildProfile?: string;
  readonly webAlias?: string;
  readonly webEnvironment?: string;
}
