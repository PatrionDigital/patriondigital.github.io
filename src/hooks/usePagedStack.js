import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FALLBACK_PANEL_H, clampPage, pageAt, stackLayout } from '@/lib/paging';

// State for the desktop paged stack: the measured panel height, the page on
// screen, and the index of the card to keep on screen across a resize (anchor).
// `snap` asks the scroll container to jump (no animation) to a page's stick point.

// The page holding card `anchor` in a panel `panelH` tall, and a snap to it.
function placed(panelH, count, anchor) {
  const { perPage, pageCount, stickAt } = stackLayout(count, panelH || FALLBACK_PANEL_H);
  const page = clampPage(Math.floor(anchor / perPage), pageCount);
  return { page, snap: { top: stickAt[page] ?? 0 } };
}

function resetState(panelH, count, resetKey, anchor) {
  return { key: resetKey, panelH, anchor, ...placed(panelH, count, anchor) };
}

function resized(state, height, count) {
  if (height === state.panelH) return state;
  return { ...state, panelH: height, ...placed(height, count, state.anchor) };
}

function scrollEl(el, top, behavior) {
  if (!el) return;
  if (typeof el.scrollTo === 'function') el.scrollTo({ top, behavior });
  else el.scrollTop = top;
}

export function usePagedStack({ count, resetKey, initialAnchor = 0, reducedMotion = false }) {
  const [state, setState] = useState(() => resetState(0, count, resetKey, initialAnchor));

  // A new filter rebuilds the pages from page 1 (or from the card being jumped to).
  let current = state;
  if (state.key !== resetKey) {
    current = resetState(state.panelH, count, resetKey, initialAnchor);
    setState(current);
  }

  const panelH = current.panelH || FALLBACK_PANEL_H;
  const layout = useMemo(() => stackLayout(count, panelH), [count, panelH]);
  const page = clampPage(current.page, layout.pageCount);

  const elRef = useRef(null);
  const countRef = useRef(count);
  const latest = useRef({ layout, page });
  useLayoutEffect(() => {
    countRef.current = count;
    latest.current = { layout, page };
  });

  // Jump (no animation) to the snap position after a resize or a filter change.
  const { snap } = current;
  useLayoutEffect(() => {
    scrollEl(elRef.current, snap.top, 'auto');
  }, [snap]);

  // Ref callback for the scroll container: measure it, and restore the page
  // when the list comes back (for example after closing an item page).
  const attach = useCallback((el) => {
    elRef.current = el;
    const { layout: l, page: p } = latest.current;
    if (p > 0) scrollEl(el, l.stickAt[p] ?? 0, 'auto');
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        // The padding box (clientHeight), not contentRect: the stack maths
        // counts the scroller's bottom padding as part of the scroll range.
        const entry = entries[entries.length - 1];
        const height = entry.target.clientHeight || entry.borderBoxSize?.[0]?.blockSize || 0;
        setState((s) => resized(s, height, countRef.current));
      });
      ro.observe(el);
    }
    return () => {
      ro?.disconnect();
      if (elRef.current === el) elRef.current = null;
    };
  }, []);

  const onScroll = useCallback(
    (event) => {
      const p = pageAt(event.currentTarget.scrollTop, layout.stickAt);
      setState((s) => (s.page === p ? s : { ...s, page: p, anchor: p * layout.perPage }));
    },
    [layout],
  );

  const goPage = useCallback(
    (n) => {
      const target = clampPage(n, layout.pageCount);
      scrollEl(elRef.current, layout.stickAt[target] ?? 0, reducedMotion ? 'auto' : 'smooth');
    },
    [layout, reducedMotion],
  );

  const goToIndex = useCallback((index) => goPage(Math.floor(index / layout.perPage)), [goPage, layout]);

  return { layout, page, attach, onScroll, goPage, goToIndex };
}
