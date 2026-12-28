import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { games } from '../src/content/site.js';

const ITCH_BASE = 'https://patriondigital.itch.io';
const TIMEOUT_MS = 10000;
export const OUT_PATH = fileURLToPath(new URL('../src/content/itch.generated.json', import.meta.url));

export function normalizeItch(raw) {
  return {
    title: raw.title,
    cover: raw.cover_image,
    screenshots: raw.screenshots ?? [],
    tags: raw.tags ?? [],
    price: raw.price,
  };
}

export async function fetchAll(slugs, { fetchImpl = fetch, previous = {} } = {}) {
  const data = {};
  const failed = [];
  await Promise.all(
    slugs.map(async (slug) => {
      try {
        const res = await fetchImpl(`${ITCH_BASE}/${slug}/data.json`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = await res.json();
        if (typeof raw?.title !== 'string' || raw.title.trim() === '') throw new Error('not itch data');
        data[slug] = normalizeItch(raw);
      } catch {
        failed.push(slug);
        if (previous[slug]) data[slug] = previous[slug];
      }
    }),
  );
  // keep deterministic ordering
  const ordered = {};
  for (const slug of slugs) if (data[slug]) ordered[slug] = data[slug];
  return { data: ordered, failed: slugs.filter((s) => failed.includes(s)) };
}

async function main() {
  let previous = {};
  try {
    previous = JSON.parse(readFileSync(OUT_PATH, 'utf8'));
  } catch {
    /* no previous file */
  }
  const { data, failed } = await fetchAll(
    games.filter((g) => g.itch !== false).map((g) => g.slug),
    { previous },
  );
  writeFileSync(OUT_PATH, JSON.stringify({ ...previous, ...data }, null, 2) + '\n');
  if (failed.length) console.warn(`[fetch-itch] failed, kept previous data for: ${failed.join(', ')}`);
}

// True when this module is the script node was started with. pathToFileURL
// escapes spaces and handles Windows paths, which a hand-built file:// URL doesn't.
export function isCli(metaUrl, argv1) {
  return Boolean(argv1) && metaUrl === pathToFileURL(argv1).href;
}

if (isCli(import.meta.url, process.argv[1])) {
  main().catch((e) => console.warn('[fetch-itch] unexpected error', e));
}
