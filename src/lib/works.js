const ITCH_BASE = 'https://patriondigital.itch.io';

export function hasText(value) {
  if (value == null) return false;
  if (Array.isArray(value)) return value.some(hasText);
  return String(value).trim() !== '';
}

function buildGame(game, itch) {
  const data = itch?.[game.slug] ?? {};
  const media = game.media ?? {};
  const price = data.price;
  const tags = data.tags ?? [];
  const heroSrc = media.hero ?? data.cover ?? null;
  const facts = [];
  if (game.year) facts.push(['Year', String(game.year)]);
  if (game.engine) facts.push(['Engine', game.engine]);
  return {
    slug: game.slug,
    kind: 'GAME',
    title: game.title ?? data.title ?? game.slug,
    meta: `Game · browser · ${price === '$0.00' ? 'free ' : price ? `${price} ` : ''}on itch.io`,
    blurb: hasText(game.pitch) ? game.pitch : tags.slice(0, 3).join(' · '),
    href: `${ITCH_BASE}/${game.slug}`,
    links: { label: 'Built with', slugs: game.builtWith ?? [] },
    thumb: media.thumb ?? data.cover ?? null,
    hero: heroSrc ? { src: heroSrc, type: media.hero ? (media.heroType ?? 'image') : 'image' } : null,
    shots: media.shots ?? data.screenshots ?? [],
    tags,
    facts,
    features: [],
    long: game.long ?? [],
    isPublic: true,
    installUrl: null,
  };
}

function buildTool(tool) {
  const media = tool.media ?? {};
  const facts = [];
  if (tool.version) facts.push(['Version', tool.version]);
  const installUrl =
    tool.public && tool.repo ? `${tool.repo}.git${tool.version ? `#${tool.version}` : ''}` : null;
  return {
    slug: tool.slug,
    kind: 'TOOL',
    title: tool.title,
    meta: tool.version ? `Unity package · ${tool.version}` : 'Unity package',
    blurb: tool.oneLiner,
    href: tool.repo,
    links: { label: 'Used in', slugs: tool.usedIn ?? [] },
    thumb: media.thumb ?? null,
    hero: media.hero ? { src: media.hero, type: media.heroType ?? 'image' } : null,
    shots: media.shots ?? [],
    tags: [],
    facts,
    features: tool.features ?? [],
    long: tool.long ?? [],
    isPublic: Boolean(tool.public),
    installUrl,
  };
}

export function buildWorks({ games, tools, feedOrder }, itch = {}) {
  const bySlug = new Map();
  for (const g of games) bySlug.set(g.slug, buildGame(g, itch));
  for (const t of tools) bySlug.set(t.slug, buildTool(t));
  return feedOrder.map((slug) => bySlug.get(slug)).filter(Boolean);
}

export function filterWorks(works, filter) {
  if (filter === 'games') return works.filter((w) => w.kind === 'GAME');
  if (filter === 'tools') return works.filter((w) => w.kind === 'TOOL');
  return works;
}
