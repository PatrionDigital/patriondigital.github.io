import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { LANGS } from '@/content/pages';
import { chameleons } from '@/content/marketing/chameleons';
import { luckyline } from '@/content/marketing/luckyline';
import { riversidepotion } from '@/content/marketing/riversidepotion';
import { chameleonsPictures } from '@/pictures/chameleons';
import { luckylinePictures } from '@/pictures/luckyline';
import { riversidepotionPictures } from '@/pictures/riversidepotion';
import { marketingUi } from '@/content/marketing/ui';
import GamePage from './GamePage';
import LuckyLineHero from './LuckyLineHero';
import ChameleonsHero from './ChameleonsHero';
import RiversidePotionHero from './RiversidePotionHero';

const root = process.cwd();
const pages = [
  [luckyline, LuckyLineHero, luckylinePictures],
  [chameleons, ChameleonsHero, chameleonsPictures],
  [riversidepotion, RiversidePotionHero, riversidepotionPictures],
];

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/?lang=en');
});
afterEach(() => vi.useRealTimers());

function localFiles(value, out = []) {
  if (typeof value === 'string') {
    if (/^\/(luckyline|chameleons|riversidepotion)\/.+/.test(value)) out.push(value);
  } else if (value && typeof value === 'object') Object.values(value).forEach((v) => localFiles(v, out));
  return out;
}

describe.each(pages)('$slug', (game, Hero, pictures) => {
  test('every picture has resized copies, and every video and download exists in public/', () => {
    const files = localFiles(game);
    expect(files.length).toBeGreaterThan(8);
    for (const { code } of LANGS) {
      for (const f of files.map((v) => v.replace('{lang}', code))) {
        expect(pictures[f] !== undefined || existsSync(resolve(root, 'public' + f)), f).toBe(true);
      }
    }
  });

  test('every language has the same blocks, items and facts as English', () => {
    const shape = (code) => [
      game.copy[code].blocks.map((b) => b.items?.length ?? 0),
      game.facts[code].length,
      Object.keys(marketingUi[code]).sort(),
    ];
    for (const { code } of LANGS) expect(shape(code), code).toEqual(shape('en'));
  });

  test('renders in every language with its main button', () => {
    for (const { code } of LANGS) {
      window.history.replaceState(null, '', `/?lang=${code}`);
      const { unmount } = render(<GamePage game={game} hero={Hero} />);
      expect(screen.getByRole('heading', { level: 1, name: game.title })).toBeInTheDocument();
      expect(document.querySelector('main').textContent).not.toMatch(/undefined|1970|\{\w+\}/);
      expect(document.querySelector(`main a[href="${game.store.href ?? '#trailer'}"]`)).not.toBeNull();
      unmount();
    }
  });

  test('the page’s share image exists', () => {
    const html = readFileSync(resolve(root, game.slug, 'index.html'), 'utf8');
    const [, image] = html.match(/og:image" content="https:\/\/patrion\.xyz([^"]+)"/);
    expect(existsSync(resolve(root, 'public' + image))).toBe(true);
  });
});

test('Lucky Line goes from wishlist to out now when it launches', () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2027-01-05T12:00:00Z'));
  const { unmount } = render(<GamePage game={luckyline} hero={LuckyLineHero} />);
  expect(screen.getAllByText('Coming to Steam January 6, 2027')).toHaveLength(2);
  expect(screen.getAllByRole('link', { name: 'Wishlist on Steam' })).toHaveLength(2);
  unmount();
  vi.setSystemTime(new Date('2027-01-07T00:00:00Z'));
  render(<GamePage game={luckyline} hero={LuckyLineHero} />);
  expect(screen.getAllByText('Out now on Steam')).toHaveLength(2);
  expect(screen.queryByText(/Wishlist/)).toBeNull();
});

test('Riverside Potion is coming soon until it has a store link', () => {
  const { unmount } = render(<GamePage game={riversidepotion} hero={RiversidePotionHero} />);
  expect(screen.getAllByText('Coming soon to the App Store for iPhone')).toHaveLength(2);
  expect(screen.queryByRole('link', { name: /Download on the App Store|browser/ })).toBeNull();
  expect(screen.getByRole('link', { name: /Tumbler/ })).toHaveAttribute('href', '/#/work/tumbler');
  expect(document.querySelector('.mk-shots img').getAttribute('src')).toContain('/en-');
  unmount();
  const out = { ...riversidepotion, store: { kind: 'appstore', href: 'https://apps.example/rp' } };
  render(<GamePage game={out} hero={RiversidePotionHero} />);
  expect(screen.getAllByText('Out now for iPhone')).toHaveLength(2);
  expect(screen.getAllByRole('link', { name: 'Download on the App Store' })).toHaveLength(2);
});

test('the language menu changes the page', () => {
  render(<GamePage game={chameleons} hero={ChameleonsHero} />);
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'fr' } });
  expect(screen.getByRole('heading', { name: 'Dossier de presse' })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('fr');
});
