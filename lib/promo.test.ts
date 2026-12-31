// @ts-nocheck — Node's runner needs a .ts import, which this tsconfig rejects.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { APP_STORE, getPromo, PLAY_STORE, storeUrl } from './promo.ts';

describe('«Κλείσε από το web»', () => {
  it('opens the Spartak garage from the Spartak page', () => {
    assert.equal(
      getPromo('Spartak').webHref,
      'https://app.parkspotly.gr/map?facility=4e91d52f-983a-4b89-92ac-fe7ffe6faaac'
    );
  });

  it('stays on the start page for WELCOME3', () => {
    assert.equal(getPromo('welcome3').webHref, 'https://app.parkspotly.gr');
  });

  it('leaves phones on their store', () => {
    assert.equal(storeUrl('ios'), APP_STORE);
    assert.equal(storeUrl('android'), PLAY_STORE);
  });
});
