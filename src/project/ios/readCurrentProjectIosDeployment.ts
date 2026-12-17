import type { AppDeployProviderSelection } from '@ankhorage/contracts/deploy';
import type { IosPublishInspection } from '@ankhorage/contracts/deploy-provider';

import type {
  DeploymentCurrentState,
  DeploymentObservedIosTarget,
} from '../../domain/DeploymentCurrentState';
import type { IosHistoryEvidence } from '../../types/projectHistoryEvidence';
import { readLatestIosHistoryEvidenceAsync } from './readLatestIosHistoryEvidenceAsync';

export async function readCurrentProjectIosDeployment(options: {
  readonly projectRoot: string;
  readonly bundleIdentifier?: string;
  readonly providers?: AppDeployProviderSelection;
  readonly publishInspection?: IosPublishInspection | null;
}): Promise<DeploymentCurrentState> {
  const evidence = await readLatestIosHistoryEvidenceAsync(
    options.projectRoot,
    (item) =>
      matchesRequestedBundle(item, options.bundleIdentifier) &&
      matchesRemoteBuild(item, options.publishInspection),
  );
  return evidence === undefined
    ? { targets: {} }
    : { targets: { ios: observed(evidence, options.providers) } };
}

function matchesRequestedBundle(item: IosHistoryEvidence, bundleIdentifier: string | undefined) {
  return bundleIdentifier === undefined || item.bundleIdentifier === bundleIdentifier;
}

function matchesRemoteBuild(
  item: IosHistoryEvidence,
  inspection: IosPublishInspection | null | undefined,
) {
  if (inspection === undefined) return true;
  if (inspection === null || inspection.bundleIdentifier !== item.bundleIdentifier) return false;
  return inspection.buildNumber === item.buildNumber;
}

function observed(
  item: IosHistoryEvidence,
  providers: AppDeployProviderSelection | undefined,
): DeploymentObservedIosTarget {
  return {
    bundleIdentifier: item.bundleIdentifier,
    ...(providers === undefined ? {} : { providers }),
    revision: item.revision,
  };
}
