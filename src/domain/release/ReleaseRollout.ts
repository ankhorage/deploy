import type { ReleaseTargetRollout } from './ReleaseTargetRollout';

export interface ReleaseRollout {
  readonly android?: ReleaseTargetRollout;
  readonly ios?: ReleaseTargetRollout;
  readonly web?: ReleaseTargetRollout;
}
