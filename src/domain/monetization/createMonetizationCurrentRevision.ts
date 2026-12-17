import { createTargetStatesRevision } from '../utils/createTargetStatesRevision';

import type { MonetizationTargetState } from './MonetizationTargetState';

export function createMonetizationCurrentRevision(
  states: readonly MonetizationTargetState[],
): string {
  return createTargetStatesRevision(states, (state) => ({
    target: state.target,
    subscriptionFamilies: state.subscriptionFamilies.slice().sort(),
    products: state.products.slice().sort((a, b) => a.id.localeCompare(b.id)),
  }));
}
