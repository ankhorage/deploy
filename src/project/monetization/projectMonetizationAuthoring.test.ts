import { expect, test } from 'bun:test';
import { promises as fs } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { expectRejects } from '../expectRejects.test';

import { readProjectMonetization } from './readProjectMonetization';
import { writeProjectMonetization } from './writeProjectMonetization';

test('monetization authoring validates, normalizes, persists, and revises', async () => {
  const root = await createRoot();
  try {
    const written = await writeProjectMonetization({
      projectRoot: root,
      products: [
        {
          id: 'pro.monthly',
          kind: 'subscription',
          localizations: [{ description: 'Monthly Pro', locale: 'en-us', name: 'Pro' }],
          basePrice: { amount: '4.9900', country: 'ch', currency: 'chf' },
          subscription: { family: 'pro', level: 1, period: 'P1M' },
        },
      ],
    });

    expect(written.products[0]).toMatchObject({
      id: 'pro.monthly',
      localizations: [{ description: 'Monthly Pro', locale: 'en-US', name: 'Pro' }],
      basePrice: { amount: '4.99', country: 'CH', currency: 'CHF' },
    });
    expect(written.revision.length).toBeGreaterThan(0);
    expect(await readProjectMonetization({ projectRoot: root })).toEqual(written);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test('invalid monetization authoring is rejected before replacing canonical state', async () => {
  const root = await createRoot();
  try {
    const initial = await writeProjectMonetization({
      projectRoot: root,
      products: [
        {
          id: 'coins',
          kind: 'consumable',
          localizations: [{ description: 'Coin pack', locale: 'en-US', name: 'Coins' }],
          basePrice: { amount: '1.5', country: 'CH', currency: 'CHF' },
        },
      ],
    });
    await expectRejects(
      writeProjectMonetization({
        projectRoot: root,
        products: [
          {
            id: 'broken',
            kind: 'consumable',
            localizations: [{ description: 'Broken', locale: 'en-US', name: 'Broken' }],
            basePrice: { amount: '0', country: 'CH', currency: 'CHF' },
          },
        ],
      }),
      'MONETIZATION_PRODUCTS_INVALID',
    );

    expect(await readProjectMonetization({ projectRoot: root })).toEqual(initial);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

async function createRoot(): Promise<string> {
  return fs.mkdtemp(path.join(tmpdir(), 'ankh-deploy-monetization-authoring-'));
}
