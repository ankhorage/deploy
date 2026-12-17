import type { MonetizationProduct } from './MonetizationProduct';

export interface MonetizationDesiredState {
  readonly products: readonly MonetizationProduct[];
  readonly revision: string;
}
