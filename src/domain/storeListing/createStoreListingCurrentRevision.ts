import { createTargetStatesRevision } from '../utils/createTargetStatesRevision';

import type { StoreListingRemoteAssetSet } from './StoreListingRemoteAssetSet';
import type { StoreListingTargetState } from './StoreListingTargetState';

export function createStoreListingCurrentRevision(
  states: readonly StoreListingTargetState[],
): string {
  return createTargetStatesRevision(states, (state) => ({
    target: state.target,
    locales: state.locales.slice().sort((a, b) => a.locale.localeCompare(b.locale)),
    assetSets: state.assetSets.slice().sort(compareAssetSets),
  }));
}

function compareAssetSets(a: StoreListingRemoteAssetSet, b: StoreListingRemoteAssetSet): number {
  return `${a.locale}:${a.variant}`.localeCompare(`${b.locale}:${b.variant}`);
}
