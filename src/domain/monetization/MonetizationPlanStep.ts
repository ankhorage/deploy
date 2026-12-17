export interface MonetizationPlanStep {
  readonly id: string;
  readonly operation:
    | 'create-product'
    | 'ensure-subscription-family'
    | 'update-metadata'
    | 'update-price'
    | 'update-subscription';
  readonly productId: string;
  readonly target: 'android' | 'ios';
}
