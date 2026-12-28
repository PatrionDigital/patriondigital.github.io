import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { works } from '@/content';
import { useHashRoute } from '@/lib/route';
import MobileLayout from './MobileLayout';

// NumberFlow is a custom element with a shadow root; jsdom can't read its digits.
vi.mock('@number-flow/react', () => ({
  default: ({ value }) => <span data-testid="number-flow">{value}</span>,
}));

const slugs = works.map((w) => w.slug);

function Harness() {
  const [route, setRoute] = useHashRoute(slugs);
  return <MobileLayout route={route} setRoute={setRoute} />;
}

function renderLayout() {
  return render(
    <ThemeProvider>
      <Harness />
    </ThemeProvider>,
  );
}

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

const sections = () => screen.getByRole('navigation', { name: 'Sections' });
const tab = (name) => within(sections()).getByRole('button', { name });
const tileTitle = () => screen.getByRole('heading', { level: 3 }).textContent;
const next = () => fireEvent.click(screen.getByRole('button', { name: 'Next' }));
const prev = () => fireEvent.click(screen.getByRole('button', { name: 'Previous' }));

test('bottom bar switches sections', () => {
  renderLayout();
  expect(within(sections()).getAllByRole('button').map((b) => b.textContent)).toEqual([
    'Works',
    'Credits',
    'Contact',
  ]);
  expect(tab('Works')).toHaveAttribute('aria-current', 'page');
  expect(tab('Credits')).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('heading', { level: 2, name: 'Works' })).toBeInTheDocument();

  fireEvent.click(tab('Credits'));
  expect(tab('Credits')).toHaveAttribute('aria-current', 'page');
  expect(tab('Works')).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('heading', { level: 2, name: 'Credits' })).toBeInTheDocument();

  fireEvent.click(tab('Contact'));
  expect(tab('Contact')).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toBeInTheDocument();
});

test('selector appears above the bar only on Works and Credits', () => {
  renderLayout();
  const works = screen.getByRole('group', { name: 'Show games or tools' });
  expect(within(works).getAllByRole('button').map((b) => b.textContent)).toEqual([
    'All8',
    'Games3',
    'Tools5',
  ]);
  expect(within(works).getByRole('button', { name: /All/ })).toHaveAttribute('aria-pressed', 'true');
  // directly above the bottom bar
  expect(works.nextElementSibling).toBe(sections());

  fireEvent.click(tab('Credits'));
  const credits = screen.getByRole('group', { name: 'Show by employer' });
  expect(within(credits).getAllByRole('button').map((b) => b.textContent)).toEqual([
    'All12',
    'Square Enix7',
    'Patrion Digital5',
  ]);
  expect(credits.nextElementSibling).toBe(sections());

  fireEvent.click(tab('Contact'));
  expect(screen.queryByRole('group', { name: /show/i })).not.toBeInTheDocument();
});

test('carousel: next/prev loop and pager label updates', () => {
  renderLayout();
  expect(screen.getByLabelText('1 of 8')).toBeInTheDocument();
  expect(tileTitle()).toBe('Lucky Line');
  for (let i = 0; i < 8; i += 1) next();
  expect(screen.getByLabelText('1 of 8')).toBeInTheDocument();
  expect(tileTitle()).toBe('Lucky Line');
  prev();
  expect(screen.getByLabelText('8 of 8')).toBeInTheDocument();
  expect(tileTitle()).toBe('Cairn');
});

test('the pager status region announces the new position as text', () => {
  renderLayout();
  const status = screen.getByRole('status');
  expect(within(status).getByText('1 of 8')).toBeInTheDocument();
  next();
  expect(within(status).getByText('2 of 8')).toBeInTheDocument();
  expect(within(status).queryByText('1 of 8')).not.toBeInTheDocument();
});

test('changing selector resets to the first tile', () => {
  renderLayout();
  next();
  next();
  expect(screen.getByLabelText('3 of 8')).toBeInTheDocument();
  const group = screen.getByRole('group', { name: 'Show games or tools' });
  fireEvent.click(within(group).getByRole('button', { name: /Tools/ }));
  expect(within(group).getByRole('button', { name: /Tools/ })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByLabelText('1 of 5')).toBeInTheDocument();
  expect(tileTitle()).toBe('Tumbler');
  next();
  fireEvent.click(within(group).getByRole('button', { name: /Games/ }));
  expect(screen.getByLabelText('1 of 3')).toBeInTheDocument();
  expect(tileTitle()).toBe('Lucky Line');
});

test('ArrowRight on focused carousel advances', () => {
  renderLayout();
  const region = screen.getByRole('region', { name: 'Works' });
  region.focus();
  fireEvent.keyDown(region, { key: 'ArrowRight' });
  expect(screen.getByLabelText('2 of 8')).toBeInTheDocument();
  expect(tileTitle()).toBe('Chameleons');
});

test('Open → shows the item page; back returns to the same tile', () => {
  renderLayout();
  next();
  expect(tileTitle()).toBe('Chameleons');
  fireEvent.click(screen.getByRole('button', { name: 'Open →' }));

  const page = screen.getByRole('region', { name: 'Chameleons' });
  expect(within(page).getByRole('heading', { level: 2, name: 'Chameleons' })).toHaveFocus();
  expect(within(page).getByText('GAME')).toBeInTheDocument();
  expect(within(page).getByRole('link', { name: 'Play free on itch.io' })).toBeInTheDocument();
  expect(within(page).getByRole('link', { name: 'Get it on the App Store' })).toBeInTheDocument();
  expect(within(page).getByRole('link', { name: 'Game page and press kit' })).toHaveAttribute('href', '/chameleons/');
  expect(within(page).getByText('Release')).toBeInTheDocument();
  const strip = within(page).getByRole('group', { name: 'Chameleons screenshots' });
  expect(within(strip).getAllByRole('img')).toHaveLength(5);
  // header and bottom bar stay; the selector goes
  expect(screen.getByRole('heading', { level: 1, name: 'Patrick Davis' })).toBeInTheDocument();
  expect(sections()).toBeInTheDocument();
  expect(screen.queryByRole('group', { name: 'Show games or tools' })).not.toBeInTheDocument();

  fireEvent.click(within(page).getByRole('button', { name: '← Works' }));
  expect(screen.queryByRole('region', { name: 'Chameleons' })).not.toBeInTheDocument();
  expect(screen.getByLabelText('2 of 8')).toBeInTheDocument();
  expect(tileTitle()).toBe('Chameleons');
  expect(screen.getByRole('region', { name: 'Works' })).toHaveFocus();
  expect(screen.getByRole('group', { name: 'Show games or tools' })).toBeInTheDocument();
});

test('tapping the media opens the item page too', () => {
  renderLayout();
  fireEvent.click(screen.getByRole('button', { name: 'Open Lucky Line' }));
  expect(screen.getByRole('region', { name: 'Lucky Line' })).toBeInTheDocument();
});

test('tool item page lists features and copy when present', () => {
  renderLayout();
  for (let i = 0; i < 3; i += 1) next();
  fireEvent.click(screen.getByRole('button', { name: 'Open →' }));
  const page = screen.getByRole('region', { name: 'Tumbler' });
  expect(within(page).getByText('TOOL')).toBeInTheDocument();
  expect(within(page).getByRole('button', { name: 'Coming soon' })).toBeDisabled();
  expect(within(page).getByText('Private for now')).toBeInTheDocument();
  // Tumbler has drafted copy (features and a paragraph) but no shots in content
  expect(page.querySelector('p')).not.toBeNull();
  expect(page.querySelector('ul')).not.toBeNull();
  // and credits the author of the library it ports
  expect(within(page).getByRole('link', { name: 'Maxwell Barvian' })).toHaveAttribute('href', 'https://barvian.me');
  expect(page.textContent).not.toMatch(/undefined|\[/);
});

test('Credits tiles: newest first, employer tag, years', () => {
  renderLayout();
  fireEvent.click(tab('Credits'));
  expect(screen.getByLabelText('1 of 12')).toBeInTheDocument();
  const region = screen.getByRole('region', { name: 'Credits' });
  expect(within(region).getByRole('heading', { level: 3 })).toHaveTextContent(
    'Technical Game Designer, R&D',
  );
  expect(within(region).getByText('now')).toBeInTheDocument();
  expect(within(region).getByText('Square Enix', { selector: '[data-part="employer"]' })).toBeInTheDocument();
  expect(
    within(region).getByText(
      'Cloud-native projects, interactive streaming, game-design tooling, narrative systems.',
    ),
  ).toBeInTheDocument();
  next();
  expect(tileTitle()).toBe('FF7: Revelation');
  expect(screen.getByText('2025–27')).toBeInTheDocument();

  const group = screen.getByRole('group', { name: 'Show by employer' });
  fireEvent.click(within(group).getByRole('button', { name: /Patrion Digital/ }));
  expect(screen.getByLabelText('1 of 5')).toBeInTheDocument();
  expect(tileTitle()).toBe('Crafter of Ludic Artifices');
  expect(screen.getByText('Patrion Digital', { selector: '[data-part="employer"]' })).toBeInTheDocument();
});

test('Credits Open → entry page; blurbless credit shows title, org, years only', () => {
  renderLayout();
  fireEvent.click(tab('Credits'));
  next();
  fireEvent.click(screen.getByRole('button', { name: 'Open →' }));
  const page = screen.getByRole('region', { name: 'FF7: Revelation' });
  expect(within(page).getByRole('heading', { level: 2, name: 'FF7: Revelation' })).toBeInTheDocument();
  expect(within(page).getByText('Dev QA')).toBeInTheDocument();
  expect(within(page).getByText('2025–27')).toBeInTheDocument();
  expect(within(page).getByText('Square Enix')).toBeInTheDocument();
  expect(page.querySelector('p')).toBeNull();
  expect(page.textContent).not.toMatch(/\[/);

  fireEvent.click(within(page).getByRole('button', { name: '← Credits' }));
  expect(screen.getByLabelText('2 of 12')).toBeInTheDocument();
});

test('Credits entry page shows the blurb when there is one', () => {
  renderLayout();
  fireEvent.click(tab('Credits'));
  fireEvent.click(screen.getByRole('button', { name: 'Open →' }));
  const page = screen.getByRole('region', { name: 'Technical Game Designer, R&D' });
  expect(page.querySelector('p')).toHaveTextContent(
    'Cloud-native projects, interactive streaming, game-design tooling, narrative systems.',
  );
});

test('switching section closes an open item page', () => {
  renderLayout();
  fireEvent.click(screen.getByRole('button', { name: 'Open →' }));
  expect(screen.getByRole('region', { name: 'Lucky Line' })).toBeInTheDocument();
  fireEvent.click(tab('Credits'));
  expect(screen.queryByRole('region', { name: 'Lucky Line' })).not.toBeInTheDocument();
  fireEvent.click(tab('Works'));
  expect(screen.getByLabelText('1 of 8')).toBeInTheDocument();
});

test('Contact lists handles explicitly', () => {
  renderLayout();
  fireEvent.click(tab('Contact'));
  const email = screen.getByRole('link', { name: /Email/ });
  expect(email).toHaveAttribute('href', 'mailto:psd@patrion.xyz');
  expect(email).toHaveTextContent('psd@patrion.xyz');

  const x = screen.getByRole('link', { name: /X\.com/ });
  expect(x).toHaveTextContent('@PatrionDigital');
  expect(x).toHaveAttribute('href', 'https://x.com/patriondigital');
  expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveTextContent(
    'linkedin.com/in/patricksiondavis',
  );
  expect(screen.getByRole('link', { name: /Bluesky/ })).toHaveTextContent('@patrion.bsky.social');
  expect(screen.getByRole('link', { name: /YouTube/ })).toHaveTextContent('@Patriondigital');
  expect(screen.getByRole('link', { name: /itch\.io/ })).toHaveTextContent('patriondigital.itch.io');
  expect(screen.getByRole('link', { name: /GitHub/ })).toHaveTextContent('github.com/PatrionDigital');
  expect(screen.queryByText('OpenUPM')).not.toBeInTheDocument();

  expect(
    screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent),
  ).toEqual(['Social', 'Games & video', 'Code']);
  // the email row comes first
  const links = screen.getAllByRole('link');
  expect(links[0]).toBe(email);
});

test('header intro keeps the Tokyo line break', () => {
  const { container } = renderLayout();
  expect(screen.getByRole('heading', { level: 1, name: 'Patrick Davis' })).toBeInTheDocument();
  expect(container.querySelector('[data-part="intro"]').innerHTML).toMatch(
    /Tokyo\.<br>Twelve years at Square Enix\./,
  );
  expect(screen.getByText('Open to consulting and part-time remote work.')).toBeInTheDocument();
  expect(container.querySelector('header svg')).toBeTruthy();
});

test('theme toggle in the header switches theme', () => {
  renderLayout();
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
});
