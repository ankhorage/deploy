import type { ReleaseObservedAndroidState } from '@ankhorage/contracts/deploy-provider';

import type { AndroidDeploymentPublication } from '../../domain/AndroidDeploymentPublication';
import { readLatestAndroidHistoryEvidenceAsync } from '../android/readLatestAndroidHistoryEvidenceAsync';

import type { ProjectReleaseTargets } from './ProjectReleaseTargets';

type AndroidArtifact = Pick<AndroidDeploymentPublication, 'revision' | 'track' | 'versionCode'>;

export async function readProjectReleaseAndroidArtifact(options: {
  readonly observed: ReleaseObservedAndroidState;
  readonly projectRoot: string;
  readonly target: NonNullable<ProjectReleaseTargets['android']>;
}): Promise<AndroidArtifact | null> {
  const evidence = await readLatestAndroidHistoryEvidenceAsync(
    options.projectRoot,
    (item) =>
      item.packageName === options.target.packageName &&
      options.observed.versionCodes.includes(String(item.versionCode)),
  );
  return evidence === undefined
    ? null
    : {
        revision: evidence.revision,
        versionCode: evidence.versionCode,
        track: options.target.track,
      };
}
