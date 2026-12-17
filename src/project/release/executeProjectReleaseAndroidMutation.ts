import type { ReleasePlanStep } from '../../domain/release/ReleasePlanStep';
import type { ReleaseMutationResult } from '../../engine/release/ReleaseMutationResult';

import { inspectProjectReleaseMutationTargetAsync } from './inspectProjectReleaseMutationTargetAsync';
import type { ProjectReleaseMutationContext } from './ProjectReleaseMutationContext';
import type { ProjectReleaseRuntime } from './ProjectReleaseRuntime';
import { readProjectReleaseAndroidArtifact } from './readProjectReleaseAndroidArtifact';
import { resolveProjectReleaseMutationAdapter } from './resolveProjectReleaseMutationAdapter';
import { toReleaseMutationBlock } from './toReleaseMutationBlock';

export async function executeProjectReleaseAndroidMutation(options: {
  readonly context: ProjectReleaseMutationContext;
  readonly runtime: ProjectReleaseRuntime;
  readonly step: ReleasePlanStep;
}): Promise<ReleaseMutationResult> {
  const resolved = resolveProjectReleaseMutationAdapter({
    providers: options.runtime.providers,
    targets: options.context.targets,
    target: 'android',
  });
  if (!resolved.ok) return resolved.mutation;
  const { adapter, target } = resolved;
  const identity = { target: 'android', packageName: target.packageName } as const;
  const inspection = await inspectProjectReleaseMutationTargetAsync({
    adapter,
    context: options.context,
    identity,
  });
  if (inspection.status !== 'completed') return toReleaseMutationBlock(inspection);
  if (inspection.value.target !== 'android') {
    return { status: 'failed', code: 'PROJECT_RELEASE_ANDROID_PROVIDER_INVALID' };
  }
  const publication = await readProjectReleaseAndroidArtifact({
    projectRoot: options.context.projectRoot,
    target,
    observed: inspection.value,
  });
  if (publication === null) {
    return { status: 'failed', code: 'PROJECT_RELEASE_ANDROID_ARTIFACT_REQUIRED' };
  }
  return adapter.executeStepAsync({
    identity,
    credentials: options.context.access.credentials,
    resolveSecret: options.context.access.resolveSecret,
    desired: options.context.desired,
    step: options.step,
  });
}
