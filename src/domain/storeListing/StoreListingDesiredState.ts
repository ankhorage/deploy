import type { StoreListingAssetSet } from './StoreListingAssetSet';
import type { StoreListingLocale } from './StoreListingLocale';

export interface StoreListingDesiredState {
  readonly assetSets: readonly StoreListingAssetSet[];
  readonly locales: readonly StoreListingLocale[];
  readonly revision: string;
}
