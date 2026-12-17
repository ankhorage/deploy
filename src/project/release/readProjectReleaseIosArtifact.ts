import type { ReleaseObservedIosState } from '@ankhorage/contracts/deploy-provider';

import type { IosDeploymentPublication } from '../../domain/IosDeploymentPublication';
import { readLatestIosHistoryEvidenceAsync } from '../ios/readLatestIosHistoryEvidenceAsync';

import type { ProjectReleaseTargets } from './ProjectReleaseTargets';

type IosArtifact = Pick<IosDeploymentPublication, 'buildNumber' | 'revision' | 'version'>;

export async function readProjectReleaseIosArtifact(options: {
  readonly observed: ReleaseObservedIosState;
  readonly projectRoot: string;
  readonly target: NonNullable<ProjectReleaseTargets['ios']>;
  readonly version: string;
}): Promise<IosArtifact | null> {
  const { buildNumber } = options.observed;
  if (buildNumber === null) return null;
  const evidence = await readLatestIosHistoryEvidenceAsync(
    options.projectRoot,
    (item) =>
      item.bundleIdentifier === options.target.bundleIdentifier && item.buildNumber === buildNumber,
  );
  return evidence === undefined
    ? null
    : {
        revision: evidence.revision,
        version: options.version,
        buildNumber: evidence.buildNumber,
      };
}
