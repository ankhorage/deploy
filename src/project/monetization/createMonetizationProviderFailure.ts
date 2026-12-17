import type { DeploymentFailure } from '../../domain/DeploymentFailure';

/*** Create the failure for a store target whose monetization provider is not registered. */
export function createMonetizationProviderFailure(
  target: 'android' | 'ios',
  provider: string,
): DeploymentFailure {
  return {
    code: 'PROJECT_MONETIZATION_PROVIDER_UNAVAILABLE',
    message: 'Monetization provider is unavailable.',
    target,
    provider,
  };
}
