import type { ReleaseNote } from './ReleaseNote';

export interface ReleaseObservedAndroidState {
  readonly artifactRevision: null | string;
  readonly releaseNotes: readonly ReleaseNote[];
  readonly rolloutStatus: 'completed' | 'draft' | 'halted' | 'inProgress' | 'missing';
  readonly target: 'android';
  readonly version: null | string;
  readonly versionCodes: readonly string[];
  readonly userFraction?: string;
}
