export type ProjectStoreListingAssetLocation =
  | {
      readonly filename: string;
      readonly kind: 'screenshot';
      readonly locale: string;
      readonly target: 'android' | 'ios';
      readonly variant: string;
    }
  | {
      readonly kind: 'android-shared';
      readonly variant: 'feature' | 'icon';
    };
