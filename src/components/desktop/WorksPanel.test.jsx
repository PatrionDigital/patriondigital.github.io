import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { works } from '@/content';
import { useHashRoute } from '@/lib/route';
import WorksPanel from './WorksPanel';

// jsdom has no layout: drive the panel height through a stubbed ResizeObserver,
// and make Element.scrollTo move scrollTop (clamped to the real scroll range,
// as a browser would) and fire a scroll event.
let panelHeight = 640;
const observers = new Set();

// The panel's padding box is panelHeight tall; its content box is 24px shorter
// (the scroller's bottom padding). The panel must be measured by the former.
function entry(target, height) {
  return { target, borderBoxSize: [{ blockSize: height }], contentRect: { height: height - 24 } };
}

class StubResizeObserver {
  constructor(callback) {
    this.callback = callback;
    this.targets = [];
  }
  observe(target) {
    this.targets.push(target);
    observers.add(this);
    this.callback([entry(target, panelHeight)], this);
  }
  unobserve() {}
  disconnect() {
    observers.delete(this);
  }
}

function resizePanel(height) {
  panelHeight = height;
  act(() => {
    observers.forEach((o) =>
      o.targets.forEach((target) => o.callback([entry(target, height)], o)),
    );
  });
}

// What a browser would allow: rendered sheets + their gaps + the scroller's
// bottom padding, minus the visible panel height.
function maxScrollTop(el) {
  const px = (v) => parseFloat(v) || 0;
  const sheets = [...el.children];
  const content =
    sheets.reduce((sum, s) => sum + px(s.style.height) + px(s.style.marginBottom), 0) +
    px(el.style.paddingBottom);
  return Math.max(0, content - panelHeight);
}

const scrollTo = vi.fn(function scrollTo({ top }) {
  this.scrollTop = Math.min(Math.max(0, top), maxScrollTop(this));
  this.dispatchEvent(new Event('scroll'));
});

const slugs = works.map((w) => w.slug);

function Harness() {
  const [route, setRoute] = useHashRoute(slugs);
  return <WorksPanel route={route} setRoute={setRoute} />;
}

function card(slug) {
  return document.getElementById(`card-${slug}`);
}

const setupMatchMedia = window.matchMedia;

beforeEach(() => {
  panelHeight = 640;
  observers.clear();
  window.history.replaceState(null, '', '/');
  window.ResizeObserver = StubResizeObserver;
  scrollTo.mockClear();
  Element.prototype.scrollTo = scrollTo;
});

afterEach(() => {
  delete window.ResizeObserver;
  delete Element.prototype.scrollTo;
  window.matchMedia = setupMatchMedia;
});

test('the list has a Work heading for screen readers', () => {
  render(<Harness />);
  expect(screen.getByRole('heading', { level: 2, name: 'Work' })).toHaveClass('sr-only');
});

test('filter buttons show counts and set the hash', () => {
  render(<Harness />);
  const all = screen.getByRole('button', { name: 'All 8' });
  const games = screen.getByRole('button', { name: 'Games 3' });
  const tools = screen.getByRole('button', { name: 'Tools 5' });
  expect(all).toHaveAttribute('aria-pressed', 'true');
  expect(tools).toHaveAttribute('aria-pressed', 'false');
  expect(games.querySelector('svg')).toBeTruthy();
  expect(tools.querySelector('svg')).toBeTruthy();

  fireEvent.click(tools);
  expect(window.location.hash).toBe('#tools');
  expect(screen.getByRole('button', { name: 'Tools 5' })).toHaveAttribute('aria-pressed', 'true');
  expect(card('lucky-line')).toBeNull();
  expect(card('tumbler')).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: 'Games 3' }));
  expect(window.location.hash).toBe('#games');
  expect(card('tumbler')).toBeNull();
});

test('changing filter resets to page 1', () => {
  render(<Harness />);
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Tools 5' }));
  expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
  expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'auto' });
});

test('pager shows Page x of y and arrows disable at the ends', () => {
  render(<Harness />);
  const prev = screen.getByRole('button', { name: 'Previous page' });
  const next = screen.getByRole('button', { name: 'Next page' });
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
  expect(prev).toBeDisabled();
  expect(next).toBeEnabled();

  fireEvent.click(next);
  expect(scrollTo).toHaveBeenLastCalledWith({ top: 650, behavior: 'smooth' });
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
  expect(prev).toBeEnabled();

  fireEvent.click(next);
  expect(screen.getByText('Page 3 of 3')).toBeInTheDocument();
  expect(next).toBeDisabled();

  fireEvent.click(prev);
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
});

test('pager is hidden when there is only one page', () => {
  render(<Harness />);
  fireEvent.click(screen.getByRole('button', { name: 'Games 3' }));
  expect(screen.queryByText(/^Page \d+ of \d+$/)).toBeNull();
  expect(screen.queryByRole('button', { name: 'Next page' })).toBeNull();
});

test('pages are sticky sheets that peek 14px per depth', () => {
  render(<Harness />);
  const sheets = screen.getAllByRole('region', { name: /^Page \d of 3$/ });
  expect(sheets).toHaveLength(3);
  expect(sheets.map((s) => s.style.top)).toEqual(['0px', '14px', '28px']);
  expect(sheets.map((s) => s.style.height)).toEqual(['632px', '618px', '604px']);
  expect(sheets[0].style.position).toBe('sticky');
  expect(within(sheets[0]).getAllByRole('article')).toHaveLength(3);
  expect(within(sheets[2]).getAllByRole('article')).toHaveLength(2);
});

test('card: type tag, title, meta, two-line blurb, links, buttons', () => {
  render(<Harness />);
  const lucky = card('lucky-line');
  const ll = works.find((w) => w.slug === 'lucky-line');
  const c = within(lucky);
  expect(c.getByText('GAME')).toBeInTheDocument();
  expect(c.getByRole('heading', { level: 3, name: 'Lucky Line' })).toBeInTheDocument();
  expect(c.getByText(/^Game · Windows & Mac · .*on Steam$/)).toBeInTheDocument();
  expect(c.getByText(ll.blurb)).toHaveClass('line-clamp-2');
  expect(lucky.querySelector('img').getAttribute('src')).toBe(ll.thumb);
  expect(c.getByText('Built with')).toBeInTheDocument();
  expect(c.getByRole('link', { name: 'Clutch' })).toHaveAttribute('href', '#card-clutch');
  expect(c.getByRole('link', { name: 'Tumbler' })).toHaveAttribute('href', '#card-tumbler');
  expect(c.getByRole('link', { name: /on Steam$/ })).toHaveAttribute('href', ll.store.href);
  expect(lucky.style.borderLeft).toContain('var(--c-game)');

  const tumbler = within(card('tumbler'));
  expect(tumbler.getByText('TOOL')).toBeInTheDocument();
  expect(tumbler.getByRole('img', { name: 'Tumbler' })).toBeInTheDocument(); // NoMedia, no thumb
  expect(tumbler.getByText('Used in')).toBeInTheDocument();
  expect(tumbler.getByRole('button', { name: 'Coming soon' })).toBeDisabled();
  expect(card('tumbler').style.borderLeft).toContain('var(--c-tool)');

  fireEvent.click(c.getByRole('link', { name: 'Details →' }));
  expect(window.location.hash).toBe('#/work/lucky-line');
  // the item page slot replaces the list (Task 8 fills it)
  expect(card('lucky-line')).toBeNull();
  expect(screen.queryByRole('group', { name: 'Filter the work' })).toBeNull();
});

test('Built with link scrolls to that card', () => {
  render(<Harness />);
  // Clutch (feed index 4) sits on page 2; its "Used in" link goes back to Lucky Line on page 1.
  fireEvent.click(within(card('lucky-line')).getByRole('link', { name: 'Clutch' }));
  expect(scrollTo).toHaveBeenLastCalledWith({ top: 650, behavior: 'smooth' });
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
  expect(window.location.hash).toBe('');

  fireEvent.click(within(card('clutch')).getByRole('link', { name: 'Lucky Line' }));
  expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' });
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
});

test('a link to a card outside the filter switches to All and jumps there', () => {
  render(<Harness />);
  fireEvent.click(screen.getByRole('button', { name: 'Games 3' }));
  fireEvent.click(within(card('lucky-line')).getByRole('link', { name: 'Clutch' }));
  expect(window.location.hash).toBe('');
  expect(screen.getByRole('button', { name: 'All 8' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
});

test('resize that drops cards per page clamps the page', () => {
  render(<Harness />);
  const next = screen.getByRole('button', { name: 'Next page' });
  fireEvent.click(next);
  fireEvent.click(next);
  expect(screen.getByText('Page 3 of 3')).toBeInTheDocument();

  // 1 card per page: the card that was on screen (Mortise, the 7th) stays on screen.
  resizePanel(200);
  expect(screen.getByText('Page 7 of 8')).toBeInTheDocument();

  // back to 3 per page: page 7 of 8 must not survive as an out-of-range page.
  resizePanel(640);
  expect(screen.getByText('Page 3 of 3')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
});

test('falls back to a 560px panel when unmeasured', () => {
  delete window.ResizeObserver;
  render(<Harness />);
  // three compact cards per page: (560 - 28 - 8 - 3 - 16 - 2 × 8) / 3 = 163
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
  expect(card('lucky-line').style.height).toBe('163px');
});

test('a covered page shrinks to 0.94 from the top', async () => {
  render(<Harness />);
  const sheets = screen.getAllByRole('region', { name: /^Page \d of 3$/ });
  expect(sheets[0].style.transformOrigin).toBe('top center');
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  await waitFor(() => expect(sheets[0].style.transform).toBe('scale(0.94)'));
  expect(sheets[1].style.transform).toBe('none');
});

test('reduced motion: pager jumps without smooth scrolling and pages never shrink', async () => {
  window.matchMedia = (query) => ({
    matches: query === '(prefers-reduced-motion: reduce)',
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  });
  render(<Harness />);
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  expect(scrollTo).toHaveBeenLastCalledWith({ top: 650, behavior: 'auto' });
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
  await new Promise((r) => setTimeout(r, 50));
  const sheets = screen.getAllByRole('region', { name: /^Page \d of 3$/ });
  expect(sheets[0].style.transform).toBe('none');
});

test('Details from a filter keeps it: siblings walk the filter; back returns to it', () => {
  window.history.replaceState(null, '', '/#tools');
  render(<Harness />);
  fireEvent.click(within(card('tumbler')).getByRole('link', { name: /details/i }));
  expect(window.location.hash).toBe('#tools/work/tumbler');
  expect(screen.getByRole('heading', { level: 2, name: 'Tumbler' })).toBeInTheDocument();
  expect(screen.getByText('1 of 5')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Tools 5' })).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: 'Clutch →' }));
  expect(window.location.hash).toBe('#tools/work/clutch');
  expect(screen.getByText('2 of 5')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '← All work' }));
  expect(window.location.hash).toBe('#tools');
  expect(screen.getByRole('button', { name: 'Tools 5' })).toHaveAttribute('aria-pressed', 'true');
  expect(card('clutch')).toBeTruthy();
});

test('the Details link points at the filtered work route', () => {
  window.history.replaceState(null, '', '/#games');
  render(<Harness />);
  expect(within(card('chameleons')).getByRole('link', { name: /details/i })).toHaveAttribute(
    'href',
    '#games/work/chameleons',
  );
});

test('closing an item page returns focus to its card, on the page holding it', () => {
  window.history.replaceState(null, '', '/#tools');
  render(<Harness />);
  expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
  fireEvent.click(within(card('tumbler')).getByRole('link', { name: /details/i }));
  // walk to Cairn, the 5th tool: page 2 at 3 cards per page
  for (const name of ['Clutch →', 'Gantry →', 'Mortise →', 'Cairn →']) {
    fireEvent.click(screen.getByRole('button', { name }));
  }
  fireEvent.click(screen.getByRole('button', { name: '← All work' }));
  expect(within(card('cairn')).getByRole('link', { name: /details/i })).toHaveFocus();
  expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
});

test('focusing a card on a covered page brings that page back', () => {
  render(<Harness />);
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
  scrollTo.mockClear();
  act(() => {
    within(card('lucky-line')).getByRole('link', { name: /details/i }).focus();
  });
  expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'auto' });
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();

  // focus within the page already on screen does not scroll
  scrollTo.mockClear();
  act(() => {
    within(card('chameleons')).getByRole('link', { name: /details/i }).focus();
  });
  expect(scrollTo).not.toHaveBeenCalled();
});

test('a jump target is forgotten once used', () => {
  render(<Harness />);
  fireEvent.click(screen.getByRole('button', { name: 'Games 3' }));
  fireEvent.click(within(card('lucky-line')).getByRole('link', { name: 'Clutch' }));
  expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();

  // Back to Games, then forward to All: the old jump must not replay.
  act(() => {
    window.history.replaceState(null, '', '/#games');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  act(() => {
    window.history.replaceState(null, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  expect(screen.getByRole('button', { name: 'All 8' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
});
