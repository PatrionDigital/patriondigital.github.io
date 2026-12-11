// Copy for the standalone /support and /privacy pages (linked from app store
// listings, not from the main site). Plain language on purpose.


const supportEn = {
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
      link: { href: '/privacy/', label: 'Privacy policy' },
    },
  ],
};

const privacyEn = {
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

const supportJa = {
  title: 'サポート',
  lede: 'Patrion Digital のゲームとアプリに関するお問い合わせ窓口です。',
  sections: [
    {
      heading: 'お問い合わせ',
      paragraphs: [
        'お問い合わせはメールが一番早くお応えできます。不具合のご報告、ご質問、ご意見など、お気軽にお送りください。すべてのメールに担当者が目を通します。',
      ],
      email: true,
    },
    {
      heading: 'お知らせいただきたい情報',
      paragraphs: ['次の情報があると、問題の解決が早くなります。'],
      list: [
        'ゲームまたはアプリの名前',
        'お使いの端末とOSのバージョン(例:iPhone 15、iOS 19)',
        '何が起きたか、本来どうなるはずだったか',
        '可能であれば、スクリーンショットや画面収録',
      ],
    },
    {
      heading: '返金・購入について',
      paragraphs: [
        'App Store または Google Play での購入は、Apple または Google が取り扱っています。返金をご希望の場合は、ご購入いただいたストアにお申し込みください。購入した内容が正しく使えないなどの問題については、こちらにもお気軽にメールでご相談ください。',
      ],
    },
    {
      heading: 'プライバシー',
      paragraphs: ['個人情報は一切収集していません。詳しくはプライバシーポリシーをご覧ください。'],
      link: { href: '/privacy/', label: 'プライバシーポリシー' },
    },
  ],
};

const privacyJa = {
  title: 'プライバシーポリシー',
  lede: '要点:ゲームとアプリの改善のため、匿名の利用状況データを収集しています。個人情報は収集しておらず、第三者への共有や販売も一切行いません。',
  sections: [
    {
      heading: '運営者について',
      paragraphs: [
        '本ポリシーは、Patrion Digital(以下「当方」)が提供するゲーム・アプリ、および本ウェブサイトに適用されます。以下「当方のアプリ」とは、これらすべてを指します。',
      ],
    },
    {
      heading: '収集する情報',
      paragraphs: [
        '当方のアプリは、2種類の匿名データを収集します。利用データ:どの画面が開かれたか、セッションの長さ、どの機能が使われたか。診断データ:クラッシュレポートやパフォーマンスに関するデータ。これにより、うまく動いている点、分かりにくい点、不具合のある点を把握しています。',
        'これらのデータがお客様個人と結び付けられることはありません。氏名、メールアドレス、連絡先、正確な位置情報、広告識別子、アカウント情報は含まれず、データから個人を特定しようとすることもありません。',
      ],
    },
    {
      heading: '収集しない情報',
      paragraphs: [
        '当方は個人情報を収集しません。当方のアプリでアカウントを作成していただく必要はなく、氏名、メールアドレス、電話番号、写真、連絡先、位置情報を集めることもありません。',
        'サポートのためにメールをお送りいただいた場合は、メールアドレスとご記入内容を受け取ります。これらは返信のためだけに使用し、利用状況データと結び付けることはありません。',
      ],
    },
    {
      heading: '情報の利用目的',
      paragraphs: [
        '匿名の利用状況データは、アプリの使われ方の把握、不具合の修正、改善点の検討のためだけに使用します。',
      ],
      list: [
        '他社のアプリやウェブサイトをまたいでお客様を追跡(トラッキング)するために使用することはありません。',
        '当方または他社の広告・マーケティングに使用することはありません。',
        '他の情報源のデータと組み合わせたり、個人のプロフィールを作成したりすることはありません。',
      ],
    },
    {
      heading: '第三者への提供',
      paragraphs: [
        '当方は個人情報を保有していないため、お客様について共有できる情報はありません。第三者、広告事業者、データブローカーにデータを販売、貸与、交換することはなく、今後もありません。',
        '匿名データの受信に分析サービスやクラッシュレポートサービスを利用する場合、そのサービスは当方のためだけにデータを取り扱い、独自の目的に使用することはできません。',
      ],
    },
    {
      heading: 'アプリストアとプラットフォーム',
      paragraphs: [
        '当方のアプリをダウンロードまたは購入される際は、ご利用のストア(App Store や Google Play など)が、各社のプライバシーポリシーに基づいて取引を取り扱います。当方がストアからお支払い情報や個人情報を受け取ることはありません。',
      ],
    },
    {
      heading: 'お子様のプライバシー',
      paragraphs: [
        '当方のアプリは、13歳未満のお子様を含め、どなたからも個人情報を意図的に収集することはありません。',
      ],
    },
    {
      heading: '本ポリシーの変更',
      paragraphs: [
        '本ポリシーを変更する場合は、このページと下記の日付を更新します。新たな情報を収集することになった場合は、事前にこのページでお知らせします。',
      ],
    },
    {
      heading: 'お問い合わせ',
      paragraphs: ['本ポリシーやプライバシーに関するご質問は、お気軽にお寄せください。'],
      email: true,
    },
  ],
};

export const LANGS = [
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'ja', flag: '🇯🇵', label: '日本語' },
];

// Page chrome that changes with the language.
export const ui = {
  en: { lastUpdated: 'Last updated December 11, 2026', language: 'Language', site: 'Patrion Digital' },
  ja: { lastUpdated: '最終更新日:2026年12月11日', language: '言語', site: 'Patrion Digital' },
};

export const support = { en: supportEn, ja: supportJa };
export const privacy = { en: privacyEn, ja: privacyJa };
