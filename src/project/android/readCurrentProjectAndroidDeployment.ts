import type { AppDeployProviderSelection } from '@ankhorage/contracts/deploy';
import type { AndroidPublishInspection } from '@ankhorage/contracts/deploy-provider';

import type {
  DeploymentCurrentState,
  DeploymentObservedAndroidTarget,
} from '../../domain/DeploymentCurrentState';
import type { AndroidHistoryEvidence } from '../../types/projectHistoryEvidence';
import { readLatestAndroidHistoryEvidenceAsync } from './readLatestAndroidHistoryEvidenceAsync';

export async function readCurrentProjectAndroidDeployment(options: {
  readonly projectRoot: string;
  readonly packageName?: string;
  readonly providers?: AppDeployProviderSelection;
  readonly publishInspection?: AndroidPublishInspection | null;
}): Promise<DeploymentCurrentState> {
  const evidence = await readLatestAndroidHistoryEvidenceAsync(
    options.projectRoot,
    (item) =>
      matchesRequestedPackage(item, options.packageName) &&
      matchesRemotePublication(item, options.publishInspection),
  );
  return evidence === undefined
    ? { targets: {} }
    : { targets: { android: observed(evidence, options.providers) } };
}

function matchesRequestedPackage(item: AndroidHistoryEvidence, packageName: string | undefined) {
  return packageName === undefined || item.packageName === packageName;
}

function matchesRemotePublication(
  item: AndroidHistoryEvidence,
  inspection: AndroidPublishInspection | null | undefined,
) {
  if (inspection === undefined) return true;
  if (inspection === null) return false;
  return inspection.activeVersionCodes.includes(item.versionCode);
}

function observed(
  item: AndroidHistoryEvidence,
  providers: AppDeployProviderSelection | undefined,
): DeploymentObservedAndroidTarget {
  return {
    package: item.packageName,
    ...(providers === undefined ? {} : { providers }),
    revision: item.revision,
  };
}
