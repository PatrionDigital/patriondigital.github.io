import { describe, test, expect } from 'vitest';
import { buildWorks, filterWorks, hasText } from './works.js';
import * as site from '../content/site.js';

const itch = {
  'lucky-line': {
    title: 'Lucky Line',
    cover: 'https://img.itch.zone/c.png',
    screenshots: ['s1', 's2', 's3', 's4'],
    tags: ['puzzle', 'score-attack'],
    price: '$0.00',
  },
};

const fixtureContent = {
  games: [
    { slug: 'lucky-line', title: 'Lucky Line', builtWith: ['tumbler'] },
    { slug: 'chameleons', title: 'Chameleons' },
  ],
  tools: [
    {
      slug: 'tumbler',
      title: 'Tumbler',
      oneLiner: 'Juice',
      version: 'v0.1.0',
      repo: 'https://github.com/PatrionDigital/Tumbler',
      public: true,
      usedIn: ['lucky-line'],
    },
    { slug: 'gantry', title: 'Gantry', oneLiner: 'Panel', repo: 'https://github.com/PatrionDigital/Gantry', public: false },
  ],
  feedOrder: ['lucky-line', 'tumbler', 'chameleons'],
};

describe('buildWorks', () => {
  test('orders works by feedOrder and merges itch data', () => {
    const w = buildWorks(fixtureContent, itch);
    expect(w.map((x) => x.slug)).toEqual(['lucky-line', 'tumbler', 'chameleons']);
    expect(w[0].thumb).toBe('https://img.itch.zone/c.png');
    expect(w[0].shots).toHaveLength(4);
    expect(w[0].href).toBe('https://patriondigital.itch.io/lucky-line');
    expect(w[0].meta).toBe('Game · browser · free on itch.io');
    expect(w[0].blurb).toBe('puzzle · score-attack');
  });

  test('game missing from itch data still builds with no media', () => {
    const w = buildWorks(fixtureContent, {});
    const ch = w.find((x) => x.slug === 'chameleons');
    expect(ch.title).toBe('Chameleons');
    expect(ch.thumb).toBeNull();
    expect(ch.hero).toBeNull();
  });

  test('content media overrides itch media', () => {
    const content = {
      ...fixtureContent,
      games: [{ slug: 'lucky-line', title: 'Lucky Line', media: { hero: 'h.mp4', heroType: 'video', thumb: 't.png', shots: ['x'] } }],
      feedOrder: ['lucky-line'],
    };
    const [w] = buildWorks(content, itch);
    expect(w.hero).toEqual({ src: 'h.mp4', type: 'video' });
    expect(w.thumb).toBe('t.png');
    expect(w.shots).toEqual(['x']);
  });

  test('tool links are "Used in", game links "Built with"', () => {
    const w = buildWorks(fixtureContent, itch);
    expect(w[0].links).toEqual({
      label: 'Built with',
      slugs: ['tumbler'],
      items: [{ slug: 'tumbler', title: 'Tumbler' }],
    });
    expect(w[1].links).toEqual({
      label: 'Used in',
      slugs: ['lucky-line'],
      items: [{ slug: 'lucky-line', title: 'Lucky Line' }],
    });
  });

  test('game facts: price, engine, tags, released, built with (only with text)', () => {
    const content = {
      ...fixtureContent,
      games: [{ slug: 'lucky-line', title: 'Lucky Line', engine: 'Unity 6', year: 2026, builtWith: ['tumbler'] }, { slug: 'chameleons', title: 'Chameleons' }],
    };
    const w = buildWorks(content, itch);
    expect(w[0].facts).toEqual([
      ['Price', 'Free'],
      ['Engine', 'Unity 6'],
      ['Tags', 'puzzle, score-attack'],
      ['Released', '2026'],
      ['Built with', 'Tumbler'],
    ]);
    expect(w[2].facts).toEqual([]);
  });

  test('tool facts: version, unity, git url, status', () => {
    const content = { ...fixtureContent, feedOrder: ['tumbler', 'gantry'] };
    const [pub, priv] = buildWorks(content, itch);
    expect(pub.facts).toEqual([
      ['Version', 'v0.1.0'],
      ['Unity', 'Unity 6'],
      ['Git URL', 'https://github.com/PatrionDigital/Tumbler.git'],
      ['Status', 'Public'],
    ]);
    expect(priv.facts).toEqual([
      ['Unity', 'Unity 6'],
      ['Git URL', 'https://github.com/PatrionDigital/Gantry.git'],
      ['Status', 'Private for now'],
    ]);
  });

  test('private tool has no installUrl; public tool gets repo.git#version', () => {
    const content = { ...fixtureContent, feedOrder: ['tumbler', 'gantry'] };
    const [pub, priv] = buildWorks(content, itch);
    expect(pub.installUrl).toBe('https://github.com/PatrionDigital/Tumbler.git#v0.1.0');
    expect(pub.meta).toBe('Unity package · v0.1.0');
    expect(priv.installUrl).toBeNull();
    expect(priv.meta).toBe('Unity package');
  });

  test('paid game meta shows price', () => {
    const [w] = buildWorks(
      { games: [{ slug: 'g', title: 'G' }], tools: [], feedOrder: ['g'] },
      { g: { price: '$5.00', tags: [] } },
    );
    expect(w.meta).toBe('Game · browser · $5.00 on itch.io');
  });
});

test('filterWorks', () => {
  const w = buildWorks(fixtureContent, itch);
  expect(filterWorks(w, 'tools').every((x) => x.kind === 'TOOL')).toBe(true);
  expect(filterWorks(w, 'games').every((x) => x.kind === 'GAME')).toBe(true);
  expect(filterWorks(w, 'all')).toHaveLength(3);
});

test('hasText', () => {
  expect([undefined, '', '  ', [], ['']].map(hasText)).toEqual([false, false, false, false, false]);
  expect(hasText(['a'])).toBe(true);
  expect(hasText('a')).toBe(true);
});

function strings(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

test('real content: no bracket placeholders anywhere', () => {
  const all = strings(Object.values(site));
  expect(all.length).toBeGreaterThan(20);
  for (const s of all) expect(s).not.toMatch(/\[[^\]]+\]/);
});

test('real content: every feedOrder slug exists', () => {
  const slugs = [...site.games, ...site.tools].map((x) => x.slug);
  expect(site.feedOrder.every((s) => slugs.includes(s))).toBe(true);
  expect(site.tools.filter((t) => t.public).map((t) => t.slug)).toEqual(['mortise']);
});

describe('game meta price wording', () => {
  const meta = (price) => buildWorks({ games: [{ slug: 'g', title: 'G' }], tools: [], feedOrder: ['g'] }, { g: { price } })[0].meta;
  test('free only when $0.00', () => expect(meta('$0.00')).toBe('Game · browser · free on itch.io'));
  test('missing price omits price', () => expect(meta(undefined)).toBe('Game · browser · on itch.io'));
  test('other price shown', () => expect(meta('$3.00')).toBe('Game · browser · $3.00 on itch.io'));
});

describe('store and coming-soon games', () => {
  const build = (game) => buildWorks({ games: [{ slug: 'g', title: 'G', platforms: 'iPhone', ...game }], tools: [], feedOrder: ['g'] })[0];
  const store = { kind: 'steam', href: 'https://store.example/g', soon: 'Jan 6 on Steam' };

  test('meta names the date before launch and the store after', () => {
    expect(build({ store: { ...store, launchAt: '2999-01-01T00:00:00Z' } }).meta).toBe('Game · iPhone · Jan 6 on Steam');
    expect(build({ store: { ...store, launchAt: '2000-01-01T00:00:00Z' } }).meta).toBe('Game · iPhone · on Steam');
  });

  test('a coming-soon game that is not on itch has no link', () => {
    const w = build({ comingSoon: true, itch: false });
    expect(w.meta).toBe('Game · iPhone · coming soon');
    expect(w.href).toBeNull();
  });
});
