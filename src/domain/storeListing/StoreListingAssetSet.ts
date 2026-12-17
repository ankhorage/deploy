import type { StoreListingAsset } from './StoreListingAsset';
import type { StoreListingTarget } from './StoreListingTarget';

export interface StoreListingAssetSet {
  readonly assets: readonly StoreListingAsset[];
  readonly locale: string;
  readonly target: StoreListingTarget;
  readonly variant: string;
}
