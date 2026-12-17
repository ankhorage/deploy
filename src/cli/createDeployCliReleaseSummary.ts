import type { ReleasePlan } from '../index.js';
import type { ProjectReleaseInspection } from '../project/index.js';

import { redactDeployCliActions } from './redactDeployCliActions.js';
import { redactDeployCliPlan } from './redactDeployCliPlan.js';
import { redactDeployCliText } from './redactDeployCliText.js';

/*** Create the redacted release, plan and action sections shared by Deploy CLI envelopes. */
export function createDeployCliReleaseSummary(
  inspection: ProjectReleaseInspection,
  plan: ReleasePlan,
  env: Readonly<Record<string, string | undefined>>,
) {
  return {
    release: {
      version: redactDeployCliText(inspection.desired.version, env),
      targets: inspection.desired.targets,
      revision: redactDeployCliText(inspection.desired.revision, env),
    },
    plan: redactDeployCliPlan(plan, env),
    actions: redactDeployCliActions(inspection.actions, env),
  };
}
