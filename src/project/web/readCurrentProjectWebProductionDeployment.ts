import type { DeploymentCurrentState } from '../../domain/DeploymentCurrentState';
import { readCurrentWebDeploymentByIdPrefixAsync } from '../utils/readCurrentWebDeploymentByIdPrefixAsync.js';

export function readCurrentProjectWebProductionDeployment(
  projectRoot: string,
): Promise<DeploymentCurrentState> {
  return readCurrentWebDeploymentByIdPrefixAsync(projectRoot, 'web-production-');
}
