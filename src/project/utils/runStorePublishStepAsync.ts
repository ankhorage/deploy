import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';

import { runProviderStepAsync } from './runProviderStepAsync.js';

/*** Publish the built artifact of a planned revision through the resolved store publisher. */
export function runStorePublishStepAsync<Ports, RequestBase, Artifact, Publication>(
  context: {
    readonly artifact: Artifact | null;
    readonly requestBase: RequestBase;
    readonly resolved:
      | { readonly failure: DeploymentFailure; readonly ok: false }
      | { readonly ok: true; readonly value: Ports };
    readonly revision: string | undefined;
    readonly state: { publication: null | Publication };
    readonly publishAsync: (
      ports: Ports,
      request: RequestBase & { readonly artifact: Artifact; readonly revision: string },
    ) => Promise<DeploymentProviderResult<Publication>>;
  },
  missing: DeploymentStepOutcome,
): Promise<DeploymentStepOutcome> {
  const { artifact, revision } = context;
  if (artifact === null || revision === undefined) return Promise.resolve(missing);
  return runProviderStepAsync({
    resolved: context.resolved,
    invokeAsync: (ports) =>
      context.publishAsync(ports, { ...context.requestBase, artifact, revision }),
    onCompleted: (publication) => {
      context.state.publication = publication;
      return { status: 'completed' };
    },
  });
}
