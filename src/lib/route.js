import { useCallback, useEffect, useState } from 'react';

const FILTERS = ['games', 'tools'];
const WORK_PREFIX = '#/work/';
const DEFAULT_ROUTE = { filter: 'all', workSlug: null };

function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

export function parseHash(hash, knownSlugs) {
  const raw = decode(hash ?? '');
  if (raw === null || raw === '' || raw === '#') return DEFAULT_ROUTE;
  if (raw.startsWith(WORK_PREFIX)) {
    const slug = raw.slice(WORK_PREFIX.length);
    return { filter: 'all', workSlug: knownSlugs.includes(slug) ? slug : null };
  }
  const name = raw.replace(/^#/, '');
  return { filter: FILTERS.includes(name) ? name : 'all', workSlug: null };
}

export function toHash({ filter, workSlug }) {
  if (workSlug) return `${WORK_PREFIX}${workSlug}`;
  if (filter && filter !== 'all') return `#${filter}`;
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
      const url = hash || window.location.pathname + window.location.search;
      window.history.pushState(null, '', url);
      setRouteState(parseHash(hash, slugs));
    },
    [slugsKey],
  );

  return [route, setRoute];
}
