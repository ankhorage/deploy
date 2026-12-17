import type { StoreListingDiagnostic } from './StoreListingDiagnostic';
import type { StoreListingField } from './StoreListingField';
import type { StoreListingLocale } from './StoreListingLocale';
import type { StoreListingRemoteAssetSet } from './StoreListingRemoteAssetSet';
import type { StoreListingTarget } from './StoreListingTarget';

export interface StoreListingTargetState {
  readonly assetSets: readonly StoreListingRemoteAssetSet[];
  readonly diagnostics: readonly StoreListingDiagnostic[];
  readonly locales: readonly StoreListingLocale[];
  readonly supportedFields: readonly StoreListingField[];
  readonly target: StoreListingTarget;
}
