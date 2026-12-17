import type { ReleaseNote } from './ReleaseNote';

export interface ReleaseObservedIosState {
  readonly artifactRevision: null | string;
  readonly buildNumber: null | string;
  readonly phasedReleaseState: 'ACTIVE' | 'COMPLETE' | 'INACTIVE' | 'PAUSED' | null;
  readonly releaseNotes: readonly ReleaseNote[];
  readonly target: 'ios';
  readonly version: null | string;
  readonly appVersionState?: string;
  readonly releaseType?: string;
  readonly reviewState?: string;
}
