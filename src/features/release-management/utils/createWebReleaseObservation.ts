import type { WebDeploymentPublication } from '@ankhorage/contracts/deploy-provider';

import type { ReleaseObservedWebState } from '../../../domain/release/ReleaseObservedWebState';

type WebReleasePublication = Pick<WebDeploymentPublication, 'revision'> | WebDeploymentPublication;

export function createWebReleaseObservation(
  desiredVersion: string,
  publication: null | WebReleasePublication,
): ReleaseObservedWebState {
  return {
    target: 'web',
    version: publication === null ? null : desiredVersion,
    artifactRevision: publication?.revision ?? null,
  };
}
