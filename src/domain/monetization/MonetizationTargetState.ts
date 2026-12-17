import type { MonetizationDiagnostic } from './MonetizationDiagnostic';
import type { MonetizationObservedProduct } from './MonetizationObservedProduct';

export interface MonetizationTargetState {
  readonly diagnostics: readonly MonetizationDiagnostic[];
  readonly products: readonly MonetizationObservedProduct[];
  readonly subscriptionFamilies: readonly string[];
  readonly target: 'android' | 'ios';
}
