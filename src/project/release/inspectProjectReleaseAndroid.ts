import type { ReleaseDesiredState } from '../../domain/release/ReleaseDesiredState';
import { resolveRegisteredReleaseAdapter } from '../../features/release-management/adapters/inbound/resolveRegisteredReleaseAdapter.js';

import { createProjectReleaseProviderUnavailable } from './createProjectReleaseProviderUnavailable';
import type { ProjectReleaseRuntime } from './ProjectReleaseRuntime';
import type { ProjectReleaseTargetInspection } from './ProjectReleaseTargetInspection';
import type { ProjectReleaseTargets } from './ProjectReleaseTargets';
import { readProjectReleaseAndroidArtifact } from './readProjectReleaseAndroidArtifact';
import type { ResolvedProjectReleaseAccess } from './ResolvedProjectReleaseAccess';
import { toReleaseInspectionBlock } from './toReleaseInspectionBlock';

export async function inspectProjectReleaseAndroid(options: {
  readonly access: ResolvedProjectReleaseAccess;
  readonly desired: ReleaseDesiredState;
  readonly projectRoot: string;
  readonly runtime: ProjectReleaseRuntime;
  readonly target: NonNullable<ProjectReleaseTargets['android']>;
}): Promise<ProjectReleaseTargetInspection> {
  const adapter = resolveRegisteredReleaseAdapter({
    providers: options.runtime.providers,
    providerId: options.target.provider,
    target: 'android',
  });
  if (adapter === undefined) {
    return createProjectReleaseProviderUnavailable('android', options.target.provider);
  }
  const inspected = await adapter.inspectAsync({
    identity: { target: 'android', packageName: options.target.packageName },
    credentials: options.access.credentials,
    resolveSecret: options.access.resolveSecret,
    version: options.desired.version,
  });
  if (inspected.status !== 'completed') return toReleaseInspectionBlock(inspected, missingState());
  if (inspected.value.target !== 'android') {
    return createProjectReleaseProviderUnavailable('android', options.target.provider);
  }
  const publication = await readProjectReleaseAndroidArtifact({
    projectRoot: options.projectRoot,
    target: options.target,
    observed: inspected.value,
  });
  return {
    ok: true,
    state: {
      ...inspected.value,
      artifactRevision: publication?.revision ?? null,
    },
    actions: [],
  };
}

function missingState(): Extract<ProjectReleaseTargetInspection, { readonly ok: true }>['state'] {
  return {
    target: 'android',
    version: null,
    artifactRevision: null,
    versionCodes: [],
    releaseNotes: [],
    rolloutStatus: 'missing',
  };
}
