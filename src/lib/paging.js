// Pages of list cards for the desktop works panel. Each page is a sheet that fills
// the panel; scrolling rolls the next sheet up over the last, which shrinks slightly
// and keeps peeking out above. Ported from the wireframe (docs/design/wireframes/Main.dc.html).

export const STACK_DEFAULTS = { peek: 14, maxDepth: 3 };
// Card and sheet measurements. A panel too short for COMPACT_TARGET roomy cards
// uses the compact set, whose cards can shrink to minCardH, if that fits them.
export const ROOMY = { cardH: 176, minCardH: 176, gap: 12, pad: 12 };
export const COMPACT = { cardH: 176, minCardH: 143, gap: 8, pad: 8 };
export const COMPACT_TARGET = 3;
// Top and bottom border of a sheet, 1.5px each.
const SHEET_BORDER = 3;
// Space kept clear below a sheet.
const SHEET_CLEAR = 8;
// Vertical gap between consecutive sheets in the scroll flow.
export const SHEET_GAP = 32;
// Bottom padding inside the scroll container. Without it the scroll range ends
// 8px short of the last sheet's stick point and the last page is unreachable.
export const SCROLL_PAD_BOTTOM = 24;
// Panel height to lay out with before the panel has been measured.
export const FALLBACK_PANEL_H = 560;

// The height each card gets with `n` to a page. Measured on the deepest page,
// which is the shortest, so every page holds the same number of cards.
function cardRoom(count, panelH, n, { gap, pad }) {
  const lastTop = stackStyle(Math.ceil(count / n) - 1, 0).top;
  const inner = panelH - lastTop - SHEET_CLEAR - SHEET_BORDER - 2 * pad;
  return Math.floor((inner - (n - 1) * gap) / n);
}

function mostCards(count, panelH, metrics) {
  let n = Math.max(1, count);
  while (n > 1 && cardRoom(count, panelH, n, metrics) < metrics.minCardH) n -= 1;
  return n;
}

// How many cards go on a page for `count` items in a panel `panelH` tall, and
// the card height, gap and padding to draw them with.
export function fitCards(count, panelH) {
  const roomy = mostCards(count, panelH, ROOMY);
  const compact = Math.min(COMPACT_TARGET, mostCards(count, panelH, COMPACT));
  if (compact <= roomy) {
    const { cardH, gap, pad } = ROOMY;
    return { perPage: roomy, compact: false, cardH, gap, pad };
  }
  const { gap, pad } = COMPACT;
  const cardH = Math.min(COMPACT.cardH, cardRoom(count, panelH, compact, COMPACT));
  return { perPage: compact, compact: true, cardH, gap, pad };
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
// contentHeight (the scroll height, bottom padding included), plus the card
// measurements from fitCards. `panelH` is the
// scroller's padding-box height (clientHeight).
export function stackLayout(count, panelH) {
  const fit = fitCards(count, panelH);
  const { perPage, cardH, pad } = fit;
  const pageCount = Math.ceil(count / perPage);
  const tops = [];
  for (let i = 0; i < pageCount; i++) tops.push(stackStyle(i, 0).top);
  const heights = tops.map((t) => Math.max(cardH + 2 * pad, panelH - t - SHEET_CLEAR));
  const offsets = [];
  let run = 0;
  heights.forEach((h) => {
    offsets.push(run);
    run += h + SHEET_GAP;
  });
  const stickAt = offsets.map((o, i) => o - tops[i]);
  const contentHeight = (pageCount ? run - SHEET_GAP : 0) + SCROLL_PAD_BOTTOM;
  return { ...fit, pageCount, tops, heights, offsets, stickAt, contentHeight };
}

// The page on screen at `scrollTop`: the last one whose stick point has been reached.
export function pageAt(scrollTop, stickAt) {
  let current = 0;
  stickAt.forEach((v, i) => {
    if (scrollTop >= v - 2) current = i;
  });
  return current;
}
