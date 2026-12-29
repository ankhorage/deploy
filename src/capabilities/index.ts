import type { Capability } from '@ankhorage/contracts/capability';

/*** Publish Deploy's canonical inspection, planning, and execution capabilities. */
export const CAPABILITIES = [
  {
    id: 'deploy.inspect',
    owner: '@ankhorage/deploy',
    access: ['invoke'],
    binding: { kind: 'action', bindableAs: ['target'] },
    label: 'Inspect deployment',
    description: 'Inspect the authored project release without deploying it.',
  },
  {
    id: 'deploy.target.plan',
    owner: '@ankhorage/deploy',
    access: ['invoke'],
    binding: { kind: 'action', bindableAs: ['target'] },
    label: 'Plan deployment target',
    description: 'Plan a web, iOS, or Android deployment target without executing it.',
  },
  {
    id: 'deploy.release.plan',
    owner: '@ankhorage/deploy',
    access: ['invoke'],
    binding: { kind: 'action', bindableAs: ['target'] },
    label: 'Plan release',
    description: 'Plan the authored project release without executing it.',
  },
  {
    id: 'deploy.execute',
    owner: '@ankhorage/deploy',
    access: ['invoke'],
    binding: { kind: 'action', bindableAs: ['target'] },
    label: 'Execute deployment',
    description: 'Inspect, plan and execute the authored project release.',
  },
] as const satisfies readonly Capability[];
