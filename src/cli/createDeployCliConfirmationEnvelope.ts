import type { ReleasePlan } from '../index.js';
import type { ProjectReleaseInspection } from '../project/index.js';

import { createDeployCliReleaseSummary } from './createDeployCliReleaseSummary';
import { DEPLOY_CLI_EXIT_CODES } from './DeployCliExitCodes.js';
import type { DeployCliJsonEnvelope } from './DeployCliJsonEnvelope.js';

export function createDeployCliConfirmationEnvelope(
  inspection: ProjectReleaseInspection,
  plan: ReleasePlan,
  env: Readonly<Record<string, string | undefined>>,
): DeployCliJsonEnvelope {
  return {
    kind: 'ankh-deploy-result',
    version: 1,
    phase: 'confirmation',
    status: 'confirmation-required',
    exitCode: DEPLOY_CLI_EXIT_CODES.confirmationRequired,
    ...createDeployCliReleaseSummary(inspection, plan, env),
  };
}
