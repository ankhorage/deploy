import type { StoreListingTarget } from '../../domain/storeListing/StoreListingTarget';

import type { ProjectStoreListingAsset } from './ProjectStoreListingAsset';

export interface ProjectStoreListingAssetSet {
  readonly assets: readonly ProjectStoreListingAsset[];
  readonly locale: string;
  readonly target: StoreListingTarget;
  readonly variant: string;
}
