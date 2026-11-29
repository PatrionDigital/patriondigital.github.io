import { render, screen, within, fireEvent, waitFor } from '@testing-library/react';
import { test, expect, beforeEach } from 'vitest';
import { ThemeProvider } from '@/theme/ThemeProvider';
import Sidebar from './Sidebar';
import DesktopLayout from './DesktopLayout';
import ExperienceCard from './ExperienceCard';
import { companies } from '@/content';

function renderSidebar() {
  return render(
    <ThemeProvider>
      <Sidebar />
    </ThemeProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

test('header row has mark, name as h1, theme toggle', () => {
  const { container } = renderSidebar();
  expect(screen.getByRole('heading', { level: 1, name: 'Patrick Davis' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument();
  const mark = container.querySelector('[data-part="header"] svg');
  expect(mark).toBeTruthy();
  expect(mark.getAttribute('width')).toBe('40');
  expect(mark.querySelector('[data-part="veins"]')).toBeTruthy();
});

test('intro has the line break after Tokyo', () => {
  const { container } = renderSidebar();
  expect(container.querySelector('[data-part="intro"]').innerHTML).toMatch(
    /Tokyo\.<br>Twelve years at Square Enix\./,
  );
  expect(screen.getByText('Open to consulting and part-time remote work.')).toBeInTheDocument();
});

test('each company card shows title, latest item and Show more count', () => {
  renderSidebar();
  const se = screen.getByRole('region', { name: 'Square Enix' });
  expect(within(se).getByText('Technical Game Designer, R&D')).toBeInTheDocument();
  expect(within(se).getByText('2014 – now')).toBeInTheDocument();
  expect(within(se).getByText('FF7: Revelation')).toBeInTheDocument();
  expect(within(se).getByText('Dev QA')).toBeInTheDocument();
  expect(within(se).getByText('2025–27')).toBeInTheDocument();
  expect(within(se).getByRole('button', { name: 'Show more (5)' })).toBeInTheDocument();

  const pd = screen.getByRole('region', { name: 'Patrion Digital' });
  expect(within(pd).getByText('Crafter of Ludic Artifices')).toBeInTheDocument();
  expect(within(pd).getByText('Lucky Line')).toBeInTheDocument();
  expect(within(pd).getByRole('button', { name: 'Show more (3)' })).toBeInTheDocument();
});

test('Show more opens a region listing every entry; Show less closes it', async () => {
  renderSidebar();
  const more = screen.getByRole('button', { name: 'Show more (5)' });
  expect(more).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(more);

  const region = screen.getByRole('region', { name: /square enix experience/i });
  expect(more).toHaveAttribute('aria-expanded', 'true');
  const se = companies.find((c) => c.key === 'se');
  const items = within(region).getAllByRole('listitem');
  expect(items).toHaveLength(7);
  se.entries.forEach((entry, i) => {
    expect(within(items[i]).getByText(entry.title)).toBeInTheDocument();
    expect(within(items[i]).getByText(entry.org)).toBeInTheDocument();
    expect(within(items[i]).getByText(entry.years)).toBeInTheDocument();
  });
  expect(within(region).getByRole('heading', { level: 2 })).toHaveTextContent(
    'Square Enix · 2014 – now',
  );

  const less = within(region).getByRole('button', { name: 'Show less' });
  await waitFor(() => expect(less).toHaveFocus());
  fireEvent.click(less);
  await waitFor(() =>
    expect(screen.queryByRole('region', { name: /square enix experience/i })).not.toBeInTheDocument(),
  );
  expect(more).toHaveAttribute('aria-expanded', 'false');
  expect(more).toHaveFocus();
});

test('credit without blurb renders no empty paragraph', () => {
  renderSidebar();
  fireEvent.click(screen.getByRole('button', { name: 'Show more (5)' }));
  const region = screen.getByRole('region', { name: /square enix experience/i });
  const ff7 = within(region).getByText('FF7: Revelation').closest('li');
  expect(ff7.querySelector('p')).toBeNull();
  const tsvr = within(region).getByText('Triangle Strategy VR').closest('li');
  expect(tsvr.querySelector('p')).toHaveTextContent(/Kept cutscenes true/);
});

test('contact rows in order, OpenUPM hidden', () => {
  renderSidebar();
  expect(screen.getAllByRole('link').map((a) => a.textContent.trim())).toEqual([
    'psd@patrion.xyz',
    'X',
    'Bluesky',
    'LinkedIn',
    'YouTube',
    'itch.io',
    'GitHub',
  ]);
  expect(screen.getByRole('link', { name: 'psd@patrion.xyz' })).toHaveAttribute(
    'href',
    'mailto:psd@patrion.xyz',
  );
  expect(screen.queryByText('OpenUPM')).not.toBeInTheDocument();
});

test('theme toggle flips data-theme', () => {
  renderSidebar();
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  fireEvent.click(screen.getByRole('button', { name: /switch to dark theme/i }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});

test('DesktopLayout renders sidebar, the given panel and the footer', () => {
  render(
    <ThemeProvider>
      <DesktopLayout panel={<div data-testid="panel">works</div>} />
    </ThemeProvider>,
  );
  const main = screen.getByRole('main');
  expect(within(main).getByTestId('panel')).toBeInTheDocument();
  expect(screen.getByRole('complementary')).toContainElement(
    screen.getByRole('heading', { level: 1, name: 'Patrick Davis' }),
  );
  const footer = screen.getByRole('contentinfo');
  expect(within(footer).getByText(/© \d{4} Patrion Digital/)).toBeInTheDocument();
  expect(within(footer).getAllByRole('link').map((a) => a.textContent.trim())).toEqual([
    'Email',
    'GitHub',
    'LinkedIn',
    'X',
    'Bluesky',
    'YouTube',
    'itch.io',
  ]);
});

test('DesktopLayout without a panel renders an empty main', () => {
  render(
    <ThemeProvider>
      <DesktopLayout />
    </ThemeProvider>,
  );
  expect(screen.getByRole('main')).toBeEmptyDOMElement();
});

test('a company with only its title role renders no latest item and no Show more', () => {
  const solo = {
    key: 'solo',
    name: 'Solo Co',
    years: '2020 – now',
    title: 'Founder',
    entries: [{ title: 'Founder', org: 'Solo Co', years: '2020–now' }],
  };
  const { container } = render(<ExperienceCard company={solo} expanded={false} onShowMore={() => {}} />);
  expect(screen.getByText('Founder')).toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(container.querySelector('[data-part="latest"]')).toBeNull();
});

test('the body scrolls when closed; an expanded card covers the visible part of it', async () => {
  const { container } = renderSidebar();
  const body = container.querySelector('[data-part="body"]');
  expect(body).toHaveClass('overflow-y-auto');
  // jsdom has no layout: pretend the body is 300px tall and scrolled 90px down.
  Object.defineProperty(body, 'clientHeight', { configurable: true, value: 300 });
  Object.defineProperty(body, 'scrollTop', { configurable: true, value: 90 });

  fireEvent.click(screen.getByRole('button', { name: 'Show more (5)' }));
  expect(body).toHaveClass('overflow-hidden');
  const region = screen.getByRole('region', { name: /square enix experience/i });
  await waitFor(() => {
    expect(region.style.top).toBe('90px');
    expect(region.style.height).toBe('300px');
  });
});
