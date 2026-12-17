export interface StoreListingLocale {
  readonly locale: string;
  readonly name: string;
  readonly description?: string;
  readonly keywords?: readonly string[];
  readonly marketingUrl?: string;
  readonly privacyPolicyUrl?: string;
  readonly promotionalText?: string;
  readonly promoVideoUrl?: string;
  readonly summary?: string;
  readonly supportUrl?: string;
}
