import type { DeployCliInput } from './DeployCliInput.js';
import { redactDeployCliText } from './redactDeployCliText.js';

export function writeDeployCliHuman(
  input: DeployCliInput,
  stream: 'stderr' | 'stdout',
  text: string,
): void {
  const safe = redactDeployCliText(text, input.context.env);
  if (stream === 'stdout') input.context.writeStdout(safe);
  else input.context.writeStderr(safe);
}
