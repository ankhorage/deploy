import type { DeployCliExitCode } from './DeployCliExitCode.js';

export interface DeployCliExecutionOutcome {
  readonly exitCode: DeployCliExitCode;
  readonly phase: 'execute' | 'history';
  readonly status: 'blocked' | 'completed' | 'drifted' | 'failed' | 'history-failed' | 'waiting';
}
