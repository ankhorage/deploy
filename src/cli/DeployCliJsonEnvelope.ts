import type {
  DeploymentFailure,
  DeploymentRequiredAction,
  ReleasePlan,
  ReleaseTarget,
} from '../index.js';

import type { DeployCliExitCode } from './DeployCliExitCode.js';

/**
 * Versioned machine-readable result emitted by `ankh deploy --json`.
 *
 * Exactly one JSON document is written to stdout. JSON mode never opens an
 * interactive confirmation prompt; mutating execution therefore requires
 * explicit `--yes`.
 */
export interface DeployCliJsonEnvelope {
  readonly exitCode: DeployCliExitCode;
  readonly kind: 'ankh-deploy-result';
  readonly phase: 'confirmation' | 'execute' | 'history' | 'input' | 'inspect' | 'plan';
  readonly status:
    | 'action-required'
    | 'blocked'
    | 'completed'
    | 'confirmation-required'
    | 'declined'
    | 'drifted'
    | 'failed'
    | 'history-failed'
    | 'no-change'
    | 'planned'
    | 'waiting';
  readonly version: 1;
  readonly actions?: readonly DeploymentRequiredAction[];
  readonly execution?: {
    readonly currentRevision: string;
    readonly executedStepIds: readonly string[];
    readonly historyRecorded: boolean;
    readonly id: string;
    readonly status: 'blocked' | 'completed' | 'drifted' | 'failed' | 'waiting';
    readonly attemptedStepId?: string;
    readonly code?: string;
  };
  readonly failure?: DeploymentFailure;
  readonly plan?: ReleasePlan;
  readonly release?: {
    readonly revision: string;
    readonly targets: readonly ReleaseTarget[];
    readonly version: string;
  };
}
