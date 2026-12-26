// Copy for the standalone /support and /privacy pages (linked from app store
// listings, not from the main site). Paragraphs and list items may hold
// Markdown-style links: [text](url). Internal links keep the page language.

const privacyEn = {
  title: 'Privacy policy',
  intro: [
    'Riverside Potion for iPhone, by Patrion Digital. Effective December 26, 2026.',
    'We do not collect your name, email or game progress. The game shows ads from Google AdMob, and Google collects some data from your iPhone to show and measure them.',
  ],
  sections: [
    {
      heading: 'What stays on your iPhone',
      paragraphs: [
        'The game saves your progress, your settings and your playing time in a file on your iPhone. We never receive it. If you back up your iPhone, Apple or your computer may keep a copy as part of that backup. Deleting the game deletes the file from your iPhone.',
      ],
    },
    {
      heading: 'What Google collects for ads',
      paragraphs: ['When the game loads or shows an ad, Google may collect:'],
      list: [
        'your IP address, which gives a rough location such as your city',
        'identifiers for your device or for the game on it',
        'which ads you saw and tapped',
        'how you use the game, such as when it is opened',
        'crash logs and performance data, such as launch time',
      ],
      after: [
        'Google uses this data to choose and show ads, limit how often you see the same one, measure results, prevent fraud and improve its service. Google may share it with other companies that take part in showing ads.',
        'We ask Google only for ads that are not based on your past activity. We receive reports with totals, not information about you.',
        'Google handles this data under its own [privacy policy](https://policies.google.com/privacy), which also says how long it keeps data and how to ask for its deletion. It explains here [how it uses data from apps that show its ads](https://policies.google.com/technologies/partner-sites).',
      ],
    },
    {
      heading: 'Your choices',
      list: [
        'In the European Economic Area, the United Kingdom and Switzerland, the game asks for your consent before it loads ads. To change your answer, open settings in the game and tap Ad choices.',
        'You never have to watch the ads in the shop. They play only when you tap them.',
        'The game also works without an internet connection, and no new ads load while you are offline.',
        'Deleting the game stops all data collection by it.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Depending on where you live, you may have the right to see, correct or delete your personal data, to object to its use, to withdraw consent, and to complain to your data protection authority. We hold no data about you from the game, but you can write to us and we will help you reach the right place. For the data Google holds, use the links above. Google may process data outside your country.',
      ],
    },
    {
      heading: 'What Apple may share with us',
      paragraphs: [
        'If you have chosen in your iPhone settings to share analytics with app developers, Apple may send us crash reports and usage figures. They do not tell us who you are. You can turn this off in Settings, under Privacy & Security, then Analytics & Improvements. Apple handles this data under its own privacy policy.',
      ],
    },
    {
      heading: 'Our website',
      paragraphs: [
        'The privacy policy link in the game opens this page in your browser. Our web host may record standard technical details of the visit, such as your IP address, to run and protect the site.',
      ],
    },
    {
      heading: 'If you write to us',
      paragraphs: [
        'If you email us, we receive your address and whatever you write. We use them only to answer you, and we delete them if you ask.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        "The game is made for a general audience and is not directed at children. We ask Google for ads rated suitable for all ages. If you are a parent and have a question about your child's data, please write to us.",
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'If a later version of the game handles data differently, we will update this page and its date before that version is released.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        'Patrion Digital, [support@patrion.xyz](mailto:support@patrion.xyz)',
        '[Riverside Potion support](/support/)',
      ],
    },
  ],
};

const supportEn = {
  title: 'Riverside Potion',
  intro: [
    'A cozy potion game for iPhone. Read an order, mix the ingredients and serve the animals of the riverside.',
    'Need help or found a bug? Email [support@patrion.xyz](mailto:support@patrion.xyz). Your iPhone model and iOS version help us find the problem.',
  ],
  sections: [
    {
      heading: 'How do I make a perfect potion?',
      paragraphs: [
        'Each order asks for traits such as Warm or Sweet, with dots for how much. Pick ingredients whose dots add up to exactly that, then press and hold to blend.',
      ],
    },
    {
      heading: 'Can I lose?',
      paragraphs: [
        'No. A blend that is not quite right still earns coins, and the next customer is on the way.',
      ],
    },
    {
      heading: 'When do ads appear?',
      paragraphs: [
        'A full-screen ad can appear only between two game days, never while you are serving a customer. The first comes after at least ten minutes of play, and later ones at least six minutes apart.',
      ],
    },
    {
      heading: 'What do the golden ladle and firefly jar do?',
      paragraphs: [
        'The golden ladle makes every order pay double the next day. The firefly jar holds three fireflies, and each one finds a perfect blend. Look for them in the shop from day 2. The first of each is free, and you can watch an ad to get another. You can finish everything without them.',
      ],
    },
    {
      heading: 'Why is there no ad to watch in the shop?',
      paragraphs: [
        'Ads need an internet connection, and sometimes none is available. Try again after the next day.',
      ],
    },
    {
      heading: 'How do I change my ad consent?',
      paragraphs: ['Where the law asks for it, settings has an Ad choices button.'],
    },
    {
      heading: 'Where is my progress saved?',
      paragraphs: [
        'On your iPhone. Deleting the game deletes your progress, and it does not sync between devices.',
      ],
    },
    {
      heading: 'How do I turn off sound or vibration?',
      paragraphs: ['Tap the settings button at the top right of the counter.'],
    },
  ],
  outro: ['[Privacy policy](/privacy/)'],
};

const privacyJa = {
  title: 'プライバシーポリシー',
  intro: [
    'iPhone 版『Riverside Potion』(提供:Patrion Digital)。2026年12月26日施行。',
    '当方は、お客様の氏名、メールアドレス、ゲームの進行状況を収集しません。本ゲームは Google AdMob の広告を表示し、Google は広告の表示と効果測定のために、お使いの iPhone から一部のデータを収集します。',
  ],
  sections: [
    {
      heading: 'iPhone に保存される情報',
      paragraphs: [
        '本ゲームは、進行状況、設定、プレイ時間を iPhone 内のファイルに保存します。当方がこのファイルを受け取ることはありません。iPhone をバックアップしている場合、そのバックアップの一部として Apple またはお使いのコンピュータにコピーが残ることがあります。ゲームを削除すると、iPhone からこのファイルも削除されます。',
      ],
    },
    {
      heading: 'Google が広告のために収集する情報',
      paragraphs: ['本ゲームが広告を読み込む、または表示する際に、Google は次の情報を収集することがあります。'],
      list: [
        'IP アドレス(市区町村程度のおおよその位置がわかります)',
        'お使いの端末、または端末上の本ゲームを識別する ID',
        '表示された広告と、タップした広告',
        'ゲームの利用状況(起動した時刻など)',
        'クラッシュログやパフォーマンスデータ(起動にかかった時間など)',
      ],
      after: [
        'Google はこれらのデータを、広告の選択と表示、同じ広告が表示される回数の制限、効果測定、不正防止、サービスの改善のために使用します。Google は、広告の表示に関わる他の企業とデータを共有することがあります。',
        '当方は Google に対し、過去の行動に基づかない広告のみを依頼しています。当方が受け取るのは合計値のレポートのみで、お客様個人に関する情報は受け取りません。',
        'Google はこれらのデータを自社の[プライバシーポリシー](https://policies.google.com/privacy?hl=ja)に基づいて取り扱います。データの保存期間や削除の依頼方法もそちらに記載されています。また、[Google の広告を表示するアプリから得たデータの使い方](https://policies.google.com/technologies/partner-sites?hl=ja)も説明しています。',
      ],
    },
    {
      heading: 'お客様が選べること',
      list: [
        '欧州経済領域(EEA)、英国、スイスでは、本ゲームは広告を読み込む前に同意を求めます。回答を変更するには、ゲーム内の設定を開き、「広告の選択」をタップしてください。',
        'ショップの広告を見る必要はありません。広告はタップしたときにだけ再生されます。',
        '本ゲームはインターネットに接続していなくても遊べます。オフラインの間は新しい広告は読み込まれません。',
        'ゲームを削除すると、本ゲームによるデータ収集はすべて停止します。',
      ],
    },
    {
      heading: 'お客様の権利',
      paragraphs: [
        'お住まいの地域によっては、ご自身の個人データの開示、訂正、削除を求める権利、利用に異議を唱える権利、同意を撤回する権利、データ保護当局に苦情を申し立てる権利がある場合があります。当方は本ゲームを通じてお客様のデータを保有していませんが、ご連絡いただければ適切な窓口へのご案内をお手伝いします。Google が保有するデータについては、上記のリンクをご利用ください。Google はお住まいの国以外でデータを処理することがあります。',
      ],
    },
    {
      heading: 'Apple から当方に共有される情報',
      paragraphs: [
        'iPhone の設定で App デベロッパとの解析データの共有を選んでいる場合、Apple から当方にクラッシュレポートや利用状況の数値が送られることがあります。これらからお客様が誰であるかはわかりません。この共有は「設定」>「プライバシーとセキュリティ」>「解析および改善」でオフにできます。Apple はこれらのデータを自社のプライバシーポリシーに基づいて取り扱います。',
      ],
    },
    {
      heading: '当方のウェブサイト',
      paragraphs: [
        'ゲーム内のプライバシーポリシーのリンクを開くと、ブラウザでこのページが表示されます。当方のウェブホストは、サイトの運営と保護のために、IP アドレスなど、アクセスに関する一般的な技術情報を記録することがあります。',
      ],
    },
    {
      heading: 'お問い合わせいただいた場合',
      paragraphs: [
        'メールをお送りいただいた場合、当方はメールアドレスとご記入内容を受け取ります。これらはご返信のためだけに使用し、ご希望があれば削除します。',
      ],
    },
    {
      heading: 'お子様について',
      paragraphs: [
        '本ゲームは一般向けに作られており、お子様を対象としたものではありません。当方は Google に対し、全年齢向けに分類された広告を依頼しています。保護者の方で、お子様のデータについてご質問がある場合は、当方までご連絡ください。',
      ],
    },
    {
      heading: '変更について',
      paragraphs: [
        '今後のバージョンでデータの取り扱いが変わる場合は、そのバージョンの公開前に、このページと日付を更新します。',
      ],
    },
    {
      heading: 'お問い合わせ',
      paragraphs: [
        'Patrion Digital、[support@patrion.xyz](mailto:support@patrion.xyz)',
        '[Riverside Potion サポート](/support/)',
      ],
    },
  ],
};

const supportJa = {
  title: 'Riverside Potion',
  intro: [
    'iPhone 向けの、のんびり遊べるポーション作りゲームです。注文を読んで材料を混ぜ、川辺の動物たちにお出ししましょう。',
    'お困りのことや不具合がありましたら、[support@patrion.xyz](mailto:support@patrion.xyz) までメールでご連絡ください。お使いの iPhone の機種と iOS のバージョンをお知らせいただくと、原因の特定に役立ちます。',
  ],
  sections: [
    {
      heading: '完璧なポーションを作るには?',
      paragraphs: [
        '注文ごとに「あたたかい」「あまい」などの特徴と、その量を表す点が示されます。点の合計がちょうどその数になるように材料を選び、長押しして混ぜましょう。',
      ],
    },
    {
      heading: 'ゲームオーバーはありますか?',
      paragraphs: [
        'ありません。少し違う調合でもコインはもらえますし、次のお客さんもすぐにやってきます。',
      ],
    },
    {
      heading: '広告はいつ表示されますか?',
      paragraphs: [
        '全画面広告が表示されるのは、ゲーム内の1日と次の1日の間だけで、お客さんの対応中には表示されません。最初の広告は少なくとも10分プレイした後、その後は少なくとも6分の間隔をあけて表示されます。',
      ],
    },
    {
      heading: '金のおたまとホタルのびんの効果は?',
      paragraphs: [
        '金のおたまを使うと、次の日はすべての注文の報酬が2倍になります。ホタルのびんには3匹のホタルが入っていて、1匹ごとに完璧な調合を見つけてくれます。どちらも2日目からショップに並びます。それぞれ最初の1つは無料で、広告を見るともう1つもらえます。どちらを使わなくても、最後まで遊べます。',
      ],
    },
    {
      heading: 'ショップに広告を見るボタンがないのはなぜ?',
      paragraphs: [
        '広告にはインターネット接続が必要で、つながらないことがあります。次の日になってからもう一度お試しください。',
      ],
    },
    {
      heading: '広告の同意を変更するには?',
      paragraphs: ['法律で求められている地域では、設定に「広告の選択」ボタンがあります。'],
    },
    {
      heading: '進行状況はどこに保存されますか?',
      paragraphs: [
        'お使いの iPhone に保存されます。ゲームを削除すると進行状況も削除されます。端末間での同期はできません。',
      ],
    },
    {
      heading: '音や振動をオフにするには?',
      paragraphs: ['カウンターの右上にある設定ボタンをタップしてください。'],
    },
  ],
  outro: ['[プライバシーポリシー](/privacy/)'],
};

export const LANGS = [
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'ja', flag: '🇯🇵', label: '日本語' },
];

// Page chrome that changes with the language.
export const ui = {
  en: { language: 'Language', site: 'Patrion Digital' },
  ja: { language: '言語', site: 'Patrion Digital' },
};

export const support = { en: supportEn, ja: supportJa };
export const privacy = { en: privacyEn, ja: privacyJa };
