/*** Create a sorted plan from the remote target states of a desired state. */
export function createStatesPlan<
  Desired extends { readonly revision: string },
  State,
  Step,
  Diagnostic extends { readonly severity: string },
>(options: {
  readonly currentRevision: string;
  readonly desired: Desired;
  readonly states: readonly State[];
  readonly compareSteps: (left: Step, right: Step) => number;
  readonly createDiagnostics: (desired: Desired, state: State) => readonly Diagnostic[];
  readonly createSteps: (desired: Desired, state: State) => readonly Step[];
}): {
  readonly currentRevision: string;
  readonly desiredRevision: string;
  readonly diagnostics: readonly Diagnostic[];
  readonly status: 'blocked' | 'changes' | 'no-change';
  readonly steps: readonly Step[];
} {
  const diagnostics = options.states.flatMap((state) =>
    options.createDiagnostics(options.desired, state),
  );
  const steps = options.states.flatMap((state) => options.createSteps(options.desired, state));
  const blocked = diagnostics.some((item) => item.severity === 'error');
  return {
    status: blocked ? 'blocked' : steps.length === 0 ? 'no-change' : 'changes',
    desiredRevision: options.desired.revision,
    currentRevision: options.currentRevision,
    steps: steps.slice().sort(options.compareSteps),
    diagnostics,
  };
}
