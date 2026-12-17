import type { DeploymentMonetizationAdapter } from '@ankhorage/contracts/deploy-provider';

import { findDeploymentProvider } from '../../features/provider-registry/utils/findDeploymentProvider.js';

import type { ProjectMonetizationRuntime } from './ProjectMonetizationRuntime';

/*** Resolve the registered monetization adapter that serves a store target. */
export function resolveMonetizationAdapter(
  runtime: ProjectMonetizationRuntime,
  providerId: string,
  target: 'android' | 'ios',
): DeploymentMonetizationAdapter | undefined {
  const registration = findDeploymentProvider(
    runtime.providers,
    providerId,
    'monetization',
    target,
  );
  const adapter = registration?.monetization;
  return adapter?.target === target ? adapter : undefined;
}
