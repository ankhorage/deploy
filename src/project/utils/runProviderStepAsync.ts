import type { DeploymentProviderResult } from '@ankhorage/contracts/deploy-provider';

import type { DeploymentFailure } from '../../domain/DeploymentFailure';
import type { DeploymentStepOutcome } from '../../domain/DeploymentStepOutcome';

import { toIncompleteStepOutcome } from './toIncompleteStepOutcome.js';

/*** Resolve provider ports, invoke one provider operation and map its result to a step outcome. */
export async function runProviderStepAsync<Ports, Value>(options: {
  readonly resolved:
    | { readonly failure: DeploymentFailure; readonly ok: false }
    | { readonly ok: true; readonly value: Ports };
  readonly invokeAsync: (ports: Ports) => Promise<DeploymentProviderResult<Value>>;
  readonly onCompleted: (value: Value, ports: Ports) => DeploymentStepOutcome;
}): Promise<DeploymentStepOutcome> {
  if (!options.resolved.ok) return { status: 'failed', error: options.resolved.failure };
  const ports = options.resolved.value;
  const result = await options.invokeAsync(ports);
  return result.status === 'completed'
    ? options.onCompleted(result.value, ports)
    : toIncompleteStepOutcome(result);
}
