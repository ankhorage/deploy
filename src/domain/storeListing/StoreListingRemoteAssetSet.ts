import type { StoreListingTarget } from './StoreListingTarget';

export interface StoreListingRemoteAssetSet {
  readonly checksum: 'md5' | 'sha256';
  readonly hashes: readonly string[];
  readonly locale: string;
  readonly target: StoreListingTarget;
  readonly variant: string;
}
