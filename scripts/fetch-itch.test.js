// @vitest-environment node
import { test, expect } from 'vitest';
import { normalizeItch, fetchAll } from './fetch-itch.mjs';

const raw = { title: 'Lucky Line', cover_image: 'c', screenshots: ['a'], tags: ['t'], price: '$0.00', extra: 1 };
const prevEntry = { title: 'Old', cover: 'o', screenshots: [], tags: [], price: '$0.00' };

test('normalizeItch maps cover_image', () => {
  expect(normalizeItch(raw)).toEqual({ title: 'Lucky Line', cover: 'c', screenshots: ['a'], tags: ['t'], price: '$0.00' });
});

test('failed fetch keeps the previous entry and reports it', async () => {
  const fetchImpl = async (url) =>
    url.includes('chameleons') ? { ok: false, status: 503 } : { ok: true, json: async () => raw };
  const { data, failed } = await fetchAll(['lucky-line', 'chameleons'], { fetchImpl, previous: { chameleons: prevEntry } });
  expect(data['lucky-line'].cover).toBe('c');
  expect(data.chameleons).toEqual(prevEntry);
  expect(failed).toEqual(['chameleons']);
});

test('network error never throws', async () => {
  const fetchImpl = async () => { throw new Error('offline'); };
  const { data, failed } = await fetchAll(['chameleons'], { fetchImpl, previous: { chameleons: prevEntry } });
  expect(data).toEqual({ chameleons: prevEntry });
  expect(failed).toEqual(['chameleons']);
});
