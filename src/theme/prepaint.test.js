import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

// The inline script in index.html that sets the theme before first paint.
const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
const prepaint = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
const run = () => new Function(prepaint)();

function mockSystem(dark) {
  vi.stubGlobal('matchMedia', (query) => ({
    matches: dark && query === '(prefers-color-scheme: dark)',
    media: query,
  }));
}

const root = document.documentElement;
const storage = Object.getOwnPropertyDescriptor(window, 'localStorage');

beforeEach(() => {
  root.removeAttribute('data-theme');
  root.removeAttribute('style');
  localStorage.clear();
});

afterEach(() => {
  Object.defineProperty(window, 'localStorage', storage);
});

test('there is a pre-paint script', () => {
  expect(prepaint).toMatch(/data-theme/);
});

test('a stored choice wins and sets color-scheme', () => {
  mockSystem(true);
  localStorage.setItem('patrion-theme', 'light');
  run();
  expect(root).toHaveAttribute('data-theme', 'light');
  expect(root.style.getPropertyValue('color-scheme')).toBe('light');
});

test('falls back to the system theme when localStorage throws', () => {
  mockSystem(true);
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    get() {
      throw new Error('SecurityError');
    },
  });
  run();
  expect(root).toHaveAttribute('data-theme', 'dark');
  expect(root.style.getPropertyValue('color-scheme')).toBe('dark');
  expect(root.style.getPropertyValue('--c-ground')).toBe('#070b1f');
});
