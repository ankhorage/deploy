import { expect, test } from 'bun:test';

import { createStoreListingCurrentRevision } from './createStoreListingCurrentRevision';
import { createStoreListingPlan } from './createStoreListingPlan';
import type { StoreListingDesiredState } from './StoreListingDesiredState';
import type { StoreListingTargetState } from './StoreListingTargetState';

const desired: StoreListingDesiredState = {
  revision: 'desired',
  locales: [{ locale: 'de-CH', name: 'Ankh', summary: 'Kurz' }],
  assetSets: [
    {
      target: 'android',
      locale: 'de-CH',
      variant: 'phone',
      assets: [
        {
          md5: 'md5',
          mediaType: 'image/png',
          relativePath: 'deploy/assets/android/screenshots/de-CH/phone/01.png',
          sha256: 'sha',
          size: 1,
        },
      ],
    },
  ],
};

const current: StoreListingTargetState = {
  target: 'android',
  locales: [{ locale: 'de-CH', name: 'Ankh', summary: 'Kurz' }],
  assetSets: [
    {
      target: 'android',
      locale: 'de-CH',
      variant: 'phone',
      checksum: 'sha256',
      hashes: ['sha'],
    },
  ],
  supportedFields: ['name', 'summary', 'description', 'promoVideoUrl'],
  diagnostics: [],
};

test('store listing current revision is deterministic', () => {
  const revision = createStoreListingCurrentRevision([current]);
  expect(revision).toHaveLength(64);
  expect(createStoreListingCurrentRevision([current])).toBe(revision);
});

test('store listing plan is no-change for matching managed state', () => {
  const plan = createStoreListingPlan({ desired, currentRevision: 'current', states: [current] });
  expect(plan.status).toBe('no-change');
  expect(plan.steps).toEqual([]);
});

test('empty authored asset set plans deletion of a remote set', () => {
  const [assetSet] = desired.assetSets;
  if (!assetSet) throw new Error('Expected store listing asset set fixture.');
  const emptyDesired = { ...desired, assetSets: [{ ...assetSet, assets: [] }] };
  const plan = createStoreListingPlan({
    desired: emptyDesired,
    currentRevision: 'current',
    states: [current],
  });
  expect(plan.steps.map((step) => step.operation)).toEqual(['replace-assets']);
});

test('error diagnostics block mutation planning', () => {
  const blocked = {
    ...current,
    diagnostics: [{ code: 'X', message: 'blocked', severity: 'error' }],
  } as const;
  expect(
    createStoreListingPlan({ desired, currentRevision: 'current', states: [blocked] }).status,
  ).toBe('blocked');
});
