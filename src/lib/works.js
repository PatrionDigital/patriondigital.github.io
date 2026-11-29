const ITCH_BASE = 'https://patriondigital.itch.io';

export function hasText(value) {
  if (value == null) return false;
  if (Array.isArray(value)) return value.some(hasText);
  return String(value).trim() !== '';
}

function linksOf(label, slugs, titleOf) {
  return { label, slugs, items: slugs.map((slug) => ({ slug, title: titleOf(slug) })) };
}

function buildGame(game, itch, titleOf) {
  const data = itch?.[game.slug] ?? {};
  const media = game.media ?? {};
  const price = data.price;
  const tags = data.tags ?? [];
  const heroSrc = media.hero ?? data.cover ?? null;
  const builtWith = game.builtWith ?? [];
  const facts = [];
  const add = (label, value) => {
    if (hasText(value)) facts.push([label, value]);
  };
  add('Price', price === '$0.00' ? 'Free' : price);
  add('Engine', game.engine);
  add('Tags', tags.join(', '));
  add('Released', game.year ? String(game.year) : '');
  add('Built with', builtWith.map(titleOf).join(', '));
  return {
    slug: game.slug,
    kind: 'GAME',
    title: game.title ?? data.title ?? game.slug,
    meta: `Game · browser · ${price === '$0.00' ? 'free ' : price ? `${price} ` : ''}on itch.io`,
    blurb: hasText(game.pitch) ? game.pitch : tags.slice(0, 3).join(' · '),
    href: `${ITCH_BASE}/${game.slug}`,
    links: linksOf('Built with', builtWith, titleOf),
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

function buildTool(tool, titleOf) {
  const media = tool.media ?? {};
  const facts = [];
  if (tool.version) facts.push(['Version', tool.version]);
  facts.push(['Unity', 'Unity 6']);
  if (tool.repo) facts.push(['Git URL', `${tool.repo}.git`]);
  facts.push(['Status', tool.public ? 'Public' : 'Private for now']);
  const installUrl =
    tool.public && tool.repo ? `${tool.repo}.git${tool.version ? `#${tool.version}` : ''}` : null;
  return {
    slug: tool.slug,
    kind: 'TOOL',
    title: tool.title,
    meta: tool.version ? `Unity package · ${tool.version}` : 'Unity package',
    blurb: tool.oneLiner,
    href: tool.repo,
    links: linksOf('Used in', tool.usedIn ?? [], titleOf),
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
  const titles = new Map();
  for (const g of games) titles.set(g.slug, g.title ?? itch?.[g.slug]?.title ?? g.slug);
  for (const t of tools) titles.set(t.slug, t.title);
  const titleOf = (slug) => titles.get(slug) ?? slug;
  const bySlug = new Map();
  for (const g of games) bySlug.set(g.slug, buildGame(g, itch, titleOf));
  for (const t of tools) bySlug.set(t.slug, buildTool(t, titleOf));
  return feedOrder.map((slug) => bySlug.get(slug)).filter(Boolean);
}

export function filterWorks(works, filter) {
  if (filter === 'games') return works.filter((w) => w.kind === 'GAME');
  if (filter === 'tools') return works.filter((w) => w.kind === 'TOOL');
  return works;
}
