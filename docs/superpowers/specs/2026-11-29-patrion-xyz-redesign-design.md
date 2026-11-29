# patrion.xyz redesign: design

Date: 2026-11-29
Repo: `PatrionDigital/patriondigital.github.io` (this folder), served at https://patrion.xyz
Wireframes: the "patrion.xyz wireframes" canvas (private artifact, https://claude.ai/artifact/XQYPDM7RL6BQixU6wwKaWF), with the final sources copied into `docs/design/wireframes/`:

- `Main.dc.html`: desktop, clickable (paged list, item page, experience cards, theme toggle)
- `Phone.dc.html`: phone, clickable (carousels, pager, bottom bar, item page, Contact)
- `Theme.dc.html`: palettes

The wireframes are the reference for layout and behaviour. Their markup is a prototype format, not production code. Rebuild it in React.

## Intent

patrion.xyz is Patrick Davis's public home as a game developer. It does two jobs:

1. **Showcase.** People find the games he makes and the Unity tools he makes them with, and go play or install them.
2. **CV.** A studio, client or collaborator sees what he has built and can browse his experience in seconds.

Game development is the current focus. The tools exist because of the games, so the site links them both ways: a game shows the tools it was built with, and a tool shows the games it ships in.

He is staying at Square Enix and is open to consulting and part-time remote work. The site says exactly that.

## Goals

- Games and tools take most of the screen. The CV is always one glance or one tap away.
- On desktop, the whole site fits in one browser window. Nothing scrolls the page as a whole.
- On phones, the site is a single screen with page navigation at the bottom.
- Adding a game means adding one itch.io slug. Adding a tool or a credit means one entry in a content file.
- Light and dark themes, with a toggle.

## Non-goals (for now)

- Blockchain / web3 work. SecondOrder.fun and the Farcaster mini-apps are off the site. Web3 consulting appears only as one credit entry under Patrion Digital.
- A downloadable CV, a contact form, or a blog.
- MobyGames (added once Patrick verifies his profile).
- CARL and HASHIMOTO. They overlap his current Square Enix R&D brief and are not listed until he confirms they're fine to show.

## Anti-goals (a failure even if it works)

- Skill-percentage bars or any self-rated proficiency meters.
- Text copied verbatim from LinkedIn.
- Anything about the unannounced Square Enix project beyond "unannounced project".
- Typographic widows. Short display lines (intro, headings, taglines) get deliberate line breaks at every breakpoint, for example "Technical game designer in Tokyo.⏎Twelve years at Square Enix."
- Game cards that render empty or broken when itch.io is slow or down.

## Approaches considered

**Layout.** Three were wireframed:
- A: one long scrolling page.
- B: a home page plus a page per section and per item.
- C: CV on the left, work on the right.

**Picked C.** The CV is always on screen while the work gets most of the space. It later grew the per-item pages from B, shown inside the work panel.

**Works list on desktop.** Two options were tried:
- one full-height card per item, stacking as you scroll
- compact cards grouped into panel-sized pages, where whole pages stack

**Picked pages of compact cards.** Patrick liked the full-height version as the item page, so that became the item page.

**Game data.** Two options:
- fetch itch.io `data.json` at build time
- fetch it live in the browser (itch allows it: `Access-Control-Allow-Origin: *`)

**Picked build time.** Cards render complete, and the site works when itch.io is down. Edits made on itch show up on the next deploy.

**Look.** Three palettes were explored (Night pond, Workbench, Tokyo signage) and all three were dropped for Patrick's own two Pantone colours. The IBM Plex type and square corners from Workbench were kept.

**Stack.** Keep React + Vite + Tailwind on GitHub Pages. One page of app doesn't justify a static-site generator.

## Desktop (≥ 1024 px wide)

The page is exactly the window height (`100vh`) and never scrolls as a whole:

```
┌────────────────────┬──────────────────────────────────────────┐
│ ◎ Patrick Davis  ☾ │ [All 7][🎮 Games 2][🔧 Tools 5]  ‹ 1/3 › │
│ Technical game     │ ┌──────────────────────────────────────┐ │
│ designer in Tokyo. │ │ page 1: three compact cards          │ │
│ Twelve years at SE.│ │                                      │ │
│ Open to consulting…│ └──────────────────────────────────────┘ │
│ ┌ Square Enix ───┐ │   (scroll: page 2 rolls up over page 1)  │
│ │ TGD, R&D       │ │                                          │
│ │ ▍FF7:Revelation│ │                                          │
│ │ [Show more (5)]│ │                                          │
│ └────────────────┘ │                                          │
│ ┌ Patrion Digital┐ │                                          │
│ └────────────────┘ │                                          │
│ CONTACT            │                                          │
│ ✉ psd@patrion.xyz  │                                          │
│ X  Bluesky LinkedIn│                                          │
│ YouTube itch.io    │                                          │
│ GitHub OpenUPM     │                                          │
├────────────────────┴──────────────────────────────────────────┤
│ © 2026 Patrion Digital                Email GitHub LinkedIn … │  ← fixed footer
└───────────────────────────────────────────────────────────────┘
```

- **Max width** 1280 px, centred. Sidebar 360 px wide, the work panel takes the rest.
- **Sidebar:** a Reflex Blue panel with square corners, fixed for the whole window height. Top to bottom:
  1. **Header row:**
     - the mark: the "Wire mesh" dragonfly (`docs/design/mark-wire-mesh.svg`), 40 px, white outline with 2985 veins on the Reflex Blue panel. It replaces `DragonflyLineIcon`, and the same SVG becomes the favicon (without the veins at 16–20 px).
     - **Patrick Davis** at about 26 px
     - the theme toggle at the right (sun/moon, 40 × 40)

     There is no separate "Patrion" wordmark.
  2. **Intro:** "Technical game designer in Tokyo." ⏎ "Twelve years at Square Enix."
  3. **Availability, in 2985:** "Open to consulting and part-time remote work."
  4. **Square Enix card:**
     - title: **Technical Game Designer, R&D**, years 2014 – now
     - most recent work item: **FF7: Revelation** · Dev QA · 2025–27, with a 2985 rule beside it
     - **Show more (5)**
  5. **Patrion Digital card:**
     - title: **Crafter of Ludic Artifices**, years 2010 – now
     - most recent work item: **Lucky Line** · Game · 2026
     - **Show more (3)**
  6. **Contact**, pinned to the bottom of the sidebar:
     - email on its own line, with the address shown
     - then three rows of icon + label links: X · Bluesky · LinkedIn / YouTube · itch.io / GitHub · OpenUPM
- **Experience expand:**
  - **Show more** grows that card from where it sits to fill the whole sidebar below the name row, covering the other card and Contact.
  - Animate `top` and `height` over ~480 ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Expanded, it's a scrollable list: every entry with title, team or role, years and a one-line blurb.
  - **Show less** (in the expanded card's header) reverses the animation.
- **Work panel header:**
  - Filter **All · Games · Tools**, with counts. Games and Tools carry their icons. The selected filter is filled in the theme's primary colour.
  - The filter sets `#games` / `#tools` in the URL.
  - A pager **‹ Page x of y ›** at the right.
- **Works list:**
  - **Pages:** compact cards grouped into pages. Each page is a sheet that fills the panel, and cards per page = as many as fit (3 at 800 px tall).
  - **Stacking:** scrolling the panel rolls the next page up over the current one. The covered page scales down slightly (to ~0.94, origin top) and stays peeking 14 px per depth, up to 3. This is the stacking effect from the current site, applied per page. Use framer-motion (already a dependency).
  - **Pager and filter:** ‹ › scroll smoothly to the previous or next page. Changing the filter rebuilds the pages from page 1.
  - **Card contents:**
    - thumbnail
    - type tag (icon + GAME/TOOL, filled in the type colour)
    - title, and meta (for example "Game · browser · free on itch.io" or "Unity package · v0.1.0")
    - two-line description
    - Built with / Used in links that scroll to that card
    - main button: Play free on itch.io / GitHub / Coming soon
    - **Details →**
  - A 5 px stripe on the card's left edge shows the type colour.
- **Item page** (opens inside the work panel; sidebar and footer stay):
  - **Top bar:** "← All work", with "x of y" at the right.
  - **Hero:** large media (cover or gameplay video for games, demo GIF or video for tools) with a 5 px top stripe in the type colour.
  - **Heading:** type tag, title and meta, with the main buttons beside them. Tools that are public also get "Copy install URL".
  - **Body:** the long description, plus "What it does" (a feature list) for tools.
  - **Facts box:** price, engine, tags and release date for games; version, Unity version, git URL and status for tools.
  - **Screenshots strip** for games.
  - **Links:** Built with / Used in chips that open the other item's page, and previous / next.
  - **Entry:** slides in 28 px from the right while fading in.
  - **URL:** `#/work/<slug>`, so each item page can be linked to. Use hash routes; GitHub Pages has no server-side routing.

## Phone (< 1024 px wide)

A single screen. The page itself never scrolls. All navigation is at the bottom:

```
┌──────────────────────────┐
│ ◎ Patrick Davis       ☾  │  Reflex Blue band
│ Technical game designer  │
│ in Tokyo.⏎Twelve years…  │
│ Open to consulting…      │
├──────────────────────────┤
│ Works          swipe ← → │
│ ┌──────────────────────┐ │
│ │      media           │ │  one tile, swipe left/right
│ │ 🎮 GAME Lucky Line   │ │
│ │ blurb (3 lines)      │ │
│ │ [Play]      [Open →] │ │
│ └──────────────────────┘ │
│      ‹   1 / 7   ›       │  NumberFlow on the current number
│ [ All | 🎮 Games | 🔧 Tools ] │  selector, above the bar
├──────────────────────────┤
│ [▦ Works][💼 Credits][@ Contact] │  bottom bar
└──────────────────────────┘
```

- **Header band** (Reflex Blue): mark, name, theme toggle, the two intro lines (with the same break as desktop) and the availability line.
- **Works:**
  - a one-tile carousel with a type-colour top stripe, media, tag, title, meta, three-line description, Play (or Coming soon) and **Open →**
  - swipe left or right (react-swipeable, as SecondOrder.fun uses), or use the arrows
  - loops at the ends
  - tile change: slide 80 px with a spring and fade, the same feel as SecondOrder.fun's `Carousel`
  - left/right arrow keys work when the carousel has focus
- **Pager:** "‹ n / total ›" under the carousel. The current number animates with NumberFlow (the web original, `@number-flow/react`).
- **Selector** above the bottom bar, only on carousel sections:
  - Works: **All · Games · Tools**
  - Credits: **All · Square Enix · Patrion Digital**
  - Changing it resets to tile 1.
- **Bottom bar:** **Works · Credits · Contact**, an icon over a label in each. The active one is filled in the primary colour.
- **Item page:** tapping the media or **Open →** slides in the full entry over the content area: ← back, hero, tag, title, meta, Play, description, features or a swipeable screenshot strip, and the facts. The header and bottom bar stay.
- **Credits:** the same carousel, one role per tile, newest first. Each tile shows an employer tag, years in large mono type, title, team or role and blurb, and opens a fuller entry.
- **Contact:** a vertically scrolling list. Every row is a link with an icon, the site name and the handle written out:
  - **Email:** psd@patrion.xyz, as a Reflex Blue row at the top
  - **Social:** X.com, @PatrionDigital · Bluesky, @patrion.bsky.social · LinkedIn, linkedin.com/in/patricksiondavis
  - **Games & video:** YouTube, @Patriondigital · itch.io, patriondigital.itch.io
  - **Code:** GitHub, github.com/PatrionDigital · OpenUPM, com.patriondigital.*

## Theme

Primaries: **PANTONE Reflex Blue** (#001489) and **PANTONE 2985** (#59CBE8). The hex values are Pantone's on-screen equivalents for the coated chips. Patrick named the "T" variants, and those must be confirmed in Pantone Connect before any print use. Screen use can go ahead with these values.

| Token | Light | Dark |
|---|---|---|
| ground | #F4F6FA | #070B1F |
| surface | #FFFFFF | #10173A |
| ink | #0B1233 | #E8ECF7 |
| body2 | #2B3355 | #C5CCE0 |
| muted | #4A5373 | #A3ACC7 |
| fill | #E6EAF2 | #1C2550 |
| line | #D5DAE6 | #27315C |
| lineStrong | #A9B1C6 | #46518A |
| sheet (page backing) | #E9EDF5 | #0C1230 |
| footer | #EAEEF6 | #0A0F28 |
| primary / on | #001489 / #FFFFFF | #59CBE8 / #0B1233 |
| game / on | #59CBE8 / #0B1233 | #59CBE8 / #0B1233 |
| tool / on | #001489 / #FFFFFF | #4B63D8 / #FFFFFF |

Sidebar and phone header band:

| Token | Light | Dark |
|---|---|---|
| bg | #001489 | #00106B |
| ink | #FFFFFF | #FFFFFF |
| muted | #B9C3F0 | #B9C3F0 |
| body2 | #DFE4FA | #DFE4FA |
| surface (cards) | #0B22A3 | #071A8A |
| line | #2E44B8 | #24389F |
| lineStrong | #5A6DCC | #4D60C2 |
| accent | #59CBE8 | #59CBE8 |

- **Game = 2985 + gamepad icon. Tool = Reflex Blue + wrench icon.** The icon always comes with the colour, so the type never depends on colour alone.
- **Text on 2985** is always dark navy (#0B1233), never white.
- **Toggle:** the first visit follows `prefers-color-scheme`, and the choice is remembered in `localStorage`. Set the theme before first paint so the page doesn't flash.
- **Type:** IBM Plex Sans for text. IBM Plex Mono for labels, years, versions, counts and type tags.
- **Shapes:** corners 2–4 px. Hairline (1–1.5 px) rules.

## Content

**Games**, fetched from itch.io at build time:

| itch slug | Title | Built with | Year |
|---|---|---|---|
| `lucky-line` | Lucky Line | Clutch, Tumbler | 2026 |
| `chameleons` | Chameleons | (unknown) | 2026 |

**Tools**, hand-written. All five repos are private today, so each shows "Coming soon" until its repo is public. A tool's `public` flag switches it to GitHub + Copy install URL.

| Tool | One-liner | Tag | Used in |
|---|---|---|---|
| Tumbler | Juice for Unity; first feature NumberFlow, rolling digits for TextMeshPro | v0.1.0 | Lucky Line |
| Clutch | Gamepad support beyond the Input System: Stadia as a real Gamepad with rumble, pad families for prompts, Rumble Gym | v0.2.2 | Lucky Line |
| Gantry | Agentic coding control panel in the Unity Editor: Claude Code sessions, GitHub issues/PRs, MCP scoping | v0.31.0 | (none) |
| Mortise | Neovim inside the Unity Editor as a real GUI client | v0.4.0 | (none) |
| Cairn | Typed, reviewable world records: places as diffable JSON imported into assets | v0.2.0 | (none) |

Versions shown on the site are each repo's latest git tag (checked 2026-11-29). Update them in the content file when a tool is tagged.

Feed order is hand-set: Lucky Line, Tumbler, Chameleons, Clutch, Gantry, Mortise, Cairn.

**Credits**, written fresh, newest first:

- **Square Enix** (2014 – now)
  - Technical Game Designer, R&D · now: cloud-native projects, interactive streaming, game-design tooling, narrative systems.
  - FF7: Revelation · Dev QA · 2025–27: *[blurb needed]*
  - The Adventures of Elliot: The Millennium Tales · Dev QA · 2025: *[blurb needed]*
  - Triangle Strategy VR · Dev QA & cutscene scripting · 2024: kept cutscenes true to the original on new VR hardware, and re-scripted them for new systems.
  - Technical Game Designer · Foundation engine, unannounced project · 2017–21: bridged designers and engine developers; designed a new quest system and a multiplayer quest type.
  - Marvel's Avengers · production support · 2016–17: coordination between Crystal Dynamics and Square Enix Japan on the Foundation engine.
  - FINAL FANTASY XV · production support · 2014–16.
- **Patrion Digital** (2010 – now)
  - Crafter of Ludic Artifices · independent studio · 2010–now: technology-led game design consulting, Unity tools, and games.
  - Lucky Line · game · 2026
  - Chameleons · game · 2026: *[blurb needed]*
  - Unity tools (Gantry · Cairn · Clutch · Tumbler · Mortise) · 2026
  - Web3 game consulting (MetaBoy / MetaFriends · Vermin on Sol) · 2021–25: design direction, tokenomics, integration support; two game jams for new developers.

## Media at launch (decided)

No new video or GIF capture is part of this build.

- **Games:**
  - card thumbnail and item-page hero use the itch.io cover
  - the screenshots strip uses itch's screenshots
- **Tools:** cards and heroes show a designed "no media yet" panel: the type colour, the wrench icon, and the tool name in large type. It should look intentional, not broken.
- **Adding media later:** every entry in the content file gets optional `thumb`, `hero` (image or video) and `shots` fields. Setting them replaces the defaults, so media can be added one entry at a time.

## Copy at launch (decided)

- **Tool descriptions:** drafted as part of the build from each package's README and docs: the one-liner, a "What it does" list and a short paragraph. They're written fresh, not pasted. Patrick reviews and edits them before deploy.
- **Missing copy:** the site launches with whatever copy exists. Bracketed placeholders never ship. When a field is empty, the section is hidden:
  - an item page with no long description goes straight from the heading to the facts
  - a credit with no blurb shows only title, role and years
  - a game with no pitch shows its itch tags in place of a description
- **Adding copy later:** each piece is one field in the content file.

## Data and build

- **Content file:** one hand-edited file (for example `src/content/site.js`) holds:
  - the itch slugs in feed order
  - tool entries (title, one-liner, version, features, used-in, repo, `public`)
  - credits
  - contact links
  - the long descriptions for item pages
- **itch prebuild script:** a script run before `vite build` fetches `https://patriondigital.itch.io/<slug>/data.json` for each slug and writes the title, cover, screenshots, tags and price to a generated JSON file.
  - `data.json` does include `screenshots` (URL list) and `tags`. Checked 2026-11-29: Lucky Line has 4 screenshots, Chameleons 5, and both games are public.
  - It doesn't include release date, engine, Built with, or the long description. Those go in the game's entry in the content file. "Adding a game" therefore means adding a slug plus optional extras.
  - Commit the generated file, so the first build and any build with itch.io down still have data. If a fetch fails, keep the committed file and don't fail the build.
  - A game appears only once its itch page is public. There is no "Coming soon" state for games.
  - Cover images may be hot-linked from `img.itch.zone` or downloaded into the build.
- **Play button:** itch.io's own pop-up, `Itch.attachBuyButton` from `https://static.itch.io/api.js`. If that script fails to load, fall back to a plain link to the game page.
- **Deploy:**
  - add `public/CNAME` containing `patrion.xyz`, so `npm run deploy` stops wiping the custom domain
  - turn on "Enforce HTTPS" in the repo's Pages settings once the certificate is issued
  - set a real `<title>`, meta description, Open Graph tags and favicon (today they're `patrion-portfolio` and the Vite logo)

## Motion and accessibility

- **Reduced motion:** with `prefers-reduced-motion`, the page stacking, card slides, experience tween and NumberFlow roll become instant or plain fades.
- **Keyboard:** everything works without a mouse. Carousels respond to the arrow keys. Item pages are reached through real links, and focus moves to the item page's heading when it opens.
- **Contrast:** all text tokens above pass WCAG AA on their backgrounds.

## Left to the builder

- Component structure, file layout, state management, and how routes map to components.
- How the experience card's expand is implemented (FLIP, layout animation or measured top/height), as long as it looks like the wireframe.
- The exact breakpoint (about 1024 px) and the in-between tablet layout. A sensible default is to use the phone layout below 1024 px.
- Final icon set: use brand marks for X, Bluesky, LinkedIn, YouTube, GitHub, itch.io and OpenUPM, in the current ink colour.

## Calls made without asking Patrick

- Dropped the drifting background dragonflies from the current site. The dragonfly stays as the mark.
- Phone (and anything under 1024 px) gets the single-screen layout, not a squashed desktop.
- Theme follows the system setting on the first visit.
- Hash-based routes for item pages.
- `@number-flow/react` for the counter and `react-swipeable` for swipe.
- Tool versions come from each repo's latest tag.
- The generated itch data is committed.
- Games appear only once public on itch.
- The OpenUPM link stays hidden until the first package is published there.

## Still needed from Patrick (none of these block launch)

- A review of the drafted tool descriptions before deploy.
- Blurbs for FF7: Revelation, The Adventures of Elliot, and Chameleons.
- Chameleons: engine, and whether it used any of his tools.
- Long descriptions for the games' item pages.
- Which tools go public first (they switch from "Coming soon" one at a time).
- Real media for tools and gameplay video, whenever it exists.
