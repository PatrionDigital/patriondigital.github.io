import { test, expect } from 'vitest';
import { works, feedOrder } from '@/content';

test('works from @/content are in feed order with lucky-line having 5 shots', () => {
  expect(works).toHaveLength(8);
  expect(works.map((w) => w.slug)).toEqual(feedOrder);
  expect(works.find((w) => w.slug === 'lucky-line').shots).toHaveLength(5);
});
