import type { ReleaseControlExecutionResult } from '@ankhorage/contracts/deploy-provider';

import type { ReleaseLifecycleControl } from '../../domain/release/ReleaseLifecycleControl';
import type { ReleaseMutationResult } from '../../engine/release/ReleaseMutationResult';

import { inspectProjectReleaseMutationTargetAsync } from './inspectProjectReleaseMutationTargetAsync';
import type { ProjectReleaseAccess } from './ProjectReleaseAccess';
import type { ProjectReleaseMutationContext } from './ProjectReleaseMutationContext';
import type { ProjectReleaseRuntime } from './ProjectReleaseRuntime';
import { readProjectReleaseAndroidArtifact } from './readProjectReleaseAndroidArtifact';
import { resolveProjectReleaseMutationAdapter } from './resolveProjectReleaseMutationAdapter';
import { resolveProjectReleaseMutationContext } from './resolveProjectReleaseMutationContext';
import { toReleaseMutationBlock } from './toReleaseMutationBlock';

export async function executeProjectReleaseControlMutation(options: {
  readonly access: ProjectReleaseAccess;
  readonly control: ReleaseLifecycleControl;
  readonly expectedRevision: string;
  readonly projectRoot: string;
  readonly runtime: ProjectReleaseRuntime;
}): Promise<ReleaseMutationResult> {
  const resolved = await resolveProjectReleaseMutationContext(options);
  if (!resolved.ok) return resolved.mutation;
  return options.control.target === 'android'
    ? executeAndroidControl(options, resolved.context, options.control)
    : executeIosControl(options, resolved.context, options.control);
}

async function executeAndroidControl(
  options: Parameters<typeof executeProjectReleaseControlMutation>[0],
  context: ProjectReleaseMutationContext,
  control: Extract<ReleaseLifecycleControl, { readonly target: 'android' }>,
): Promise<ReleaseMutationResult> {
  const resolved = resolveProjectReleaseMutationAdapter({
    providers: options.runtime.providers,
    targets: context.targets,
    target: 'android',
  });
  if (!resolved.ok) return resolved.mutation;
  const { adapter, target } = resolved;
  const identity = { target: 'android', packageName: target.packageName } as const;
  const inspected = await inspectProjectReleaseMutationTargetAsync({
    adapter,
    context,
    identity,
  });
  if (inspected.status !== 'completed') return toReleaseMutationBlock(inspected);
  if (inspected.value.target !== 'android') {
    return failed('PROJECT_RELEASE_ANDROID_PROVIDER_INVALID');
  }
  const publication = await readProjectReleaseAndroidArtifact({
    projectRoot: context.projectRoot,
    target,
    observed: inspected.value,
  });
  if (publication === null) return failed('PROJECT_RELEASE_ANDROID_ARTIFACT_REQUIRED');
  const result = await adapter.controlAsync({
    identity,
    credentials: context.access.credentials,
    resolveSecret: context.access.resolveSecret,
    desired: context.desired,
    control,
  });
  return mapControlResult(result);
}

async function executeIosControl(
  options: Parameters<typeof executeProjectReleaseControlMutation>[0],
  context: ProjectReleaseMutationContext,
  control: Extract<ReleaseLifecycleControl, { readonly target: 'ios' }>,
): Promise<ReleaseMutationResult> {
  const resolved = resolveProjectReleaseMutationAdapter({
    providers: options.runtime.providers,
    targets: context.targets,
    target: 'ios',
  });
  if (!resolved.ok) return resolved.mutation;
  const { adapter, target } = resolved;
  const result = await adapter.controlAsync({
    identity: { target: 'ios', bundleIdentifier: target.bundleIdentifier },
    credentials: context.access.credentials,
    resolveSecret: context.access.resolveSecret,
    desired: context.desired,
    control,
  });
  return mapControlResult(result);
}

function mapControlResult(result: ReleaseControlExecutionResult): ReleaseMutationResult {
  switch (result.status) {
    case 'completed':
      return { status: 'completed' };
    case 'blocked':
      return blocked(result.code);
    case 'failed':
      return failed(result.code);
  }
}

function blocked(code: string): ReleaseMutationResult {
  return { status: 'blocked', code };
}

function failed(code: string): ReleaseMutationResult {
  return { status: 'failed', code };
}
