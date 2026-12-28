// Hand-edited content. Empty copy fields are hidden by the UI; never put bracketed placeholders here.

export const intro = {
  lines: ['Technical game designer in Tokyo.', 'Twelve years at Square Enix.'],
  availability: 'Open to consulting and part-time remote work.',
};

export const games = [
  {
    slug: 'lucky-line',
    title: 'Lucky Line',
    pitch:
      'Place dice, hit the lucky number, clear the line. Every three lines the number changes. 11 modes, with couch and online versus.',
    long: [
      'Lucky Line is a dice puzzle on a 3 by 3 board. Any full row, column or diagonal that adds up to the lucky number clears, but every three lines the number changes and the whole board is checked again.',
      'The Steam version has 11 modes, including a daily challenge and three versus modes for one screen or online. The browser version is free on itch.io.',
    ],
    platforms: 'Windows & Mac',
    price: 'Browser version free on itch.io',
    released: 'January 6, 2027 on Steam',
    page: '/luckyline/',
    store: {
      kind: 'steam',
      href: 'https://store.steampowered.com/app/5845200/Lucky_Line/',
      // Steam's usual release hour, 10:00 in Seattle.
      launchAt: '2027-01-06T18:00:00Z',
      soon: 'Jan 6 on Steam',
    },
    media: {
      thumb: '/luckyline/thumb.jpg',
      hero: '/luckyline/capsule.jpg',
      shots: [
        '/luckyline/shots/lucky-line-classic-chain-amber.webp',
        '/luckyline/shots/lucky-line-odd-dice-d8.webp',
        '/luckyline/shots/lucky-line-garbage-duel-send.webp',
        '/luckyline/shots/lucky-line-hex.webp',
        '/luckyline/shots/lucky-line-countdown-replicant.webp',
      ],
    },
    builtWith: ['clutch', 'tumbler'],
  },
  {
    slug: 'chameleons',
    title: 'Chameleons',
    pitch:
      'Tap blocks to match the wall before it closes in. Five grids, chain multipliers, one rule.',
    long: [
      'Chameleons is a fast colour-matching game with one rule: make every block match the wall before it closes in. Chain matches to multiply your score, and clear a stage to win back a life.',
      'Version 2.0 is rebuilt from scratch, with five grids from 3 x 3 to 7 x 7 and a shape for every colour.',
    ],
    platforms: 'iPhone & iPad',
    price: 'Free with ads; one purchase removes them',
    released: 'December 2026 on the App Store',
    page: '/chameleons/',
    store: {
      kind: 'appstore',
      href: 'https://apps.apple.com/app/chameleons/id830524470',
      launchAt: '2026-12-13T00:00:00Z',
    },
  },
  {
    slug: 'riverside-potion',
    title: 'Riverside Potion',
    pitch:
      'A cozy potion game. Read an order, mix the ingredients and serve the animals of the riverside.',
    long: [
      'Riverside Potion is a cozy potion game for iPhone. Read an order, mix the ingredients and serve the animals of the riverside.',
      'Find 62 recipes, meet seven regulars and decorate the stand your way. There is no countdown and no way to lose. It is coming soon to the App Store.',
    ],
    platforms: 'iPhone',
    price: 'Free with ads; no in-app purchases',
    released: 'Coming soon to the App Store',
    page: '/riversidepotion/',
    media: {
      thumb: '/riversidepotion/thumb.jpg',
      hero: '/riversidepotion/key-art.jpg',
      shots: ['1-counter', '2-result', '3-regulars', '4-recipes', '6-stand', '7-medal'].map(
        (name) => `/riversidepotion/shots/en-${name}.webp`,
      ),
    },
    itch: false,
    comingSoon: true,
    builtWith: ['tumbler'],
  },
];

const repo = (name) => `https://github.com/PatrionDigital/${name}`;

export const tools = [
  {
    slug: 'tumbler',
    title: 'Tumbler',
    oneLiner: 'Juice for Unity; first feature a C# port of NumberFlow, rolling digits for TextMeshPro',
    version: 'v0.1.0',
    repo: repo('Tumbler'),
    media: { thumb: '/tools/tumbler.webp', hero: '/tools/tumbler.webp' },
    public: false,
    features: [
      'Rolls each digit to its new value, like an odometer',
      'Works on world-space text and on Canvas',
      'Formats decimals, grouping, signs, prefixes and suffixes',
      'One switch turns every roll off for reduced motion',
    ],
    usedIn: ['lucky-line', 'riverside-potion'],
    long: [
      'Tumbler is a small set of juice features for Unity, starting with a C# port of NumberFlow: a TextMeshPro number that rolls its digits to a new value instead of jumping. It is for developers who want scores, timers and prices to feel alive without hand-animating text. It is built to stay cheap enough to use on dozens of numbers at once.',
    ],
    credit: [
      { text: 'NumberFlow is the work of ' },
      { text: 'Maxwell Barvian', href: 'https://barvian.me' },
      { text: '. The version in Tumbler is a C# port of the ' },
      { text: 'original web component', href: 'https://number-flow.barvian.me' },
      { text: ', used under its MIT License.' },
    ],
  },
  {
    slug: 'clutch',
    title: 'Clutch',
    oneLiner:
      'Gamepad support beyond the Input System: Stadia as a real Gamepad with rumble, pad families for prompts, Rumble Gym',
    version: 'v0.2.2',
    repo: repo('Clutch'),
    media: { thumb: '/tools/clutch.webp', hero: '/tools/clutch.webp' },
    public: false,
    features: [
      'Makes the Stadia controller a real Gamepad, with rumble',
      'Adds rumble for the Switch Pro Controller over USB',
      'Tells you which button prompts to show: Xbox, PlayStation, Switch',
      'Includes Rumble Gym, a test bench under Tools > Clutch',
    ],
    usedIn: ['lucky-line'],
    long: [
      "Clutch fills the gaps in Unity's Input System for gamepads: pads that show up as generic joysticks, or that cannot rumble. It is for developers who want every controller to behave the same way in their game. It was pulled out of a game project so every project can share the same fixes.",
    ],
  },
  {
    slug: 'gantry',
    title: 'Gantry',
    oneLiner:
      'Agentic coding control panel in the Unity Editor: Claude Code sessions, GitHub issues/PRs, MCP scoping',
    version: 'v0.31.0',
    repo: repo('Gantry'),
    media: { thumb: '/tools/gantry.webp', hero: '/tools/gantry.webp' },
    public: false,
    features: [
      'Runs Claude Code sessions inside the Unity Editor',
      'Keeps several sessions in a list, each with its own history',
      "Shows the project's GitHub issues next to the work",
      'Agents can work in their own git worktrees, then get reviewed',
    ],
    long: [
      'Gantry is a control panel for agentic coding that lives inside the Unity Editor. It is for developers who want an agent to read the code, drive the Editor and work through GitHub issues without leaving Unity. It began as a read-only GitHub panel and grew into the place where agent sessions are run and reviewed.',
    ],
  },
  {
    slug: 'mortise',
    title: 'Mortise',
    oneLiner: 'Neovim inside the Unity Editor as a real GUI client',
    version: 'v0.4.1',
    repo: repo('Mortise'),
    media: { thumb: '/tools/mortise.webp', hero: '/tools/mortise.webp' },
    public: true,
    features: [
      'Draws a real Neovim inside a Unity Editor window',
      'Double-clicking a script or console error opens the right line',
      "Saving in Neovim refreshes Unity's assets",
      'Shows file tabs, a split terminal and a Markdown preview',
    ],
    long: [
      "Mortise puts Neovim inside the Unity Editor as a proper graphical client, not a terminal emulator. It is for developers who prefer Neovim and are tired of switching to a separate application to edit a script. It registers as Unity's external script editor, so opening a file just works.",
      'It is free and open source under the MIT license. It needs Unity 6 and Neovim installed on your machine, and has only been tested on macOS so far.',
    ],
  },
  {
    slug: 'cairn',
    title: 'Cairn',
    oneLiner: 'Typed, reviewable world records: places as diffable JSON imported into assets',
    version: 'v0.2.0',
    repo: repo('Cairn'),
    media: { thumb: '/tools/cairn.webp', hero: '/tools/cairn.webp' },
    public: false,
    features: [
      'Each place is a short JSON file you write by hand',
      'Imports them into real Unity assets with checks at import',
      'Reports every malformed field by name instead of failing quietly',
      'Each project declares its own vocabulary of place types',
    ],
    long: [
      'Cairn keeps the places in a game world as typed records instead of burying them in scenes. It is for teams who want moving a location to read clearly in code review, not vanish inside a scene diff. One record can serve both as a spot on the map and as a setting within the story.',
    ],
  },
];

export const feedOrder = [
  'lucky-line',
  'chameleons',
  'riverside-potion',
  'tumbler',
  'clutch',
  'gantry',
  'mortise',
  'cairn',
];

export const companies = [
  {
    key: 'se',
    name: 'Square Enix',
    years: '2014 – now',
    title: 'Technical Game Designer, R&D',
    entries: [
      {
        title: 'Technical Game Designer, R&D',
        org: 'Square Enix',
        years: 'now',
        blurb:
          'Cloud-native projects, interactive streaming, game-design tooling, narrative systems.',
      },
      { title: 'FF7: Revelation', org: 'Dev QA', years: '2025–27' },
      {
        title: 'The Adventures of Elliot: The Millennium Tales',
        org: 'Dev QA',
        years: '2025',
      },
      {
        title: 'Triangle Strategy VR',
        org: 'Dev QA & cutscene scripting',
        years: '2024',
        blurb:
          'Kept cutscenes true to the original on new VR hardware, and re-scripted them for new systems.',
      },
      {
        title: 'Technical Game Designer',
        org: 'Foundation engine, unannounced project',
        years: '2017–21',
        blurb:
          'Bridged designers and engine developers; designed a new quest system and a multiplayer quest type.',
      },
      {
        title: "Marvel's Avengers",
        org: 'Production support',
        years: '2016–17',
        blurb:
          'Coordination between Crystal Dynamics and Square Enix Japan on the Foundation engine.',
      },
      {
        title: 'FINAL FANTASY XV',
        org: 'Production support',
        years: '2014–16',
      },
    ],
  },
  {
    key: 'pd',
    name: 'Patrion Digital',
    years: '2010 – now',
    title: 'Crafter of Ludic Artifices',
    entries: [
      {
        title: 'Crafter of Ludic Artifices',
        org: 'Independent studio',
        years: '2010–now',
        blurb: 'Technology-led game design consulting, Unity tools, and games.',
      },
      { title: 'Lucky Line', org: 'Game', years: '2026' },
      { title: 'Chameleons', org: 'Game', years: '2026' },
      {
        title: 'Unity tools (Gantry · Cairn · Clutch · Tumbler · Mortise)',
        org: 'Tools',
        years: '2026',
      },
      {
        title: 'Web3 game consulting (MetaBoy / MetaFriends · Vermin on Sol)',
        org: 'Consulting',
        years: '2021–25',
        blurb:
          'Design direction, tokenomics, integration support; two game jams for new developers.',
      },
    ],
  },
];

export const contact = {
  email: 'psd@patrion.xyz',
  groups: [
    {
      key: 'social',
      title: 'Social',
      items: [
        {
          key: 'x',
          label: 'X',
          site: 'X.com',
          handle: '@PatrionDigital',
          href: 'https://x.com/patriondigital',
        },
        {
          key: 'bluesky',
          label: 'Bluesky',
          site: 'Bluesky',
          handle: '@patrion.bsky.social',
          href: 'https://bsky.app/profile/patrion.bsky.social',
        },
        {
          key: 'linkedin',
          label: 'LinkedIn',
          site: 'LinkedIn',
          handle: 'linkedin.com/in/patricksiondavis',
          href: 'https://www.linkedin.com/in/patricksiondavis/',
        },
      ],
    },
    {
      key: 'gamesVideo',
      title: 'Games & video',
      items: [
        {
          key: 'youtube',
          label: 'YouTube',
          site: 'YouTube',
          handle: '@Patriondigital',
          href: 'https://www.youtube.com/@Patriondigital',
        },
        {
          key: 'itch',
          label: 'itch.io',
          site: 'itch.io',
          handle: 'patriondigital.itch.io',
          href: 'https://patriondigital.itch.io',
        },
      ],
    },
    {
      key: 'code',
      title: 'Code',
      items: [
        {
          key: 'github',
          label: 'GitHub',
          site: 'GitHub',
          handle: 'github.com/PatrionDigital',
          href: 'https://github.com/PatrionDigital',
        },
        {
          key: 'openupm',
          label: 'OpenUPM',
          site: 'OpenUPM',
          handle: 'com.patriondigital.*',
          href: 'https://openupm.com',
          hidden: true,
        },
      ],
    },
  ],
};
