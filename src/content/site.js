// Hand-edited content. Empty copy fields are hidden by the UI; never put bracketed placeholders here.

export const intro = {
  lines: ['Technical game designer in Tokyo.', 'Twelve years at Square Enix.'],
  availability: 'Open to consulting and part-time remote work.',
};

export const games = [
  {
    slug: 'lucky-line',
    title: 'Lucky Line',
    year: 2026,
    builtWith: ['clutch', 'tumbler'],
  },
  {
    slug: 'chameleons',
    title: 'Chameleons',
    year: 2026,
  },
];

const repo = (name) => `https://github.com/PatrionDigital/${name}`;

export const tools = [
  {
    slug: 'tumbler',
    title: 'Tumbler',
    oneLiner: 'Juice for Unity; first feature NumberFlow, rolling digits for TextMeshPro',
    version: 'v0.1.0',
    repo: repo('Tumbler'),
    public: false,
    features: [],
    usedIn: ['lucky-line'],
    long: [],
  },
  {
    slug: 'clutch',
    title: 'Clutch',
    oneLiner:
      'Gamepad support beyond the Input System: Stadia as a real Gamepad with rumble, pad families for prompts, Rumble Gym',
    version: 'v0.2.2',
    repo: repo('Clutch'),
    public: false,
    features: [],
    usedIn: ['lucky-line'],
    long: [],
  },
  {
    slug: 'gantry',
    title: 'Gantry',
    oneLiner:
      'Agentic coding control panel in the Unity Editor: Claude Code sessions, GitHub issues/PRs, MCP scoping',
    version: 'v0.31.0',
    repo: repo('Gantry'),
    public: false,
    features: [],
    long: [],
  },
  {
    slug: 'mortise',
    title: 'Mortise',
    oneLiner: 'Neovim inside the Unity Editor as a real GUI client',
    version: 'v0.4.0',
    repo: repo('Mortise'),
    public: false,
    features: [],
    long: [],
  },
  {
    slug: 'cairn',
    title: 'Cairn',
    oneLiner: 'Typed, reviewable world records: places as diffable JSON imported into assets',
    version: 'v0.2.0',
    repo: repo('Cairn'),
    public: false,
    features: [],
    long: [],
  },
];

export const feedOrder = [
  'lucky-line',
  'tumbler',
  'chameleons',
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
      { title: 'The Adventures of Elliot: The Millennium Tales', org: 'Dev QA', years: '2025' },
      {
        title: 'Triangle Strategy VR',
        org: 'Dev QA & cutscene scripting',
        years: '2024',
        blurb:
          'Kept cutscenes true to the original on new VR hardware, and re-scripted them for new systems.',
      },
      {
        title: 'Foundation engine, unannounced project',
        org: 'Technical Game Designer',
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
      { title: 'FINAL FANTASY XV', org: 'Production support', years: '2014–16' },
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
        { key: 'x', label: 'X', site: 'X.com', handle: '@PatrionDigital', href: 'https://x.com/patriondigital' },
        { key: 'bluesky', label: 'Bluesky', site: 'Bluesky', handle: '@patrion.bsky.social', href: 'https://bsky.app/profile/patrion.bsky.social' },
        { key: 'linkedin', label: 'LinkedIn', site: 'LinkedIn', handle: 'linkedin.com/in/patricksiondavis', href: 'https://www.linkedin.com/in/patricksiondavis/' },
      ],
    },
    {
      key: 'gamesVideo',
      title: 'Games & video',
      items: [
        { key: 'youtube', label: 'YouTube', site: 'YouTube', handle: '@Patriondigital', href: 'https://www.youtube.com/@Patriondigital' },
        { key: 'itch', label: 'itch.io', site: 'itch.io', handle: 'patriondigital.itch.io', href: 'https://patriondigital.itch.io' },
      ],
    },
    {
      key: 'code',
      title: 'Code',
      items: [
        { key: 'github', label: 'GitHub', site: 'GitHub', handle: 'github.com/PatrionDigital', href: 'https://github.com/PatrionDigital' },
        { key: 'openupm', label: 'OpenUPM', site: 'OpenUPM', handle: 'com.patriondigital.*', href: 'https://openupm.com', hidden: true },
      ],
    },
  ],
};
