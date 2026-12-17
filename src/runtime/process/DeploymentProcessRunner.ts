interface DeploymentProcessRequest {
  readonly args: readonly string[];
  readonly command: string;
  readonly cwd: string;
  readonly env?: Readonly<Record<string, string>>;
}

export interface DeploymentProcessResult {
  readonly exitCode: number;
  readonly stderr: string;
  readonly stdout: string;
}

export type DeploymentProcessRunner = (
  request: DeploymentProcessRequest,
) => Promise<DeploymentProcessResult>;
