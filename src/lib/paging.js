// Pages of list cards for the desktop works panel. Each page is a sheet that fills
// the panel; scrolling rolls the next sheet up over the last, which shrinks slightly
// and keeps peeking out above. Ported from the wireframe (docs/design/wireframes/Main.dc.html).

export const STACK_DEFAULTS = { cardH: 176, gap: 12, pad: 12, peek: 14, maxDepth: 3 };
// Vertical gap between consecutive sheets in the scroll flow.
export const SHEET_GAP = 32;
// Bottom padding inside the scroll container. Without it the scroll range ends
// 8px short of the last sheet's stick point and the last page is unreachable.
export const SCROLL_PAD_BOTTOM = 24;
// Panel height to lay out with before the panel has been measured.
export const FALLBACK_PANEL_H = 560;

export function cardsPerPage(panelHeight, opts = {}) {
  const { cardH, gap, pad, peek, maxDepth } = { ...STACK_DEFAULTS, ...opts };
  return Math.max(1, Math.floor((panelHeight - maxDepth * peek - 8 - 2 * pad + gap) / (cardH + gap)));
}

export function paginate(items, perPage) {
  const pages = [];
  for (let k = 0; k < items.length; k += perPage) pages.push(items.slice(k, k + perPage));
  return pages;
}

export function clampPage(page, pageCount) {
  if (pageCount <= 0) return 0;
  return Math.min(Math.max(0, page), pageCount - 1);
}

export function stackStyle(index, progress) {
  const { peek, maxDepth } = STACK_DEFAULTS;
  return { top: Math.min(index, maxDepth) * peek, scale: 1 - 0.06 * progress, zIndex: index + 1 };
}

// Geometry of every sheet for `count` items in a panel `panelH` tall:
// tops (sticky offset), heights, offsets (position in the scroll flow) and
// stickAt (the scrollTop at which each sheet sticks; page n starts there) and
// contentHeight (the scroll height, bottom padding included). `panelH` is the
// scroller's padding-box height (clientHeight).
export function stackLayout(count, panelH, opts = {}) {
  const { cardH, pad } = { ...STACK_DEFAULTS, ...opts };
  const perPage = cardsPerPage(panelH, opts);
  const pageCount = Math.ceil(count / perPage);
  const tops = [];
  for (let i = 0; i < pageCount; i++) tops.push(stackStyle(i, 0).top);
  const heights = tops.map((t) => Math.max(cardH + 2 * pad, panelH - t - 8));
  const offsets = [];
  let run = 0;
  heights.forEach((h) => {
    offsets.push(run);
    run += h + SHEET_GAP;
  });
  const stickAt = offsets.map((o, i) => o - tops[i]);
  const contentHeight = (pageCount ? run - SHEET_GAP : 0) + SCROLL_PAD_BOTTOM;
  return { perPage, pageCount, tops, heights, offsets, stickAt, contentHeight };
}

// The page on screen at `scrollTop`: the last one whose stick point has been reached.
export function pageAt(scrollTop, stickAt) {
  let current = 0;
  stickAt.forEach((v, i) => {
    if (scrollTop >= v - 2) current = i;
  });
  return current;
}
