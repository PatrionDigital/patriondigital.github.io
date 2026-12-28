import { describe, expect, test } from 'vitest';
import {
  SCROLL_PAD_BOTTOM,
  SHEET_GAP,
  clampPage,
  fitCards,
  pageAt,
  paginate,
  stackLayout,
  stackStyle,
} from './paging';

describe('fitCards', () => {
  test('fits 3 full-size cards in the 800px-window panel height', () => {
    expect(fitCards(8, 640)).toEqual({ perPage: 3, compact: false, cardH: 176, gap: 12, pad: 12 });
  });

  test('shrinks the cards to fit a third in a shorter panel', () => {
    // (562 - 28 - 8 - 3 - 16 - 2 * 8) / 3 = 163.7
    expect(fitCards(8, 562)).toEqual({ perPage: 3, compact: true, cardH: 163, gap: 8, pad: 8 });
    expect(fitCards(8, 502)).toMatchObject({ perPage: 3, compact: true, cardH: 143 });
  });

  test('shows 2 full-size cards when a third would be too small', () => {
    expect(fitCards(8, 490)).toMatchObject({ perPage: 2, compact: false, cardH: 176 });
  });

  test('never returns 0', () => {
    expect(fitCards(8, 200).perPage).toBe(1);
    expect(fitCards(8, 0).perPage).toBe(1);
    expect(fitCards(0, 640).perPage).toBe(1);
  });

  test('fits more cards in a taller panel, at full size', () => {
    expect(fitCards(8, 940)).toMatchObject({ perPage: 4, compact: false });
  });

  test('the cards fit inside every sheet', () => {
    for (let panelH = 340; panelH <= 1400; panelH += 7) {
      for (let count = 1; count <= 12; count++) {
        const l = stackLayout(count, panelH);
        const used = l.perPage * l.cardH + (l.perPage - 1) * l.gap + 2 * l.pad + 3;
        expect(used, `panelH ${panelH}, ${count} items`).toBeLessThanOrEqual(Math.min(...l.heights));
      }
    }
  });
});

describe('paginate', () => {
  test('chunks items into pages', () => {
    expect(paginate([1, 2, 3, 4, 5, 6, 7], 3)).toEqual([[1, 2, 3], [4, 5, 6], [7]]);
  });

  test('no items, no pages', () => {
    expect(paginate([], 3)).toEqual([]);
  });
});

describe('clampPage', () => {
  test('keeps the page in range', () => {
    expect(clampPage(2, 1)).toBe(0);
    expect(clampPage(-1, 3)).toBe(0);
    expect(clampPage(5, 3)).toBe(2);
    expect(clampPage(1, 3)).toBe(1);
    expect(clampPage(0, 0)).toBe(0);
  });
});

describe('stackStyle', () => {
  test('peeks 14px per depth up to 3 and shrinks with progress', () => {
    expect(stackStyle(5, 1)).toEqual({ top: 42, scale: 0.94, zIndex: 6 });
    expect(stackStyle(0, 0)).toEqual({ top: 0, scale: 1, zIndex: 1 });
    expect(stackStyle(1, 0.5)).toEqual({ top: 14, scale: 0.97, zIndex: 2 });
  });
});

describe('stackLayout', () => {
  test('ports the wireframe tops / heights / offsets / stickAt maths', () => {
    const l = stackLayout(7, 640);
    expect(l.perPage).toBe(3);
    expect(l.pageCount).toBe(3);
    expect(l.tops).toEqual([0, 14, 28]);
    expect(l.heights).toEqual([632, 618, 604]);
    expect(l.offsets).toEqual([0, 664, 1314]);
    expect(l.stickAt).toEqual([0, 650, 1286]);
    expect(l.contentHeight).toBe(632 + 32 + 618 + 32 + 604 + 24);
  });

  test('a sheet is never shorter than one card plus padding', () => {
    expect(stackLayout(2, 200).heights).toEqual([200, 200]);
  });

  test('no items, no pages', () => {
    expect(stackLayout(0, 640).pageCount).toBe(0);
  });
});

describe('pageAt', () => {
  const stickAt = [0, 650, 1286];
  test('is the last page whose stick point has been reached (2px slack)', () => {
    expect(pageAt(0, stickAt)).toBe(0);
    expect(pageAt(647, stickAt)).toBe(0);
    expect(pageAt(648, stickAt)).toBe(1);
    expect(pageAt(1300, stickAt)).toBe(2);
  });
});

describe('every page is reachable', () => {
  test('the scroll range reaches the last stick point at any panel height', () => {
    for (let panelH = 300; panelH <= 1400; panelH += 7) {
      for (let count = 1; count <= 12; count++) {
        const l = stackLayout(count, panelH);
        const maxScroll = l.contentHeight - panelH;
        expect(l.contentHeight).toBe(
          l.heights.reduce((a, b) => a + b, 0) + SHEET_GAP * (l.pageCount - 1) + SCROLL_PAD_BOTTOM,
        );
        expect(maxScroll, `panelH ${panelH}, ${count} items`).toBeGreaterThanOrEqual(
          l.stickAt[l.pageCount - 1],
        );
        expect(pageAt(Math.max(0, maxScroll), l.stickAt)).toBe(l.pageCount - 1);
      }
    }
  });
});
