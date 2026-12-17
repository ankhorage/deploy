import { createHash } from 'node:crypto';

import type { ReleaseNote } from './ReleaseNote';
import type { ReleaseRollout } from './ReleaseRollout';
import type { ReleaseTarget } from './ReleaseTarget';

export function createReleaseRevision(options: {
  readonly notes: readonly ReleaseNote[];
  readonly rollout: ReleaseRollout;
  readonly targets: readonly ReleaseTarget[];
  readonly version: string;
}): string {
  const canonical = {
    version: options.version,
    targets: options.targets.slice().sort(),
    notes: options.notes.slice().sort((a, b) => a.locale.localeCompare(b.locale)),
    rollout: options.rollout,
  };
  return createHash('sha256').update(JSON.stringify(canonical)).digest('hex');
}
