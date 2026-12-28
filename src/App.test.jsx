import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { ThemeProvider } from '@/theme/ThemeProvider';
import App from './App';

function stubDesktop(isDesktop) {
  vi.stubGlobal('matchMedia', (query) => ({
    matches: query.includes('min-width: 1024px') ? isDesktop : false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }));
}

// NumberFlow is a custom element with a shadow root; jsdom can't read its digits.
vi.mock('@number-flow/react', () => ({
  default: ({ value }) => <span data-testid="number-flow">{value}</span>,
}));

const renderApp = () => render(<ThemeProvider><App /></ThemeProvider>);

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});
afterEach(() => {
  window.history.replaceState(null, '', '/');
});

function goTo(hash) {
  act(() => {
    window.history.replaceState(null, '', hash || '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
}

test('desktop at >=1024px, phone below', () => {
  stubDesktop(true);
  const { unmount } = renderApp();
  expect(screen.getByRole('main')).toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Sections' })).toBeNull();
  unmount();
  stubDesktop(false);
  renderApp();
  expect(screen.getByRole('navigation', { name: 'Sections' })).toBeInTheDocument();
});

test('deep link #/work/tumbler opens the item page on desktop', () => {
  stubDesktop(true);
  window.history.replaceState(null, '', '/#/work/tumbler');
  renderApp();
  expect(screen.getByRole('heading', { name: 'Tumbler' })).toBeInTheDocument();
});

test('unknown #/work/nope shows the list', () => {
  stubDesktop(true);
  window.history.replaceState(null, '', '/#/work/nope');
  renderApp();
  expect(screen.getByRole('main')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: '← All work' })).toBeNull();
  expect(screen.getAllByText('Tumbler').length).toBeGreaterThan(0);
});

test('phone: deep link #/work/gantry opens that item page; back lands on its tile', () => {
  stubDesktop(false);
  window.history.replaceState(null, '', '/#/work/gantry');
  renderApp();
  const page = screen.getByRole('region', { name: 'Gantry' });
  expect(within(page).getByRole('heading', { level: 2, name: 'Gantry' })).toBeInTheDocument();

  fireEvent.click(within(page).getByRole('button', { name: '← Works' }));
  expect(window.location.hash).toBe('');
  expect(screen.queryByRole('region', { name: 'Gantry' })).toBeNull();
  expect(screen.getByLabelText('6 of 8')).toBeInTheDocument();
});

test('phone: #tools sets the works filter', () => {
  stubDesktop(false);
  window.history.replaceState(null, '', '/#tools');
  renderApp();
  const group = screen.getByRole('group', { name: 'Show games or tools' });
  expect(within(group).getByRole('button', { name: /Tools/ })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByLabelText('1 of 5')).toBeInTheDocument();

  fireEvent.click(within(group).getByRole('button', { name: /Games/ }));
  expect(window.location.hash).toBe('#games');
});

test('phone: #tools/work/clutch opens Clutch; back lands on its tile within Tools', () => {
  stubDesktop(false);
  window.history.replaceState(null, '', '/#tools/work/clutch');
  renderApp();
  fireEvent.click(within(screen.getByRole('region', { name: 'Clutch' })).getByRole('button', { name: '← Works' }));
  expect(window.location.hash).toBe('#tools');
  expect(screen.getByLabelText('2 of 5')).toBeInTheDocument();
});

test('phone: Open → pushes the work route and Back closes the item page', () => {
  stubDesktop(false);
  renderApp();
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  fireEvent.click(screen.getByRole('button', { name: 'Open →' }));
  expect(window.location.hash).toBe('#/work/chameleons');
  expect(screen.getByRole('region', { name: 'Chameleons' })).toBeInTheDocument();

  goTo('');
  expect(screen.queryByRole('region', { name: 'Chameleons' })).toBeNull();
  expect(screen.getByLabelText('2 of 8')).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Works' })).toHaveFocus();

  // Forward reopens it, even from another section.
  fireEvent.click(within(screen.getByRole('navigation', { name: 'Sections' })).getByRole('button', { name: 'Credits' }));
  goTo('#/work/chameleons');
  expect(screen.getByRole('region', { name: 'Chameleons' })).toBeInTheDocument();
});
