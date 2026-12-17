export interface WebDeploymentPublication {
  readonly deploymentId: string;
  readonly production: boolean;
  readonly provider: string;
  readonly revision: string;
  readonly target: 'web';
  readonly url: string;
}
