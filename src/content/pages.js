// Copy for the standalone /support and /privacy pages (linked from app store
// listings, not from the main site). Plain language on purpose.

export const LAST_UPDATED = 'December 11, 2026';

export const support = {
  title: 'Support',
  lede: 'Help for games and apps made by Patrion Digital.',
  sections: [
    {
      heading: 'Get in touch',
      paragraphs: [
        'The fastest way to get help is email. Whether something is broken, you have a question, or you just want to share an idea, write to us and a real person will read it.',
      ],
      email: true,
    },
    {
      heading: 'What to include',
      paragraphs: ['A few details help us sort out a problem quickly:'],
      list: [
        'The name of the game or app',
        'Your device and its system version (for example, iPhone 15, iOS 19)',
        'What happened, and what you expected to happen',
        'A screenshot or screen recording, if you can',
      ],
    },
    {
      heading: 'Refunds and purchases',
      paragraphs: [
        'Purchases made through the App Store or Google Play are handled by Apple or Google. To ask for a refund, use the store you bought from. We can still help with any problem using what you bought, so feel free to email us too.',
      ],
    },
    {
      heading: 'Privacy',
      paragraphs: ['We collect no personal information. Read the details in our privacy policy.'],
      link: { href: '/privacy', label: 'Privacy policy' },
    },
  ],
};

export const privacy = {
  title: 'Privacy policy',
  lede: 'The short version: we collect anonymous usage analytics to make our games and apps better. We do not collect personal information, and we do not share or sell anything with anyone.',
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        'This policy covers the games and apps published by Patrion Digital ("we", "us"), and this website. When we say "our apps" below, we mean all of them.',
      ],
    },
    {
      heading: 'What we collect',
      paragraphs: [
        'Our apps collect anonymous analytics of two kinds. Usage data: which screens are opened, how long a session lasts, and which features get used. Diagnostics: crash reports and performance data. This tells us what works, what is confusing and what is broken.',
        'This data is not linked to you. It does not include your name, email address, contacts, precise location, advertising identifier, or any account details, and we do not try to work out who you are from it.',
      ],
    },
    {
      heading: 'What we do not collect',
      paragraphs: [
        'We do not collect personal information. Our apps do not ask you to create an account with us, and we do not gather names, email addresses, phone numbers, photos, contacts or location.',
        'If you choose to email us for support, we will have your email address and whatever you write. We use it only to reply to you, and it is never added to our analytics.',
      ],
    },
    {
      heading: 'How we use it',
      paragraphs: [
        'We use anonymous analytics only to understand how our apps are used, fix bugs, and decide what to improve.',
      ],
      list: [
        'We do not use it to track you across other companies\' apps or websites.',
        'We do not use it for advertising or marketing, ours or anyone else\'s.',
        'We do not combine it with data from other sources, and we do not build profiles of anyone.',
      ],
    },
    {
      heading: 'Sharing',
      paragraphs: [
        'Since we hold no personal information, there is nothing about you for us to share. We do not sell, rent or trade data with third parties, advertisers or data brokers, and we never will.',
        'If we use an analytics or crash-reporting service to receive this anonymous data, that service handles it on our behalf only and may not use it for its own purposes.',
      ],
    },
    {
      heading: 'App stores and platforms',
      paragraphs: [
        'When you download or buy one of our apps, the store you use (such as the App Store or Google Play) handles that transaction under its own privacy policy. We do not receive your payment details or personal information from them.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'Our apps do not knowingly collect personal information from anyone, including children under 13.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'If this policy changes, we will update this page and the date below. If we ever start collecting something new, we will say so here first.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: ['Questions about this policy or your privacy are welcome.'],
      email: true,
    },
  ],
};
