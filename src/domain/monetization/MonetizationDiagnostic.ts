export interface MonetizationDiagnostic {
  readonly code: string;
  readonly message: string;
  readonly severity: 'error' | 'warning';
  readonly locale?: string;
  readonly productId?: string;
  readonly target?: 'android' | 'ios';
}
