import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';
import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';
import type { DeploymentVerificationResult } from '../../domain/DeploymentVerificationResult';

import { createVerificationStepResult } from './createVerificationStepResult.js';
import { runProviderStepAsync } from './runProviderStepAsync.js';

interface StorePublishRegistration {
  readonly publishRegistration: { readonly descriptor: { readonly id: string } };
}

interface StoreVerifyContext<Ports, RequestBase, Artifact, Verified> {
  readonly artifact: Artifact | null;
  readonly requestBase: RequestBase;
  readonly resolved:
    | { readonly failure: DeploymentFailure; readonly ok: false }
    | { readonly ok: true; readonly value: Ports };
  readonly revision: string | undefined;
  readonly state: {
    readonly publication: unknown;
    verification: DeploymentVerificationResult | null;
  };
  readonly verifyAsync: (
    ports: Ports,
    request: RequestBase & { readonly artifact: Artifact; readonly revision: string },
  ) => Promise<DeploymentProviderResult<Verified>>;
}

interface StoreVerifyCheck<Artifact, Verified> {
  readonly code: string;
  readonly message: string;
  readonly target: AppDeployTargetId;
  readonly isVerified: (verified: Verified, artifact: Artifact) => boolean;
}

/*** Verify a published store deployment and record whether the remote state matches the build. */
export function runStoreVerifyStepAsync<
  Ports extends StorePublishRegistration,
  RequestBase,
  Artifact,
  Verified,
>(
  context: StoreVerifyContext<Ports, RequestBase, Artifact, Verified>,
  missing: DeploymentStepOutcome,
  check: StoreVerifyCheck<Artifact, Verified>,
): Promise<DeploymentStepOutcome> {
  const { artifact, revision } = context;
  if (context.state.publication === null || artifact === null || revision === undefined) {
    return Promise.resolve(missing);
  }
  return runProviderStepAsync({
    resolved: context.resolved,
    invokeAsync: (ports) =>
      context.verifyAsync(ports, { ...context.requestBase, artifact, revision }),
    onCompleted: (verified, ports) => {
      const result = createVerificationStepResult({
        ok: check.isVerified(verified, artifact),
        target: check.target,
        code: check.code,
        message: check.message,
        provider: ports.publishRegistration.descriptor.id,
      });
      context.state.verification = result.verification;
      return result.outcome;
    },
  });
}
