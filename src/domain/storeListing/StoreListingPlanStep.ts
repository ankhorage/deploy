import type { StoreListingTarget } from './StoreListingTarget';

export interface StoreListingPlanStep {
  readonly id: string;
  readonly locale: string;
  readonly operation: 'create-locale' | 'replace-assets' | 'update-locale';
  readonly target: StoreListingTarget;
  readonly variant?: string;
}
