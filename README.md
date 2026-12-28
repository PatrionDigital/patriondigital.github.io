# patrion.xyz

Patrick Davis's portfolio site: his games and Unity tools, his work history, and how to reach him. It is a React app built with Vite and Tailwind, published to GitHub Pages at https://patrion.xyz.

On a desktop window (1024 px and wider) the whole site fits on one screen: a sidebar with the intro, work history and contact links, and a paged list of games and tools. On a phone it is a single screen with Works, Credits and Contact at the bottom. Item pages have their own links: `#/work/<slug>`, or `#games/work/<slug>` and `#tools/work/<slug>` when opened from a filter.

## Commands

```sh
npm install       # once
npm run dev       # local dev server with hot reload
npm test          # Vitest, run once
npm run lint      # ESLint; should report no errors
npm run build     # fetches itch.io data, then builds into dist/
npm run deploy    # builds, then publishes dist/ to the gh-pages branch
```

## Editing the content

All copy lives in `src/content/site.js`. Leave a field out (or empty) to hide its section; never put placeholder text in brackets.

### Add a game

1. Publish the game on itch.io under `patriondigital`.
2. Add an entry to `games` with its itch.io slug (the last part of `patriondigital.itch.io/<slug>`):

   ```js
   { slug: 'my-game', title: 'My Game', year: 2027 }
   ```

   Optional extras: `pitch` (the one-line blurb; without it the card shows the first three itch.io tags), `long` (paragraphs for the item page), `engine`, `builtWith` (slugs of tools used), and `media` (`thumb`, `hero`, `heroType: 'video'`, `shots`) to override the itch.io images.
3. Add the slug to `feedOrder` where it should appear in the list.

`npm run build` runs `scripts/fetch-itch.mjs` first, which downloads each game's title, cover, screenshots, tags and price from itch.io into `src/content/itch.generated.json`. Commit that file. If itch.io can't be reached, the build keeps the previous data and still succeeds; a game with no data still gets a card from its slug and title. To refresh the data without building, run `node scripts/fetch-itch.mjs`.

A game sold elsewhere can also have:

- `store`: `{ kind: 'steam' | 'appstore', href, launchAt, soon }`. It becomes the main button. Before `launchAt` a Steam game says "Wishlist on Steam" and shows `soon`; after it, the site changes to "Get it on Steam" by itself.
- `platforms`, `price` and `released`: text for the meta line and facts.
- `page`: the game's marketing page, linked from its item page.
- `itch: false` for a game with no itch.io page, and `comingSoon: true` for one with nothing to link to yet.

### Marketing pages

`/luckyline/`, `/chameleons/` and `/riversidepotion/` are one-page sites with links, video, screenshots and a press kit, in the same five languages as `/support` and `/privacy`. Copy, facts and downloads are in `src/content/marketing/<game>.js`, shared labels in `ui.js` next to it, videos and press downloads in `public/<game>/`, and pictures in `src/pictures/<game>/`. The page itself is `src/pages/marketing/GamePage.jsx`; each game has its own hero and colours. A new one also needs `<game>/index.html`, `src/pages/<game>.jsx`, `src/pictures/<game>.js` and an entry in `vite.config.js`.

The Lucky Line trailer and key art here are copies with the January 6, 2027 date. The originals in the game's repo say December '26.

When Riverside Potion is out: in `site.js` replace `comingSoon: true` with a `store` entry and update `released`, change the `Release` fact in `riversidepotion.js`, and swap the trailer, whose end card says "Coming soon", for the final one.

### Add a tool

Add an entry to `tools` and its slug to `feedOrder`:

```js
{
  slug: 'my-tool',
  title: 'My Tool',
  oneLiner: 'What it does, in one line',
  version: 'v0.1.0',
  repo: 'https://github.com/PatrionDigital/MyTool',
  public: false,          // true shows "View on GitHub" and "Copy install URL"
  features: ['...'],      // the "What it does" list
  usedIn: ['lucky-line'], // slugs of games that use it
  long: ['...'],          // paragraphs for the item page
  media: { thumb: '/tools/my-tool.webp', hero: '/tools/my-tool.webp' },
}
```

Tool pictures are 16:9 files in `src/pictures/tools/`, 1600 px wide. The card crops them to about 4:3, so keep the subject in the middle. The current set was generated with Nano Banana 3 on fal.ai: one handmade miniature per tool on a plain navy (#001489) backdrop, in cyan, cream and brass with an amber accent. Without `media` the card shows a plain panel with the tool's name.

### Pictures

Pictures live in `src/pictures/`, and content refers to them by their path there: `/tools/tumbler.webp` is `src/pictures/tools/tumbler.webp`. The build makes smaller WebP copies of each with vite-imagetools, and `<Picture>` lets the browser download only the size it needs. The widths are set in `src/pictures/home.js` for the home page and in `src/pictures/<game>.js` for each game page; a picture in a new folder, or with a new kind of name, needs to be matched by a pattern there. The tests fail if a picture is missing.

Share images (`og.jpg`), videos and press downloads stay in `public/`, where their addresses never change. itch.io images are used as they are.

### Add a credit

Add an entry to a company's `entries` in `companies`, newest first:

```js
{ title: 'Project name', org: 'Team or role', years: '2027', blurb: 'Optional one line.' }
```

The first entry is the company's own title role; the sidebar card shows the one after it as the latest item, and Show more lists them all.

## Deploying

`npm run deploy` publishes `dist/` to the `gh-pages` branch. `public/CNAME` holds the custom domain (`patrion.xyz`) and must stay as it is.

One-time setup after the first deploy: in the GitHub repo, open Settings → Pages and tick "Enforce HTTPS" once the certificate for patrion.xyz is ready.
