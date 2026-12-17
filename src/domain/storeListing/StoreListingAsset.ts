export type StoreListingAssetMediaType = 'image/jpeg' | 'image/png';

export interface StoreListingAsset {
  readonly md5: string;
  readonly mediaType: StoreListingAssetMediaType;
  readonly relativePath: string;
  readonly sha256: string;
  readonly size: number;
}
