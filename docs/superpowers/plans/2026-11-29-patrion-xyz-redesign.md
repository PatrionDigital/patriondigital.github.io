# patrion.xyz Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current one-page portfolio with the approved patrion.xyz design. On desktop that's a one-window CV sidebar plus a paged Works panel with item pages. On phones it's a single screen with carousels and a bottom bar. Both have light and dark themes and are deployed to GitHub Pages at patrion.xyz.

**Architecture:**
- **One React SPA.** `App` picks `DesktopLayout` (≥ 1024 px) or `MobileLayout` (< 1024 px). Both read the same content model (`src/content/site.js` merged with committed itch.io data) through pure functions in `src/lib/`, which are unit-tested.
- **Theme:** CSS custom properties set by a `ThemeProvider`, plus an inline pre-paint script so the page doesn't flash.
- **Routing:** hash-based (`#games`, `#tools`, `#/work/<slug>`).

**Tech Stack:** React 19, Vite (rolldown-vite 7), Tailwind CSS 4, framer-motion 12 (already installed), `@number-flow/react`, `react-swipeable`, `simple-icons`, `lucide-react`, `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono`. Tests use Vitest, Testing Library and jsdom. Deploy is `gh-pages`.

**Spec:** `docs/superpowers/specs/2026-11-29-patrion-xyz-redesign-design.md`. Wireframe sources are in `docs/design/wireframes/` (`Main.dc.html` desktop, `Phone.dc.html` phone, `Theme.dc.html`, `Mark.dc.html`) and the mark is `docs/design/mark-wire-mesh.svg`. The wireframes are the visual and behaviour reference; match their spacing and sizes where this plan doesn't give a number.

## Global Constraints

- **Breakpoint:** desktop ≥ 1024 px, phone < 1024 px (`(min-width: 1024px)`).
- **Desktop height:** the page is exactly the window height (`100vh`) and never scrolls as a whole. The sidebar and footer are fixed; only the work panel (and an expanded experience card) scroll.
- **Desktop sizes:** max width 1280 px, centred; sidebar 360 px.
- **Phone:** a single screen with page navigation at the bottom. The page never scrolls as a whole; only the Contact list and item pages scroll inside the content area.
- **Theme tokens:** use exactly the hex values in the spec's Theme tables (light and dark, plus the sidebar set).
  - Game = `game` token + gamepad icon. Tool = `tool` token + wrench icon. The icon always appears with the colour.
  - Text on 2985 (#59CBE8) is always #0B1233.
- **Type:** IBM Plex Sans for text; IBM Plex Mono for labels, years, versions, counts and type tags.
- **Shape:** corners 2–4 px, rules 1–1.5 px.
- **Copy:**
  - No widows. Short display lines get explicit breaks at every breakpoint. The intro is exactly "Technical game designer in Tokyo." `<br>` "Twelve years at Square Enix."
  - Availability is exactly "Open to consulting and part-time remote work."
  - Never ship bracketed placeholder text. Empty copy fields hide their section.
  - Nothing copied from LinkedIn. The 2017–21 role says "unannounced project" and nothing more.
- **Motion:**
  - Experience card expand: `top` and `height`, 480 ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Covered desktop page: scales to 0.94 (origin top), peeking 14 px per depth, up to 3.
  - Item page entry: 28 px from the right, plus fade.
  - Phone tile change: 80 px slide, spring (stiffness 300, damping 28, mass 0.8), plus fade.
  - `prefers-reduced-motion: reduce` turns all of these into instant changes or plain fades.
- **Routes:** hash only: `#games`, `#tools`, `#/work/<slug>`.
- **Not on the site:** SecondOrder.fun, Farcaster apps, CARL, HASHIMOTO, MobyGames, a contact form, skill bars, the drifting background dragonflies.
- **Deploy:** `public/CNAME` contains exactly `patrion.xyz`. `npm run deploy` publishes `dist` to `gh-pages`.
- **Branch:** all work happens on a feature branch, never `main`. Load the `github-pr-workflow` skill before creating the branch or the PR.

## Review Focus

1. **itch.io unreachable or a slug missing from the committed data:** the build still succeeds, and that game still renders a complete card from content fields (title, slug link) with the no-media panel. Owner: Task 3 (`fetch-itch`) and Task 2 (`buildWorks`).
2. **`#/work/<unknown-slug>` or a malformed hash:** the list shows, not a blank panel or a crash. Owner: Task 4 (`parseHash`).
3. **Resizing the window while on page 3 of the Works list:** cards per page changes, and the current page is clamped so the panel never shows an empty sheet. Owner: Task 7 (`paginate` / `clampPage`).
4. **`localStorage` throws** (Safari private mode, blocked storage): the theme falls back to the system setting and the toggle still works for the session. Owner: Task 1 (`readStoredTheme`).
5. **A content entry with empty copy** (no blurb, no long description, no features): its section is hidden, not shown empty or with "undefined". Owner: Task 2 (`hasText`) and Task 8 (item page tests).

---

## File structure

```
index.html                         ← title, meta, OG, favicon, pre-paint theme script (Task 10)
public/CNAME                       ← "patrion.xyz" (Task 10)
public/favicon.svg                 ← mark without veins (Task 10)
scripts/fetch-itch.mjs             ← prebuild: itch data.json → src/content/itch.generated.json (Task 3)
vitest.config.js, src/test/setup.js (Task 1)
src/content/site.js                ← all hand-written content (Task 2; tool copy in Task 11)
src/content/itch.generated.json    ← committed generated data (Task 3)
src/lib/works.js                   ← buildWorks, filterWorks, resolveLinks, hasText (Task 2)
src/lib/credits.js                 ← companiesWithEntries, flattenCredits (Task 2)
src/lib/paging.js                  ← cardsPerPage, paginate, clampPage, stackStyle (Task 7)
src/lib/route.js                   ← parseHash, toHash, useHashRoute (Task 4)
src/theme/tokens.js                ← THEMES, SIDEBAR (Task 1)
src/theme/ThemeProvider.jsx        ← ThemeProvider, useTheme, readStoredTheme (Task 1)
src/hooks/useMediaQuery.js         ← useMediaQuery, useReducedMotion (Task 1)
src/components/Mark.jsx            (Task 5)
src/components/TypeTag.jsx         (Task 5)
src/components/NoMedia.jsx         (Task 5)
src/components/PlayButton.jsx      (Task 5)
src/components/icons/brand.jsx     ← X, Bluesky, YouTube, GitHub, itch.io (simple-icons), LinkedIn (hand-drawn), OpenUPM (lucide Package) (Task 5)
src/components/desktop/{DesktopLayout,Sidebar,ExperienceCard,ContactLinks,WorksPanel,WorkCard,PagedStack,ItemPage,Footer}.jsx (Tasks 6–8)
src/components/mobile/{MobileLayout,MobileHeader,BottomNav,Selector,Carousel,Pager,WorkTile,CreditTile,MobileItemPage,ContactList}.jsx (Task 9)
src/App.jsx                        ← rewritten (Task 10)
```

Deleted in Task 10: `src/App.css`, `src/components/ui/card.jsx`, `src/components/ui/button.jsx`, `src/components/icons/farcaster.jsx`, `src/components/icons/mingcute-dragonfly-line.jsx`, `src/assets/react.svg`, `public/vite.svg`. Tests live beside their source as `*.test.js(x)`.

---

### Task 1: Tooling, theme tokens and ThemeProvider

**Files:**
- Modify: `package.json`, `src/index.css`, `src/main.jsx`
- Create: `vitest.config.js`, `src/test/setup.js`, `src/theme/tokens.js`, `src/theme/ThemeProvider.jsx`, `src/hooks/useMediaQuery.js`
- Test: `src/theme/ThemeProvider.test.jsx`, `src/theme/tokens.test.js`

**Interfaces:**
- Produces:
  - `THEMES: { light: Tokens, dark: Tokens }` and `SIDEBAR: { light: SidebarTokens, dark: SidebarTokens }`, with keys exactly as named in the spec tables. `Tokens` keys: `ground, surface, ink, body2, muted, fill, line, lineStrong, sheet, footer, primary, onPrimary, game, onGame, tool, onTool`. `SidebarTokens` keys: `bg, ink, muted, body2, surface, line, lineStrong, accent`.
  - `<ThemeProvider>` writes every token as `--c-<key>` and every sidebar token as `--sb-<key>` on `document.documentElement`, and sets `data-theme="light|dark"` there.
  - `useTheme(): { theme: 'light'|'dark', toggle(): void }`
  - `readStoredTheme(storage?: Storage): 'light'|'dark'|null`
  - `STORAGE_KEY = 'patrion-theme'`
  - `useMediaQuery(query: string): boolean` and `useReducedMotion(): boolean`

- [ ] **Step 1: Branch and install.** Load `github-pr-workflow`, then create `feat/redesign` from `main`. Run `npm install`, then `npm i @number-flow/react react-swipeable simple-icons @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono` and `npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`. Add the scripts `"test": "vitest run"` and `"test:watch": "vitest"`.
- [ ] **Step 2: Configure Vitest.** `vitest.config.js`: environment `jsdom`, `setupFiles: ['src/test/setup.js']`, the `@` alias to `./src` (same as `vite.config.js`). `setup.js` imports `@testing-library/jest-dom/vitest` and stubs `window.matchMedia` (default `matches: false`).
- [ ] **Step 3: Write the failing tests.**

```js
// tokens.test.js
test('primaries are the Pantone values', () => {
  expect(THEMES.light.tool).toBe('#001489');
  expect(THEMES.light.game).toBe('#59cbe8');
  expect(THEMES.dark.tool).toBe('#4b63d8');
  expect(THEMES.light.onGame).toBe('#0b1233');
  expect(SIDEBAR.light.bg).toBe('#001489');
  expect(SIDEBAR.dark.bg).toBe('#00106b');
});
test('light and dark define the same keys', () => {
  expect(Object.keys(THEMES.dark).sort()).toEqual(Object.keys(THEMES.light).sort());
});

// ThemeProvider.test.jsx
test('first visit follows prefers-color-scheme', ...)   // matchMedia('(prefers-color-scheme: dark)') true → data-theme="dark"
test('stored choice wins over the system', ...)          // localStorage 'patrion-theme'='light' + system dark → light
test('toggle flips theme, writes storage and CSS vars', ...) // after toggle: data-theme, localStorage, --c-ground === THEMES.dark.ground
test('readStoredTheme returns null when storage throws', () => {
  const broken = { getItem() { throw new Error('denied'); } };
  expect(readStoredTheme(broken)).toBeNull();
});
test('rejects junk stored values', () => {
  expect(readStoredTheme({ getItem: () => 'purple' })).toBeNull();
});
```

- [ ] **Step 4: Run to see them fail.** `npm test -- src/theme`. Expected: FAIL, modules not found.
- [ ] **Step 5: Implement.** Write `tokens.js` (values copied from the spec tables, lower-case hex), `ThemeProvider.jsx` and `useMediaQuery.js`. Storage writes are wrapped in try/catch and failures are ignored.
- [ ] **Step 6: Set up CSS.** In `src/index.css`, keep `@import "tailwindcss";` and add an `@theme inline` block that maps Tailwind colours to the vars: `--color-ground: var(--c-ground)` and so on for every token, plus `--color-sb-*` for the sidebar. Set `--font-sans: "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif` and `--font-mono: "IBM Plex Mono", ui-monospace, monospace`. Set `body { background: var(--c-ground); color: var(--c-ink); }`. Import the fontsource weights 400/500/600/700 (sans) and 400/500 (mono) in `main.jsx`, and wrap `<App/>` in `<ThemeProvider>`.
- [ ] **Step 7: Run tests.** `npm test`. Expected: all pass.
- [ ] **Step 8: Commit.** `git commit -m "chore: vitest, theme tokens and ThemeProvider"`

---

### Task 2: Content model

**Files:**
- Create: `src/content/site.js`, `src/lib/works.js`, `src/lib/credits.js`
- Test: `src/lib/works.test.js`, `src/lib/credits.test.js`

**Interfaces:**
- Consumes: `src/content/itch.generated.json`. Task 3 creates the real file. Until then, tests pass their own fixtures, and `site.js` must not import it.
- Produces:
  - `site.js` named exports:
    - `games: GameEntry[]`, where `{ slug, title, year?, engine?, builtWith?: string[], pitch?, long?: string[], media?: Media }`
    - `tools: ToolEntry[]`, where `{ slug, title, oneLiner, version?, repo, public: boolean, features?: string[], usedIn?: string[], long?: string[], media?: Media }`
    - `feedOrder: string[]` (slugs)
    - `companies`, `contact`, `intro`
  - `Media = { thumb?: string, hero?: string, heroType?: 'image'|'video', shots?: string[] }`
  - `buildWorks({ games, tools, feedOrder }, itch): Work[]`, in `feedOrder` order, where `Work = { slug, kind: 'GAME'|'TOOL', title, meta, blurb, href, links: { label: 'Built with'|'Used in', slugs: string[] }, thumb: string|null, hero: { src, type }|null, shots: string[], tags: string[], facts: [label, value][], features: string[], long: string[], isPublic: boolean, installUrl: string|null }`
  - `filterWorks(works, 'all'|'games'|'tools'): Work[]`
  - `hasText(value): boolean` (false for `undefined`, `''`, whitespace, `[]`, `['']`)
  - `companiesWithEntries(companies): Company[]` and `flattenCredits(companies): Credit[]`, where `Credit = { company: 'se'|'pd', companyName, title, org, years, blurb? }`

- [ ] **Step 1: Write `site.js`** from the spec's Content section, verbatim. Tool `version` values come from the spec table (Tumbler v0.1.0, Clutch v0.2.2, Gantry v0.31.0, Mortise v0.4.0, Cairn v0.2.0), and every tool has `public: false`. `repo` is `https://github.com/PatrionDigital/<Name>`. Leave out any blurb the spec marks "blurb needed" (don't add the field). `contact`:
  - email `psd@patrion.xyz`
  - `social`: X.com @PatrionDigital → https://x.com/patriondigital · Bluesky @patrion.bsky.social → https://bsky.app/profile/patrion.bsky.social · LinkedIn linkedin.com/in/patricksiondavis → https://www.linkedin.com/in/patricksiondavis/
  - `gamesVideo`: YouTube @Patriondigital → https://www.youtube.com/@Patriondigital · itch.io patriondigital.itch.io → https://patriondigital.itch.io
  - `code`: GitHub github.com/PatrionDigital → https://github.com/PatrionDigital · OpenUPM com.patriondigital.* with `hidden: true`

  Tool features and long copy get placeholders that Task 11 fills in. Use `features: []` and `long: []` for now, never bracket text.
- [ ] **Step 2: Write the failing tests.**

```js
const itch = { 'lucky-line': { title: 'Lucky Line', cover: 'https://img.itch.zone/c.png', screenshots: ['s1','s2','s3','s4'], tags: ['puzzle','score-attack'], price: '$0.00' } };

test('orders works by feedOrder and merges itch data', () => {
  const w = buildWorks(fixtureContent, itch);
  expect(w.map(x => x.slug)).toEqual(['lucky-line','tumbler','chameleons']);
  expect(w[0].thumb).toBe('https://img.itch.zone/c.png');
  expect(w[0].shots).toHaveLength(4);
  expect(w[0].href).toBe('https://patriondigital.itch.io/lucky-line');
});
test('game missing from itch data still builds with no media', () => {
  const w = buildWorks(fixtureContent, {});
  const ch = w.find(x => x.slug === 'chameleons');
  expect(ch.title).toBe('Chameleons'); expect(ch.thumb).toBeNull(); expect(ch.hero).toBeNull();
});
test('content media overrides itch media', ...);   // media.hero set → hero.src is that, type from heroType
test('tool links are "Used in", game links "Built with"', ...);
test('private tool has no installUrl; public tool gets repo.git#version', () => {
  // public: true, version v0.1.0 → 'https://github.com/PatrionDigital/Tumbler.git#v0.1.0'
});
test('filterWorks', () => { expect(filterWorks(w,'tools').every(x => x.kind==='TOOL')).toBe(true); });
test('hasText', () => {
  expect([undefined,'','  ',[],['']].map(hasText)).toEqual([false,false,false,false,false]);
  expect(hasText(['a'])).toBe(true);
});
import * as site from '../content/site.js';
test('real content: no bracket placeholders anywhere', () => {
  expect(JSON.stringify(site)).not.toMatch(/\[[^\]]*(blurb|ask|TODO|needed)[^\]]*\]/i);
});
test('credits: newest first, Square Enix 7 entries, Patrion Digital 5', () => {
  const c = companiesWithEntries(companies);
  expect(c[0].entries).toHaveLength(7); expect(c[1].entries).toHaveLength(5);
  expect(flattenCredits(companies)).toHaveLength(12);
});
```

- [ ] **Step 3: Run.** `npm test -- src/lib`. Expected: FAIL.
- [ ] **Step 4: Implement `works.js` and `credits.js`.**
  - `meta` for games: `Game · browser · free on itch.io` when price is `$0.00`, otherwise `Game · browser · <price> on itch.io`. For tools: `Unity package · <version>`, or `Unity package` when there's no version.
  - `blurb` = game `pitch`, otherwise the first itch tag line (`tags.slice(0,3).join(' · ')`). For tools it's `oneLiner`.
- [ ] **Step 5: Run tests.** Expected: PASS.
- [ ] **Step 6: Commit.** `feat: content model and work/credit builders`

---

### Task 3: itch.io prebuild script and committed data

**Files:**
- Create: `scripts/fetch-itch.mjs`, `src/content/itch.generated.json`
- Modify: `package.json` (`"prebuild": "node scripts/fetch-itch.mjs"`; the existing `predeploy` runs `build`, which runs `prebuild`)
- Test: `scripts/fetch-itch.test.js`

**Interfaces:**
- Consumes: `games` slugs from `src/content/site.js`
- Produces: `src/content/itch.generated.json` = `{ [slug]: { title, cover, screenshots: string[], tags: string[], price } }`
  - `normalizeItch(raw): ItchEntry`, which maps `cover_image` → `cover` and passes the rest through
  - `fetchAll(slugs, { fetchImpl, previous }): Promise<{ data, failed: string[] }>`

- [ ] **Step 1: Write the failing tests.**

```js
test('normalizeItch maps cover_image', () => {
  expect(normalizeItch({ title:'Lucky Line', cover_image:'c', screenshots:['a'], tags:['t'], price:'$0.00' }))
    .toEqual({ title:'Lucky Line', cover:'c', screenshots:['a'], tags:['t'], price:'$0.00' });
});
test('failed fetch keeps the previous entry and reports it', async () => {
  const fetchImpl = async (url) => url.includes('chameleons') ? { ok:false, status:503 } : { ok:true, json: async () => raw };
  const { data, failed } = await fetchAll(['lucky-line','chameleons'], { fetchImpl, previous: { chameleons: prevEntry } });
  expect(data.chameleons).toEqual(prevEntry); expect(failed).toEqual(['chameleons']);
});
test('network error never throws', async () => { /* fetchImpl rejects → resolves with previous data */ });
```

- [ ] **Step 2: Run.** `npm test -- scripts`. Expected: FAIL.
- [ ] **Step 3: Implement.** The URL is `https://patriondigital.itch.io/<slug>/data.json`. The CLI entry reads the previous JSON if it exists, writes the merged result with 2-space indent, and logs any failed slugs as a warning. It always exits 0.
- [ ] **Step 4: Run tests.** Expected: PASS. Then run `node scripts/fetch-itch.mjs`. Expected: the file is written with `lucky-line` (4 screenshots) and `chameleons` (5 screenshots).
- [ ] **Step 5: Wire up and commit.** Import the generated JSON in a new `src/content/index.js` that exports `works = buildWorks(site, itch)`, `credits` and `contact`. Commit the script and the generated JSON: `feat: build-time itch.io data`

---

### Task 4: Hash routing

**Files:** Create `src/lib/route.js` · Test `src/lib/route.test.js`

**Interfaces:**
- Produces:
  - `parseHash(hash: string, knownSlugs: string[]): { filter: 'all'|'games'|'tools', workSlug: string|null }`
  - `toHash({ filter, workSlug }): string`
  - `useHashRoute(knownSlugs): [route, setRoute]`, which listens to `hashchange` and updates with `history.pushState` so the back button works

- [ ] **Step 1: Write the failing tests.**

```js
expect(parseHash('', s)).toEqual({ filter:'all', workSlug:null });
expect(parseHash('#games', s)).toEqual({ filter:'games', workSlug:null });
expect(parseHash('#/work/lucky-line', s)).toEqual({ filter:'all', workSlug:'lucky-line' });
expect(parseHash('#/work/nope', s)).toEqual({ filter:'all', workSlug:null });
expect(parseHash('#%%%', s)).toEqual({ filter:'all', workSlug:null });
expect(toHash({ filter:'tools', workSlug:null })).toBe('#tools');
expect(toHash({ filter:'all', workSlug:'tumbler' })).toBe('#/work/tumbler');
expect(toHash({ filter:'all', workSlug:null })).toBe('');
```

- [ ] **Step 2: Run, see it fail. Implement. Run, see it pass.** `npm test -- src/lib/route`
- [ ] **Step 3: Commit.** `feat: hash routes for filter and item pages`

---

### Task 5: Shared components (mark, type tag, no-media panel, play button, brand icons)

**Files:**
- Create: `src/components/{Mark,TypeTag,NoMedia,PlayButton}.jsx`, `src/components/icons/brand.jsx`
- Test: `src/components/shared.test.jsx`

**Interfaces:**
- Produces:
  - `<Mark size={number} veins={boolean} />`: geometry exactly as `docs/design/mark-wire-mesh.svg`. Outline uses `currentColor`; veins use `var(--sb-accent)` on the sidebar and `var(--c-tool)` elsewhere, set through an `accent` prop (default `'var(--sb-accent)'`). `veins` defaults to `size > 20`. `aria-hidden`.
  - `<TypeTag kind="GAME"|"TOOL" size="sm"|"md" />`: mono label plus a lucide `Gamepad2` or `Wrench` icon. Background `var(--c-game)` / `var(--c-tool)`, text `var(--c-onGame)` / `var(--c-onTool)`.
  - `<NoMedia work={Work} variant="thumb"|"hero" />`: type colour background, wrench or gamepad icon, title in large type, `role="img"` with `aria-label="<title>"`
  - `<PlayButton work={Work} className />`:
    - games: an `<a href={work.href}>Play free on itch.io</a>`. After mount, if `window.Itch?.attachBuyButton` exists, call `Itch.attachBuyButton(el, { user: 'patriondigital', game: slug })`.
    - public tools: GitHub link plus a "Copy install URL" button (`navigator.clipboard.writeText(installUrl)`, shows "Copied" for 2 s)
    - private tools: a disabled "Coming soon" button
  - `brand.jsx`: `XIcon, BlueskyIcon, YouTubeIcon, GitHubIcon, ItchIcon` (paths from `simple-icons`: `siX, siBluesky, siYoutube, siGithub, siItchdotio`), `LinkedInIcon` (hand-drawn "in" mark, 24×24 viewBox), `OpenUpmIcon` (lucide `Package`). All take `size` and are `aria-hidden`.

- [ ] **Step 1: Write the failing tests.**

```jsx
test('TypeTag shows icon and label for each kind', ...)              // getByText('GAME'); svg present
test('PlayButton: game links to itch', () => { /* role link, name /play free on itch.io/i, href itch */ });
test('PlayButton: private tool is a disabled Coming soon', () => { /* getByRole('button',{name:/coming soon/i}) toBeDisabled */ });
test('PlayButton: public tool copies install URL', async () => { /* click → clipboard.writeText called with 'https://github.com/PatrionDigital/Tumbler.git#v0.1.0'; text 'Copied' */ });
test('PlayButton: works without itch api.js', () => { /* window.Itch undefined → still renders link, no throw */ });
test('NoMedia is labelled with the title', () => { /* getByRole('img',{name:'Gantry'}) */ });
test('Mark drops veins at 20px', () => { /* render size 20 → no element with data-part="veins" */ });
```

- [ ] **Step 2: Run, see it fail. Implement. Run, see it pass.** `npm test -- src/components/shared`
- [ ] **Step 3: Load the itch script.** Add `<script src="https://static.itch.io/api.js" defer></script>` to `index.html`.
- [ ] **Step 4: Commit.** `feat: mark, type tags, no-media panel, play button, brand icons`

---

### Task 6: Desktop shell and sidebar (experience cards, contact)

**Files:**
- Create: `src/components/desktop/{DesktopLayout,Sidebar,ExperienceCard,ContactLinks,Footer}.jsx`
- Test: `src/components/desktop/Sidebar.test.jsx`

**Interfaces:**
- Consumes: `companiesWithEntries` (Task 2), `contact` (Task 2), `useTheme` and `useReducedMotion` (Task 1), `<Mark>` and the brand icons (Task 5)
- Produces: `<DesktopLayout panel={ReactNode} />`, which renders the 100vh grid (sidebar 360 px + `panel` + footer). Task 7 passes the works panel in.

Layout and behaviour follow the spec's Desktop section and the `Main.dc.html` sidebar.
- **Expanded card:** an absolutely positioned overlay inside the sidebar body (`position: relative`). On open, measure the card's `offsetTop` and `offsetHeight`, render the overlay at that box, then animate to `top: 0; height: <bodyHeight>` with framer-motion (480 ms, `[0.22, 1, 0.36, 1]`). The list inside scrolls. Show less reverses the animation, then unmounts. With reduced motion, the size change is instant.
- **Contact rows:** X · Bluesky · LinkedIn / YouTube · itch.io / GitHub · OpenUPM. Entries with `hidden: true` aren't rendered.

- [ ] **Step 1: Write the failing tests.**

```jsx
test('header row has mark, name as h1, theme toggle', () => { /* h1 'Patrick Davis'; button name /switch to dark theme/i */ });
test('intro has the line break after Tokyo', () => {
  expect(container.querySelector('[data-part="intro"]').innerHTML).toMatch(/Tokyo\.<br>Twelve years at Square Enix\./);
});
test('each company card shows title, latest item and Show more count', () => {
  // 'Technical Game Designer, R&D', 'FF7: Revelation', button 'Show more (5)'; 'Crafter of Ludic Artifices', 'Lucky Line', 'Show more (3)'
});
test('Show more opens a region listing every entry; Show less closes it', async () => {
  // click Show more (5) → getByRole('region',{name:/square enix experience/i}) contains 7 entry titles; aria-expanded true
  // click Show less → region removed (await waitFor)
});
test('credit without blurb renders no empty paragraph', () => { /* FF7: Revelation entry has no <p> */ });
test('contact rows in order, OpenUPM hidden', () => {
  expect(getAllByRole('link').map(a => a.textContent.trim())).toEqual(
    ['psd@patrion.xyz','X','Bluesky','LinkedIn','YouTube','itch.io','GitHub']);
});
test('theme toggle flips data-theme', ...);
```

- [ ] **Step 2: Run, see it fail. Implement. Run, see it pass.** `npm test -- src/components/desktop/Sidebar`
- [ ] **Step 3: Check it by eye.** `npm run dev` at 1280×800. Expected: matches the `Main.dc.html` sidebar; the Code row is fully visible; nothing in the sidebar is clipped in either theme.
- [ ] **Step 4: Commit.** `feat: desktop shell and sidebar`

---

### Task 7: Desktop Works panel (filter, paged stacking list, cards)

**Files:**
- Create: `src/lib/paging.js`, `src/components/desktop/{WorksPanel,WorkCard,PagedStack}.jsx`
- Test: `src/lib/paging.test.js`, `src/components/desktop/WorksPanel.test.jsx`

**Interfaces:**
- Consumes: `works`, `filterWorks` (Task 2), `useHashRoute` (Task 4), `<TypeTag>`, `<PlayButton>`, `<NoMedia>` (Task 5), `<DesktopLayout>` (Task 6)
- Produces:
  - `cardsPerPage(panelHeight: number, opts?): number`, with defaults `{ cardH: 176, gap: 12, pad: 12, peek: 14, maxDepth: 3 }`. Formula: `max(1, floor((panelHeight - maxDepth*peek - 8 - 2*pad + gap) / (cardH + gap)))`.
  - `paginate<T>(items: T[], perPage: number): T[][]`
  - `clampPage(page: number, pageCount: number): number`
  - `stackStyle(index: number, progress: number): { top: number, scale: number, zIndex: number }`, where `top = min(index, 3) * 14` and `scale = 1 - 0.06 * progress`
  - `<WorksPanel route setRoute />` opens an item by calling `setRoute({ ...route, workSlug })`

- [ ] **Step 1: Write the failing tests.**

```js
expect(cardsPerPage(640)).toBe(3);   // the 800px-window panel height in the wireframe
expect(cardsPerPage(200)).toBe(1);   // never 0
expect(paginate([1,2,3,4,5,6,7], 3)).toEqual([[1,2,3],[4,5,6],[7]]);
expect(paginate([], 3)).toEqual([]);
expect(clampPage(2, 1)).toBe(0); expect(clampPage(-1, 3)).toBe(0);
expect(stackStyle(5, 1)).toEqual({ top: 42, scale: 0.94, zIndex: 6 });
```

```jsx
test('filter buttons show counts and set the hash', async () => { /* 'All 7', 'Games 2', 'Tools 5'; click Tools → location.hash '#tools' */ });
test('changing filter resets to page 1', ...);   // pager text 'Page 1 of 2' after switching
test('pager shows Page x of y and arrows disable at the ends', ...);
test('card: type tag, title, meta, two-line blurb, links, buttons', ...); // Lucky Line: 'Built with' Clutch, Tumbler; Details → sets '#/work/lucky-line'
test('Built with link scrolls to that card', ...); // scrollIntoView called on #card-tumbler
test('resize that drops cards per page clamps the page', ...); // mock ResizeObserver height 640→200 on page 3 of 3 → page within range
```

- [ ] **Step 2: Run, see it fail.**
- [ ] **Step 3: Implement.**
  - **`PagedStack`:** each page is a `sticky` sheet with `top = stackStyle.top` and height `panelH - top - 8`. Use framer-motion `useScroll({ container })` plus `useTransform` for each page's progress, as in the wireframe's `stickAt` maths in `Main.dc.html`. Panel height comes from a `ResizeObserver`.
  - **Pager:** ‹ › scroll to `stickAt[n]` with `behavior: 'smooth'` (`'auto'` under reduced motion).
  - **Reduced motion:** scale stays 1.
- [ ] **Step 4: Run tests.** Expected: PASS. Then check by eye at 1280×800 and 1280×1100: 3 cards per page at 800 and more at 1100, stacking as in the wireframe.
- [ ] **Step 5: Commit.** `feat: desktop works panel with paged stacking list`

---

### Task 8: Desktop item page

**Files:** Create `src/components/desktop/ItemPage.jsx` · Test `src/components/desktop/ItemPage.test.jsx`

**Interfaces:**
- Consumes: `Work` (Task 2), `hasText` (Task 2), route (Task 4), the shared components (Task 5)
- Produces: `<ItemPage work={Work} siblings={Work[]} onBack={() => void} onOpen={(slug) => void} />`. `WorksPanel` renders it in place of `PagedStack` when `route.workSlug` is set.

- [ ] **Step 1: Write the failing tests.**

```jsx
test('shows back, position, hero, tag, title, meta, main buttons', ...);   // '← All work', '1 of 7'
test('game with itch data: hero is the cover, screenshots strip has 4 images', ...);
test('tool: What it does list, facts include Version and Git URL', ...);
test('empty long copy and empty features render no section', () => {
  // work with long: [] and features: [] → queryByRole('heading',{name:/what it does/i}) null; no empty <p>
});
test('tool without media shows NoMedia hero labelled with title', ...);
test('Built with chip opens that item; prev/next walk the filtered list', ...);
test('focus moves to the item heading on open', ...);
```

- [ ] **Step 2: Run, see it fail. Implement. Run, see it pass.** Entry animation: framer-motion, `x: 28 → 0`, opacity 0 → 1 (fade only under reduced motion).
- [ ] **Step 3: Commit.** `feat: desktop item pages`

---

### Task 9: Phone layout (header, carousels, pager, selector, bottom bar, item page, contact)

**Files:**
- Create: `src/components/mobile/{MobileLayout,MobileHeader,BottomNav,Selector,Carousel,Pager,WorkTile,CreditTile,MobileItemPage,ContactList}.jsx`
- Test: `src/components/mobile/MobileLayout.test.jsx`, `src/components/mobile/Carousel.test.jsx`

**Interfaces:**
- Consumes: `works`, `filterWorks`, `flattenCredits`, `contact` (Task 2), the shared components (Task 5), `useTheme` (Task 1)
- Produces:
  - `<MobileLayout />`, with state `section: 'works'|'credits'|'contact'`, `worksFilter`, `creditsFilter: 'all'|'se'|'pd'`, `index` per section, `openItem`
  - `<Carousel items renderItem index onIndexChange />`: one item visible, loops, swipe via `react-swipeable` (`trackMouse: false`, `preventScrollOnSwipe: true`), ArrowLeft/ArrowRight when focused, framer-motion `AnimatePresence` with the spring in Global Constraints
  - `<Pager index total onPrev onNext />`: renders `<NumberFlow value={index + 1} />` from `@number-flow/react`, then `/ {total}`, with `aria-label="{index+1} of {total}"`

Section titles are "Works", "Credits" and "Contact". The bottom bar labels are the same with icons `LayoutGrid`, `Briefcase` and `AtSign` (lucide), and the active one is filled `var(--c-primary)`. The Selector is shown only on Works (All · Games · Tools, with counts and type icons) and Credits (All · Square Enix · Patrion Digital), directly above the bottom bar. Contact rows follow the spec: icon, site name, and the handle in mono, grouped Email / Social / Games & video / Code, with OpenUPM hidden.

- [ ] **Step 1: Write the failing tests.**

```jsx
test('bottom bar switches sections', ...);              // nav 'Sections' buttons Works/Credits/Contact; aria-current="page"
test('selector appears above the bar only on Works and Credits', ...);
test('carousel: next/prev loop and pager label updates', async () => {
  // Works, All: label '1 of 7'; click Next ×7 → '1 of 7'; click Prev → '7 of 7'
});
test('changing selector resets to the first tile', ...);
test('ArrowRight on focused carousel advances', ...);
test('Open → shows the item page; back returns to the same tile', ...);
test('Credits tiles: newest first, employer tag, years', ...);  // first tile 'Technical Game Designer, R&D', 'now'
test('Credits Open → entry page; blurbless credit shows title, org, years only', ...); // FF7: Revelation has no <p>
test('Contact lists handles explicitly', () => {
  // 'X.com' + '@PatrionDigital'; 'LinkedIn' + 'linkedin.com/in/patricksiondavis'; no 'OpenUPM'
});
test('header intro keeps the Tokyo line break', ...);
```

- [ ] **Step 2: Run, see it fail. Implement. Run, see it pass.** `npm test -- src/components/mobile`
- [ ] **Step 3: Check it by eye** at 390×844 and 360×740 in both themes. Expected: the page doesn't scroll; the tile, pager, selector and bar all fit; the NumberFlow counter rolls; swiping works in device emulation.
- [ ] **Step 4: Commit.** `feat: phone layout with carousels and bottom bar`

---

### Task 10: App wiring, head, favicon, CNAME, cleanup

**Files:**
- Modify: `src/App.jsx` (rewrite), `index.html`, `vite.config.js` (unchanged unless the alias needs to move)
- Create: `public/CNAME`, `public/favicon.svg`
- Delete: the files listed under File structure
- Test: `src/App.test.jsx`

- [ ] **Step 1: Write the failing tests.**

```jsx
test('desktop at ≥1024px, phone below', ...);            // matchMedia stub true → sidebar region; false → nav 'Sections'
test('deep link #/work/tumbler opens the item page on desktop', ...);
test('unknown #/work/nope shows the list', ...);
```

- [ ] **Step 2: Implement.**
  - **`App`:** `useMediaQuery('(min-width: 1024px)') ? <DesktopLayout panel={<WorksPanel …/>}/> : <MobileLayout/>`.
  - **`index.html`:**
    - `<title>Patrick Davis · Technical game designer</title>`, a meta description, and OG `title`/`description`/`url` (`https://patrion.xyz`)
    - `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`
    - an inline pre-paint script, before the CSS, that sets `data-theme` from `localStorage['patrion-theme']`, falling back to `prefers-color-scheme`. Wrap it in try/catch.
  - **`favicon.svg`:** the mark without veins, `#001489` outline.
  - **`public/CNAME`:** `patrion.xyz`.
- [ ] **Step 3: Delete the old files and check.** Run `npm run lint`, `npm test` and `npm run build`. Expected: zero lint errors, all tests pass, and the build writes `dist/CNAME`.
- [ ] **Step 4: Commit.** `feat: wire desktop/phone layouts, head tags, favicon, CNAME; remove old portfolio`

---

### Task 11: Draft tool copy for Patrick's review

**Files:** Modify `src/content/site.js` (tools: `features`, `long`) · Create `docs/superpowers/plans/2026-11-29-tool-copy-review.md`

- [ ] **Step 1: Read the sources.** Read `~/Projects/{Tumbler,Clutch,Gantry,Mortise,Cairn}/README.md` and each repo's `Documentation~/` index.
- [ ] **Step 2: Write the copy.** For each tool, write 3–4 `features` bullets (each under 12 words) and one `long` paragraph of 2–3 sentences: what it is, who it's for, why it exists. Write it fresh; don't copy sentences from the READMEs. Use explicit line breaks only where a display line would otherwise leave a widow.
- [ ] **Step 3: Write the review file.** Put the same copy in the review file as a table: tool, features, paragraph, source README section.
- [ ] **Step 4: Run the tests.** `npm test`. Expected: all pass, including the no-bracket-placeholder test.
- [ ] **Step 5: Commit.** `content: draft tool copy (pending Patrick's review)`

---

### Task 12: Pre-deploy check and PR

- [ ] **Step 1: Build and preview.** `npm run build && npm run preview`. Check at 1280×800, 1440×900 and 390×844, in light and dark, with reduced motion on and off, against the wireframes. Fix anything off inside the task that owns it.
- [ ] **Step 2: Open the PR.** Push `feat/redesign` and open a PR (load `github-pr-workflow` first). In the description, list Patrick's to-dos:
  - review the tool copy in `docs/superpowers/plans/2026-11-29-tool-copy-review.md`
  - the missing blurbs
  - after merge, run `npm run deploy`
  - turn on "Enforce HTTPS" in the repo's Settings → Pages
- [ ] **Step 3: Stop.** Don't deploy and don't merge. Both are Patrick's call after he reviews the copy.
