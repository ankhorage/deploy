import type { DeploymentReleaseAdapter } from '@ankhorage/contracts/deploy-provider';

import type { ProjectReleaseMutationContext } from './ProjectReleaseMutationContext';

/*** Inspect the observed release state of one target before its mutation runs. */
export function inspectProjectReleaseMutationTargetAsync(options: {
  readonly adapter: DeploymentReleaseAdapter;
  readonly context: Pick<ProjectReleaseMutationContext, 'access' | 'desired'>;
  readonly identity: Parameters<DeploymentReleaseAdapter['inspectAsync']>[0]['identity'];
}) {
  return options.adapter.inspectAsync({
    identity: options.identity,
    credentials: options.context.access.credentials,
    resolveSecret: options.context.access.resolveSecret,
    version: options.context.desired.version,
  });
}
