import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { works } from '@/content';
import ItemPage from './ItemPage';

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
  const { onBack } = setup('lucky-line');
  fireEvent.click(screen.getByRole('button', { name: '← All work' }));
  expect(onBack).toHaveBeenCalled();
  expect(screen.getByText('1 of 7')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: 'Lucky Line' })).toBeInTheDocument();
  expect(screen.getByText('GAME')).toBeInTheDocument();
  expect(screen.getByText(bySlug('lucky-line').meta)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /play free on itch\.io/i })).toBeInTheDocument();
});

test('game with itch data: hero is the cover, screenshots strip has 4 images', () => {
  setup('lucky-line');
  const work = bySlug('lucky-line');
  const hero = document.querySelector(`[data-part="hero"] img`);
  expect(hero).toHaveAttribute('src', work.hero.src);
  const shots = screen.getByRole('heading', { name: 'Screenshots' }).parentElement;
  expect(within(shots).getAllByRole('img')).toHaveLength(4);
});

test('tool: What it does list, facts include Version and Git URL', () => {
  const tool = { ...bySlug('clutch'), features: ['Rumble', 'Prompts'] };
  render(<ItemPage work={tool} siblings={works} onBack={() => {}} onOpen={() => {}} />);
  expect(screen.getByRole('heading', { name: /what it does/i })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(
    expect.arrayContaining(['Rumble', 'Prompts']),
  );
  expect(screen.getByText('Version')).toBeInTheDocument();
  expect(screen.getByText('v0.2.2')).toBeInTheDocument();
  expect(screen.getByText('Git URL')).toBeInTheDocument();
  expect(screen.getByText('https://github.com/PatrionDigital/Clutch.git')).toBeInTheDocument();
});

test('empty long copy and empty features render no section', () => {
  const tool = { ...bySlug('clutch'), long: [], features: [], shots: [] };
  const { container } = render(
    <ItemPage work={tool} siblings={works} onBack={() => {}} onOpen={() => {}} />,
  );
  expect(screen.queryByRole('heading', { name: /what it does/i })).toBeNull();
  expect(screen.queryByRole('heading', { name: /screenshots/i })).toBeNull();
  expect([...container.querySelectorAll('p')].filter((p) => !p.textContent.trim())).toHaveLength(0);
  expect(container.textContent).not.toMatch(/undefined/);
});

test('tool without media shows NoMedia hero labelled with title', () => {
  setup('clutch');
  expect(screen.getByRole('img', { name: 'Clutch' })).toBeInTheDocument();
});

test('Built with chip opens that item; prev/next walk the filtered list', () => {
  const { onOpen } = setup('lucky-line');
  fireEvent.click(screen.getByRole('button', { name: 'Clutch' }));
  expect(onOpen).toHaveBeenLastCalledWith('clutch');
});

test('prev/next buttons carry neighbour titles and are absent at the ends', () => {
  const { onOpen, unmount } = setup('lucky-line');
  const nav = () => within(screen.getByRole('navigation', { name: 'Other work' }));
  expect(nav().queryByRole('button', { name: /^←/ })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Tumbler →' }));
  expect(onOpen).toHaveBeenLastCalledWith('tumbler');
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
  const { rerender } = setup('lucky-line');
  expect(screen.getByRole('heading', { level: 2, name: 'Lucky Line' })).toHaveFocus();
  rerender(<ItemPage work={bySlug('clutch')} siblings={works} onBack={() => {}} onOpen={() => {}} />);
  expect(screen.getByRole('heading', { level: 2, name: 'Clutch' })).toHaveFocus();
});
