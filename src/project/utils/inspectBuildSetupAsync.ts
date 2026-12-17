import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentProviderSetupInspectionResult } from '../../domain/DeploymentProviderSetupInspectionResult';
import {
  isProviderSetupReady,
  providerActionSetup,
} from '../../features/provider-registry/utils/providerSetupState.js';

/*** Inspect the provider build when its setup is ready and report the setup state and fingerprint. */
export async function inspectBuildSetupAsync(options: {
  readonly providerId: string;
  readonly setup: DeploymentProviderSetupInspectionResult;
  readonly inspectAsync: () => Promise<DeploymentProviderResult<{ readonly fingerprint: string }>>;
}): Promise<
  | { readonly failure: DeploymentFailure; readonly ok: false }
  | {
      readonly ok: true;
      readonly setup: DeploymentProviderSetupInspectionResult;
      readonly fingerprint?: string;
    }
> {
  if (!isProviderSetupReady(options.setup, 'build')) return { ok: true, setup: options.setup };
  const result = await options.inspectAsync();
  if (result.status === 'failed') return { ok: false, failure: result.failure };
  if (result.status === 'action-required') {
    return { ok: true, setup: providerActionSetup(options.providerId, 'build', result.action) };
  }
  return { ok: true, setup: options.setup, fingerprint: result.value.fingerprint };
}
