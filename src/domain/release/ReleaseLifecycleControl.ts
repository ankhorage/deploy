export type ReleaseLifecycleControl =
  | {
      readonly action: 'cancel-phased' | 'cancel-review' | 'pause-phased' | 'resume-phased';
      readonly target: 'ios';
    }
  | { readonly action: 'halt' | 'resume'; readonly target: 'android' };
