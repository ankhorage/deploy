import type { ReleaseTarget } from './ReleaseTarget';

export interface ReleaseDiagnostic {
  readonly code: string;
  readonly message: string;
  readonly severity: 'error' | 'warning';
  readonly target?: 'release' | ReleaseTarget;
}
