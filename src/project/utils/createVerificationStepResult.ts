import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';

import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';
import type { DeploymentVerificationResult } from '../../domain/DeploymentVerificationResult';

/*** Create the verification record and step outcome for a published store deployment check. */
export function createVerificationStepResult(options: {
  readonly code: string;
  readonly message: string;
  readonly ok: boolean;
  readonly provider: string;
  readonly target: AppDeployTargetId;
}): {
  readonly outcome: DeploymentStepOutcome;
  readonly verification: DeploymentVerificationResult;
} {
  const { code, message, ok, provider, target } = options;
  return ok
    ? { outcome: { status: 'completed' }, verification: { ok: true } }
    : {
        outcome: { status: 'failed', error: { code, message, target } },
        verification: { ok: false, issues: [{ code, message, target, provider }] },
      };
}
