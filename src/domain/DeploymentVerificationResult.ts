import type { AppDeployTargetId } from '@ankhorage/contracts/deploy';

export interface DeploymentVerificationIssue {
  readonly code: string;
  readonly message: string;
  readonly provider?: string;
  readonly target?: AppDeployTargetId;
}

export type DeploymentVerificationResult =
  | { readonly issues: readonly DeploymentVerificationIssue[]; readonly ok: false }
  | { readonly ok: true };
