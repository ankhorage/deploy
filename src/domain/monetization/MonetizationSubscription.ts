export type MonetizationSubscriptionPeriod = 'P1M' | 'P1W' | 'P1Y' | 'P2M' | 'P3M' | 'P6M';

export interface MonetizationSubscription {
  readonly family: string;
  readonly period: MonetizationSubscriptionPeriod;
  readonly level?: number;
}
