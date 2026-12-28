import { expect, test } from 'vitest';
import { works } from '@/content';
import { homePictures } from './home';

test('every local picture on the home page has resized copies', () => {
  const paths = works
    .flatMap((w) => [w.thumb, w.hero?.type === 'image' ? w.hero.src : null, ...w.shots])
    .filter((p) => p?.startsWith('/'));
  expect(paths.length).toBeGreaterThan(20);
  for (const p of paths) expect(homePictures[p]?.srcset, p).toMatch(/ \d+w, /);
});
