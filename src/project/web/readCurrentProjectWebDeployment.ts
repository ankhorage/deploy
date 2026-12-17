import type { DeploymentCurrentState } from '../../domain/DeploymentCurrentState';
import { readCurrentWebDeploymentByIdPrefixAsync } from '../utils/readCurrentWebDeploymentByIdPrefixAsync.js';

export function readCurrentProjectWebDeployment(
  projectRoot: string,
): Promise<DeploymentCurrentState> {
  return readCurrentWebDeploymentByIdPrefixAsync(projectRoot, 'web-');
}
