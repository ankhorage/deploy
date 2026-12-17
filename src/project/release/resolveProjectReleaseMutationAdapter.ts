import type { DeploymentReleaseAdapter } from '@ankhorage/contracts/deploy-provider';

import type { ReleaseMutationResult } from '../../engine/release/ReleaseMutationResult';
import { resolveRegisteredReleaseAdapter } from '../../features/release-management/adapters/inbound/resolveRegisteredReleaseAdapter.js';
import type { DeploymentProviderRegistry } from '../../types/deploymentProviderRegistry';

import type { ProjectReleaseTargets } from './ProjectReleaseTargets';

/*** Resolve the authored release target and its registered release adapter for a mutation. */
export function resolveProjectReleaseMutationAdapter<Target extends 'android' | 'ios'>(options: {
  readonly providers: DeploymentProviderRegistry;
  readonly target: Target;
  readonly targets: ProjectReleaseTargets;
}):
  | {
      readonly adapter: DeploymentReleaseAdapter;
      readonly ok: true;
      readonly target: NonNullable<ProjectReleaseTargets[Target]>;
    }
  | { readonly mutation: ReleaseMutationResult; readonly ok: false } {
  const label = options.target.toUpperCase();
  const target = options.targets[options.target];
  if (target === undefined) {
    return {
      ok: false,
      mutation: { status: 'failed', code: `PROJECT_RELEASE_${label}_TARGET_REQUIRED` },
    };
  }
  const adapter = resolveRegisteredReleaseAdapter({
    providers: options.providers,
    providerId: target.provider,
    target: options.target,
  });
  if (adapter === undefined) {
    return {
      ok: false,
      mutation: { status: 'failed', code: `PROJECT_RELEASE_${label}_PROVIDER_UNAVAILABLE` },
    };
  }
  return { ok: true, adapter, target };
}
