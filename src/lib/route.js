import { useCallback, useEffect, useState } from 'react';

const FILTERS = ['games', 'tools'];
const DEFAULT_ROUTE = { filter: 'all', workSlug: null };
// `#/work/<slug>` (All) or `#games/work/<slug>`, `#tools/work/<slug>`: an item
// page opened from a filtered list keeps that filter, so its siblings and
// "← All work" stay within it.
const WORK_ROUTE = /^#([^/]*)\/work\/(.*)$/;

function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

const filterOf = (name) => (FILTERS.includes(name) ? name : 'all');

export function parseHash(hash, knownSlugs) {
  const raw = decode(hash ?? '');
  if (raw === null || raw === '' || raw === '#') return DEFAULT_ROUTE;
  const work = WORK_ROUTE.exec(raw);
  if (work) {
    const [, filter, slug] = work;
    return { filter: filterOf(filter), workSlug: knownSlugs.includes(slug) ? slug : null };
  }
  return { filter: filterOf(raw.replace(/^#/, '')), workSlug: null };
}

export function toHash({ filter, workSlug }) {
  const filtered = filter && filter !== 'all';
  if (workSlug) return `#${filtered ? filter : ''}/work/${workSlug}`;
  if (filtered) return `#${filter}`;
  return '';
}

export function useHashRoute(knownSlugs) {
  const slugsKey = knownSlugs.join('\n');

  const [route, setRouteState] = useState(() =>
    parseHash(window.location.hash, knownSlugs),
  );

  useEffect(() => {
    const slugs = slugsKey ? slugsKey.split('\n') : [];
    const sync = () => setRouteState(parseHash(window.location.hash, slugs));
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    sync();
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, [slugsKey]);

  const setRoute = useCallback(
    (next) => {
      const slugs = slugsKey ? slugsKey.split('\n') : [];
      const hash = toHash(next);
      // Re-picking the current filter (or route) adds no history entry.
      if (hash !== window.location.hash) {
        const url = hash || window.location.pathname + window.location.search;
        window.history.pushState(null, '', url);
      }
      setRouteState(parseHash(hash, slugs));
    },
    [slugsKey],
  );

  return [route, setRoute];
}
