import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { assertTermsDatesReady, fillTermsDates } from './termsDates.ts';

const dates = { release: '2027-01-12', hosts: '2027-02-01' };
const pages = ['app/legal/terms-content.ts', 'app/legal/privacy-content.ts', 'app/page.tsx'].map((file) =>
  readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
);
const placeholder = /\[(?:ΗΜΕΡΟΜΗΝΙΑ|GO-LIVE|HOST)[^\]]*\]/g;

test('two dates fill every place in the terms, the privacy policy and the FAQ', () => {
  const lines = pages.flatMap((text) => text.split('\n')).filter((line) => line.match(placeholder));
  assert.equal(lines.length, 18);
  const filled = fillTermsDates(lines, dates).join('\n');
  assert.equal(filled.match(placeholder), null);
  for (const text of ['12 Ιανουαρίου 2027', '12 January 2027', '1 Φεβρουαρίου 2027', '1 February 2027']) {
    assert.ok(filled.includes(text), text);
  }
});

test('a missing, mistyped or reversed date stops the production build', () => {
  assertTermsDatesReady(dates);
  assert.throws(() => assertTermsDatesReady({ release: '2027-01-12', hosts: null }), /hosts/);
  assert.throws(() => assertTermsDatesReady({ release: '12/01/2027', hosts: '2027-02-01' }), /release/);
  assert.throws(() => assertTermsDatesReady({ release: '2027-02-01', hosts: '2027-01-12' }), /later/);
});
