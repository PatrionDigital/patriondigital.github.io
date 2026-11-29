import { describe, expect, test } from 'vitest';
import { cardsPerPage, clampPage, pageAt, paginate, stackLayout, stackStyle } from './paging';

describe('cardsPerPage', () => {
  test('fits 3 cards in the 800px-window panel height', () => {
    expect(cardsPerPage(640)).toBe(3);
  });

  test('never returns 0', () => {
    expect(cardsPerPage(200)).toBe(1);
    expect(cardsPerPage(0)).toBe(1);
  });

  test('fits more cards in a taller panel', () => {
    // (940 - 42 - 8 - 24 + 12) / 188 = 4.67
    expect(cardsPerPage(940)).toBe(4);
  });

  test('accepts overrides', () => {
    expect(cardsPerPage(640, { cardH: 100 })).toBe(5);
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
