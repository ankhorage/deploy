export type ReleaseMutationResult =
  | { readonly code: string; readonly status: 'blocked' }
  | { readonly code: string; readonly status: 'failed' }
  | { readonly status: 'completed' };
