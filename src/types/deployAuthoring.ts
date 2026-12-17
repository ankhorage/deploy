import type { EntityRegistry, SerializableSet } from '@ankhorage/structure';

import type { MonetizationBasePrice } from '../domain/monetization/MonetizationBasePrice';
import type { MonetizationLocalization } from '../domain/monetization/MonetizationLocalization';
import type { MonetizationSubscription } from '../domain/monetization/MonetizationSubscription';
import type { ReleaseNote } from '../domain/release/ReleaseNote';
import type { ReleaseTarget } from '../domain/release/ReleaseTarget';

export interface DeployMonetizationAuthoringValue {
  readonly products: EntityRegistry<string, DeployMonetizationProductAuthoringValue, 'id'>;
}

interface DeployMonetizationProductAuthoringBase {
  readonly basePrice: MonetizationBasePrice;
  readonly id: string;
  readonly localizations: EntityRegistry<string, MonetizationLocalization, 'locale'>;
}

export type DeployMonetizationProductAuthoringValue =
  | (DeployMonetizationProductAuthoringBase & {
      readonly kind: 'consumable';
      readonly subscription?: never;
    })
  | (DeployMonetizationProductAuthoringBase & {
      readonly kind: 'non-consumable';
      readonly subscription?: never;
    })
  | (DeployMonetizationProductAuthoringBase & {
      readonly kind: 'subscription';
      readonly subscription: MonetizationSubscription;
    });

export interface DeployReleaseAuthoringValue {
  readonly notes: EntityRegistry<string, ReleaseNote, 'locale'>;
  readonly rollout: DeployReleaseAuthoringRollout;
  readonly targets: SerializableSet<ReleaseTarget>;
  readonly version: string;
}

export interface DeployReleaseAuthoringRollout {
  readonly android?:
    | {
        readonly initialFraction: string;
        readonly mode: 'staged';
      }
    | {
        readonly mode: 'immediate';
      };
  readonly ios?: {
    readonly mode: 'immediate' | 'staged';
  };
  readonly web?: {
    readonly mode: 'immediate';
  };
}
