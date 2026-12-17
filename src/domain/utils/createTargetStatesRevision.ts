import { createHash } from 'node:crypto';

/*** Hash the canonical form of remote target states, ordered by target. */
export function createTargetStatesRevision<State extends { readonly target: string }>(
  states: readonly State[],
  canonicalize: (state: State) => unknown,
): string {
  const canonical = states
    .slice()
    .sort((a, b) => a.target.localeCompare(b.target))
    .map(canonicalize);
  return createHash('sha256').update(JSON.stringify(canonical)).digest('hex');
}
