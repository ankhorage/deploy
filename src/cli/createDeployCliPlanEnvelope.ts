import type { ReleasePlan } from '../index.js';
import type { ProjectReleaseInspection } from '../project/index.js';

import { createDeployCliReleaseSummary } from './createDeployCliReleaseSummary';
import type { DeployCliJsonEnvelope } from './DeployCliJsonEnvelope.js';
import type { DeployCliPlanOutcome } from './DeployCliPlanOutcome.js';

export function createDeployCliPlanEnvelope(
  inspection: ProjectReleaseInspection,
  plan: ReleasePlan,
  outcome: DeployCliPlanOutcome,
  env: Readonly<Record<string, string | undefined>>,
): DeployCliJsonEnvelope {
  return {
    kind: 'ankh-deploy-result',
    version: 1,
    phase: 'plan',
    status: outcome.status,
    exitCode: outcome.exitCode,
    ...createDeployCliReleaseSummary(inspection, plan, env),
  };
}
