import { render, screen, fireEvent, act } from '@testing-library/react';
import { test, expect, vi, afterEach } from 'vitest';
import Mark from './Mark';
import TypeTag from './TypeTag';
import NoMedia from './NoMedia';
import PlayButton from './PlayButton';

const game = {
  slug: 'luckyline',
  kind: 'GAME',
  title: 'LuckyLine',
  href: 'https://patriondigital.itch.io/luckyline',
  isPublic: true,
  installUrl: null,
};
const publicTool = {
  slug: 'tumbler',
  kind: 'TOOL',
  title: 'Tumbler',
  href: 'https://github.com/PatrionDigital/Tumbler',
  isPublic: true,
  installUrl: 'https://github.com/PatrionDigital/Tumbler.git#v0.1.0',
};
const privateTool = { slug: 'gantry', kind: 'TOOL', title: 'Gantry', href: null, isPublic: false, installUrl: null };

afterEach(() => {
  delete window.Itch;
  vi.useRealTimers();
});

test('TypeTag shows icon and label for each kind', () => {
  const { container, rerender } = render(<TypeTag kind="GAME" />);
  expect(screen.getByText('GAME')).toBeInTheDocument();
  expect(container.querySelector('svg')).toBeTruthy();
  rerender(<TypeTag kind="TOOL" size="md" />);
  expect(screen.getByText('TOOL')).toBeInTheDocument();
  expect(container.querySelector('svg')).toBeTruthy();
});

test('PlayButton: game links to itch', () => {
  render(<PlayButton work={game} />);
  const a = screen.getByRole('link', { name: /play free on itch.io/i });
  expect(a).toHaveAttribute('href', game.href);
});

test('PlayButton: attaches the itch buy button when api.js is loaded', () => {
  const attachBuyButton = vi.fn();
  window.Itch = { attachBuyButton };
  render(<PlayButton work={game} />);
  expect(attachBuyButton).toHaveBeenCalledWith(expect.any(HTMLElement), { user: 'patriondigital', game: 'luckyline' });
});

test('PlayButton: attaches once api.js finishes loading after the button mounts', () => {
  const script = document.createElement('script');
  script.setAttribute('src', 'https://static.itch.io/api.js');
  document.head.appendChild(script);
  try {
    render(<PlayButton work={game} />);
    const attachBuyButton = vi.fn();
    window.Itch = { attachBuyButton };
    script.dispatchEvent(new Event('load'));
    expect(attachBuyButton).toHaveBeenCalledTimes(1);
    expect(attachBuyButton).toHaveBeenCalledWith(expect.any(HTMLElement), { user: 'patriondigital', game: 'luckyline' });
  } finally {
    script.remove();
  }
});

test('PlayButton: stops waiting for api.js once unmounted', () => {
  const script = document.createElement('script');
  script.setAttribute('src', 'https://static.itch.io/api.js');
  document.head.appendChild(script);
  try {
    const { unmount } = render(<PlayButton work={game} />);
    unmount();
    const attachBuyButton = vi.fn();
    window.Itch = { attachBuyButton };
    script.dispatchEvent(new Event('load'));
    expect(attachBuyButton).not.toHaveBeenCalled();
  } finally {
    script.remove();
  }
});

test('PlayButton: a Steam game switches from wishlist to get it at launch', () => {
  const steam = { kind: 'steam', href: 'https://store.example/g' };
  const { rerender } = render(<PlayButton work={{ ...game, store: { ...steam, launchAt: '2999-01-01T00:00:00Z' } }} />);
  expect(screen.getByRole('link', { name: 'Wishlist on Steam' })).toHaveAttribute('href', steam.href);
  rerender(<PlayButton work={{ ...game, store: { ...steam, launchAt: '2000-01-01T00:00:00Z' } }} />);
  expect(screen.getByRole('link', { name: 'Get it on Steam' })).toBeInTheDocument();
});

test('PlayButton: a coming-soon game is a disabled Coming soon', () => {
  render(<PlayButton work={{ ...game, comingSoon: true }} />);
  expect(screen.getByRole('button', { name: 'Coming soon' })).toBeDisabled();
});

test('PlayButton: private tool is a disabled Coming soon', () => {
  render(<PlayButton work={privateTool} />);
  expect(screen.getByRole('button', { name: /coming soon/i })).toBeDisabled();
});

test('PlayButton: public tool copies install URL', async () => {
  const writeText = vi.fn().mockResolvedValue();
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  render(<PlayButton work={publicTool} />);
  expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', publicTool.href);
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: /copy install url/i }));
  });
  expect(writeText).toHaveBeenCalledWith('https://github.com/PatrionDigital/Tumbler.git#v0.1.0');
  expect(screen.getByText('Copied')).toBeInTheDocument();
});

test('PlayButton: works without itch api.js', () => {
  expect(window.Itch).toBeUndefined();
  expect(() => render(<PlayButton work={game} />)).not.toThrow();
  expect(screen.getByRole('link', { name: /play free/i })).toBeInTheDocument();
});

test('NoMedia is labelled with the title', () => {
  render(<NoMedia work={{ ...privateTool, title: 'Gantry' }} variant="hero" />);
  expect(screen.getByRole('img', { name: 'Gantry' })).toBeInTheDocument();
});

test('Mark drops veins at 20px', () => {
  const { container, rerender } = render(<Mark size={20} />);
  expect(container.querySelector('[data-part="veins"]')).toBeNull();
  rerender(<Mark size={48} />);
  expect(container.querySelector('[data-part="veins"]')).not.toBeNull();
  rerender(<Mark size={20} veins />);
  expect(container.querySelector('[data-part="veins"]')).not.toBeNull();
});
