import type { DeployCliExitCode } from './DeployCliExitCode.js';

export interface DeployCliPlanOutcome {
  readonly exitCode: DeployCliExitCode;
  readonly status: 'action-required' | 'blocked' | 'no-change' | 'planned' | 'waiting';
}
