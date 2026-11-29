import { render, screen } from '@testing-library/react';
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

const renderApp = () => render(<ThemeProvider><App /></ThemeProvider>);

beforeEach(() => {
  window.location.hash = '';
});
afterEach(() => {
  window.location.hash = '';
});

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
  window.location.hash = '#/work/tumbler';
  renderApp();
  expect(screen.getByRole('heading', { name: 'Tumbler' })).toBeInTheDocument();
});

test('unknown #/work/nope shows the list', () => {
  stubDesktop(true);
  window.location.hash = '#/work/nope';
  renderApp();
  expect(screen.getByRole('main')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { level: 1, name: 'Tumbler' })).toBeNull();
  expect(screen.getAllByText('Tumbler').length).toBeGreaterThan(0);
});
