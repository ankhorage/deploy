export type ReleaseControlExecutionResult =
  | { readonly code: string; readonly mutationAttempted: boolean; readonly status: 'failed' }
  | { readonly code: string; readonly mutationAttempted: false; readonly status: 'blocked' }
  | { readonly mutationAttempted: boolean; readonly status: 'completed' };
