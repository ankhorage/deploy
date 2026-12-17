import type { ReleasePlanStep } from '../../domain/release/ReleasePlanStep';
import type { ReleaseMutationResult } from '../../engine/release/ReleaseMutationResult';

import { inspectProjectReleaseMutationTargetAsync } from './inspectProjectReleaseMutationTargetAsync';
import type { ProjectReleaseMutationContext } from './ProjectReleaseMutationContext';
import type { ProjectReleaseRuntime } from './ProjectReleaseRuntime';
import { resolveProjectReleaseMutationAdapter } from './resolveProjectReleaseMutationAdapter';
import { toReleaseMutationBlock } from './toReleaseMutationBlock';

export async function executeProjectReleaseIosMutation(options: {
  readonly context: ProjectReleaseMutationContext;
  readonly runtime: ProjectReleaseRuntime;
  readonly step: ReleasePlanStep;
}): Promise<ReleaseMutationResult> {
  const resolved = resolveProjectReleaseMutationAdapter({
    providers: options.runtime.providers,
    targets: options.context.targets,
    target: 'ios',
  });
  if (!resolved.ok) return resolved.mutation;
  const { adapter, target } = resolved;
  const identity = { target: 'ios', bundleIdentifier: target.bundleIdentifier } as const;
  const inspection = await inspectProjectReleaseMutationTargetAsync({
    adapter,
    context: options.context,
    identity,
  });
  if (inspection.status !== 'completed') return toReleaseMutationBlock(inspection);
  if (inspection.value.target !== 'ios') {
    return { status: 'failed', code: 'PROJECT_RELEASE_IOS_PROVIDER_INVALID' };
  }
  return adapter.executeStepAsync({
    identity,
    credentials: options.context.access.credentials,
    resolveSecret: options.context.access.resolveSecret,
    desired: options.context.desired,
    step: options.step,
  });
}
