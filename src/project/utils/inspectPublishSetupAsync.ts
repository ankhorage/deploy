import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { DeploymentProviderSetupInspectionResult } from '../../domain/DeploymentProviderSetupInspectionResult';
import {
  isProviderSetupReady,
  providerActionSetup,
} from '../../features/provider-registry/utils/providerSetupState.js';

/*** Inspect the provider publication when its setup is ready and report the setup state and store inspection. */
export async function inspectPublishSetupAsync<Inspection>(options: {
  readonly providerId: string;
  readonly setup: DeploymentProviderSetupInspectionResult;
  readonly inspectAsync: () => Promise<DeploymentProviderResult<Inspection>>;
}): Promise<{
  readonly inspection: Inspection | null;
  readonly setup: DeploymentProviderSetupInspectionResult;
}> {
  if (!isProviderSetupReady(options.setup, 'publish')) {
    return { setup: options.setup, inspection: null };
  }
  const result = await options.inspectAsync();
  if (result.status === 'completed') return { setup: options.setup, inspection: result.value };
  if (result.status === 'failed') {
    return { setup: { ok: false, failure: result.failure }, inspection: null };
  }
  return {
    setup: providerActionSetup(options.providerId, 'publish', result.action),
    inspection: null,
  };
}
