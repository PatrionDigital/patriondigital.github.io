import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { buildWorks } from '@/lib/works';
import ItemPage from './ItemPage';

const content = {
  games: [
    {
      slug: 'alpha',
      title: 'Alpha',
      engine: 'Unity 6',
      year: 2026,
      builtWith: ['beta'],
      long: ['A long paragraph.'],
      media: { hero: 'hero.png', shots: ['1', '2', '3', '4'] },
    },
  ],
  tools: [
    { slug: 'beta', title: 'Beta', oneLiner: 'B', version: 'v1.0.0', repo: 'https://github.com/x/Beta', public: true, usedIn: ['alpha'], features: ['Rumble', 'Prompts'], long: ['Tool copy.'], credit: [{ text: 'A port of ' }, { text: 'Original', href: 'https://example.com/original' }, { text: ' by Ann Author.' }] },
    { slug: 'gamma', title: 'Gamma', oneLiner: 'G', version: 'v2.0.0', repo: 'https://github.com/x/Gamma', public: false },
    { slug: 'delta', title: 'Delta', oneLiner: 'D', repo: 'https://github.com/x/Delta', public: false },
  ],
  feedOrder: ['alpha', 'beta', 'gamma', 'delta'],
};
const works = buildWorks(content, {});
const bySlug = (slug) => works.find((w) => w.slug === slug);

function setup(slug, props = {}) {
  const onBack = vi.fn();
  const onOpen = vi.fn();
  const siblings = props.siblings ?? works;
  const utils = render(
    <ItemPage work={bySlug(slug)} siblings={siblings} onBack={onBack} onOpen={onOpen} />,
  );
  return { onBack, onOpen, ...utils };
}

test('shows back, position, hero, tag, title, meta, main buttons', () => {
  const { onBack } = setup('alpha');
  fireEvent.click(screen.getByRole('button', { name: '← All work' }));
  expect(onBack).toHaveBeenCalled();
  expect(screen.getByText('1 of 4')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: 'Alpha' })).toBeInTheDocument();
  expect(screen.getByText('GAME')).toBeInTheDocument();
  expect(screen.getByText(bySlug('alpha').meta)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /play free on itch\.io/i })).toBeInTheDocument();
});

test('game: hero image, screenshots strip has 4 images', () => {
  setup('alpha');
  const work = bySlug('alpha');
  const hero = document.querySelector(`[data-part="hero"] img`);
  expect(hero).toHaveAttribute('src', work.hero.src);
  // the whole image shows (itch covers carry the game's own title), letterboxed on fill
  expect(hero).toHaveClass('object-contain');
  expect(hero).not.toHaveClass('object-cover');
  const shots = screen.getByRole('heading', { name: 'Screenshots' }).parentElement;
  expect(within(shots).getAllByRole('img')).toHaveLength(4);
});

test('tool: What it does list, facts include Version and Git URL', () => {
  const tool = bySlug('beta');
  render(<ItemPage work={tool} siblings={works} onBack={() => {}} onOpen={() => {}} />);
  expect(screen.getByRole('heading', { name: /what it does/i })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(
    expect.arrayContaining(['Rumble', 'Prompts']),
  );
  expect(screen.getByText('Version')).toBeInTheDocument();
  expect(screen.getByText('v1.0.0')).toBeInTheDocument();
  expect(screen.getByText('Git URL')).toBeInTheDocument();
  expect(screen.getByText('https://github.com/x/Beta.git')).toBeInTheDocument();
  expect(screen.getByText('Status')).toBeInTheDocument();
  expect(screen.getByText('Public')).toBeInTheDocument();
});

test('empty long copy and empty features render no section', () => {
  const tool = { ...bySlug('beta'), long: [], features: [], shots: [] };
  const { container } = render(
    <ItemPage work={tool} siblings={works} onBack={() => {}} onOpen={() => {}} />,
  );
  expect(screen.queryByRole('heading', { name: /what it does/i })).toBeNull();
  expect(screen.queryByRole('heading', { name: /screenshots/i })).toBeNull();
  expect([...container.querySelectorAll('p')].filter((p) => !p.textContent.trim())).toHaveLength(0);
  expect(container.textContent).not.toMatch(/undefined/);
});

test('tool without media shows NoMedia hero labelled with title', () => {
  setup('beta');
  expect(screen.getByRole('img', { name: 'Beta' })).toBeInTheDocument();
});

test('Built with chip opens that item; prev/next walk the filtered list', () => {
  const { onOpen } = setup('alpha');
  fireEvent.click(screen.getByRole('button', { name: 'Beta' }));
  expect(onOpen).toHaveBeenLastCalledWith('beta');
});

test('prev/next buttons carry neighbour titles and are absent at the ends', () => {
  const { onOpen, unmount } = setup('alpha');
  const nav = () => within(screen.getByRole('navigation', { name: 'Other work' }));
  expect(nav().queryByRole('button', { name: /^←/ })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Beta →' }));
  expect(onOpen).toHaveBeenLastCalledWith('beta');
  unmount();

  const tools = works.filter((w) => w.kind === 'TOOL');
  const last = tools[tools.length - 1];
  const onOpen2 = vi.fn();
  render(<ItemPage work={last} siblings={tools} onBack={() => {}} onOpen={onOpen2} />);
  expect(screen.getByText(`${tools.length} of ${tools.length}`)).toBeInTheDocument();
  expect(within(screen.getByRole('navigation', { name: 'Other work' })).queryByRole('button', { name: /→$/ })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: `← ${tools[tools.length - 2].title}` }));
  expect(onOpen2).toHaveBeenLastCalledWith(tools[tools.length - 2].slug);
});

test('focus moves to the item heading on open and when the slug changes', () => {
  const { rerender } = setup('alpha');
  expect(screen.getByRole('heading', { level: 2, name: 'Alpha' })).toHaveFocus();
  rerender(<ItemPage work={bySlug('beta')} siblings={works} onBack={() => {}} onOpen={() => {}} />);
  expect(screen.getByRole('heading', { level: 2, name: 'Beta' })).toHaveFocus();
});

test('tool: credits the original work, with a link, only when there is one', () => {
  const { unmount } = setup('beta');
  expect(screen.getByText(/by Ann Author/)).toHaveTextContent('A port of Original by Ann Author.');
  expect(screen.getByRole('link', { name: 'Original' })).toHaveAttribute('href', 'https://example.com/original');
  unmount();
  setup('gamma');
  expect(document.querySelector('[data-part="source-credit"]')).toBeNull();
});
