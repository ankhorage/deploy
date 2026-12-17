import type { DeploymentAuthenticationRequiredAction } from './DeploymentRequiredAction';

export type DeploymentAuthenticationState =
  | {
      readonly action: DeploymentAuthenticationRequiredAction;
      readonly status: 'required';
    }
  | { readonly status: 'authenticated' };
