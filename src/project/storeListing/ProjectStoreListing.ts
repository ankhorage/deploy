import type { StoreListingLocale } from '../../domain/storeListing/StoreListingLocale';

import type { ProjectStoreListingAssetSet } from './ProjectStoreListingAssetSet';

export interface ProjectStoreListing {
  readonly assetSets: readonly ProjectStoreListingAssetSet[];
  readonly locales: readonly StoreListingLocale[];
  readonly revision: string;
}
