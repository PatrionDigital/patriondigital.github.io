import { test, expect } from 'vitest';
import { companiesWithEntries, flattenCredits, latestItem } from './credits.js';
import { companies } from '../content/site.js';

test('credits: Square Enix 7 entries, Patrion Digital 5, 12 flattened', () => {
  const c = companiesWithEntries(companies);
  expect(c[0].entries).toHaveLength(7);
  expect(c[1].entries).toHaveLength(5);
  expect(flattenCredits(companies)).toHaveLength(12);
});

test('flattenCredits shape; blurb omitted when absent', () => {
  const flat = flattenCredits(companies);
  expect(flat[0]).toMatchObject({ company: 'se', companyName: 'Square Enix' });
  const ff7 = flat.find((x) => x.title === 'FF7: Revelation');
  expect('blurb' in ff7).toBe(false);
});

test('companiesWithEntries drops empty companies', () => {
  expect(companiesWithEntries([{ key: 'x', entries: [] }, companies[0]])).toHaveLength(1);
});

test('latestItem is entries[1]', () => {
  expect(latestItem(companies[0]).title).toBe('FF7: Revelation');
  expect(latestItem(companies[1]).title).toBe('Lucky Line');
});

test('flattenCredits treats whitespace-only blurb as absent', () => {
  const out = flattenCredits([{ key: 'k', name: 'K', entries: [{ title: 'T', org: 'O', years: '1', blurb: '   ' }] }]);
  expect('blurb' in out[0]).toBe(false);
});
