import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import { PicturesContext } from '@/hooks/usePictureUrl';
import Picture from './Picture';

const pictures = { '/a.webp': { src: '/a-1600.webp', w: 1600, h: 900, srcset: '/a-320.webp 320w, /a-1600.webp 1600w' } };
const img = (props) =>
  render(
    <PicturesContext value={pictures}>
      <Picture alt="" {...props} />
    </PicturesContext>,
  ).container.querySelector('img');

test('a cropped picture asks for the width it is drawn at, not its box', () => {
  const el = img({ src: '/a.webp', box: [200, 145] });
  expect(el).toHaveAttribute('srcset', pictures['/a.webp'].srcset);
  expect(el.getAttribute('sizes')).toMatch(/, 258px$/);
});

test('a contained picture stays inside its box', () => {
  expect(img({ src: '/a.webp', box: [360, 280], contain: true }).getAttribute('sizes')).toMatch(/, 360px$/);
});

test('a path with no resized copies is used as it is', () => {
  const el = img({ src: 'https://img.itch.zone/c.png', box: [200, 145] });
  expect(el).toHaveAttribute('src', 'https://img.itch.zone/c.png');
  expect(el).not.toHaveAttribute('srcset');
});
