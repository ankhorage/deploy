import type { StoreListingField } from './StoreListingField';
import type { StoreListingTarget } from './StoreListingTarget';

export interface StoreListingDiagnostic {
  readonly code: string;
  readonly message: string;
  readonly severity: 'error' | 'warning';
  readonly field?: StoreListingField;
  readonly locale?: string;
  readonly target?: StoreListingTarget;
  readonly variant?: string;
}
