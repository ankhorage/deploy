import type { ProjectReleaseTargetInspection } from './ProjectReleaseTargetInspection';

/*** Create the inspection failure for a release target whose provider is not registered. */
export function createProjectReleaseProviderUnavailable(
  target: 'android' | 'ios',
  provider: string,
): ProjectReleaseTargetInspection {
  return {
    ok: false,
    failure: {
      code: `PROJECT_RELEASE_${target.toUpperCase()}_PROVIDER_UNAVAILABLE`,
      message: `${target === 'android' ? 'Android' : 'iOS'} release provider is unavailable.`,
      target,
      provider,
    },
  };
}
