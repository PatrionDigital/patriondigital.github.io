// Copy for the standalone /support and /privacy pages (linked from app store
// listings, not from the main site). They cover every Patrion Digital game,
// so no single game is named. Paragraphs and list items may hold **bold** and
// Markdown-style links: [text](url). Internal links keep the page language.

import { privacyFr, supportFr } from './pages.fr.js';
import { privacyEs, supportEs } from './pages.es.js';
import { privacyPt, supportPt } from './pages.pt.js';

const privacyEn = {
  title: 'Privacy policy',
  intro: [
    'This policy covers the games published by Patrion Digital and this website. Effective December 27, 2026.',
    'Some of our games show ads and some do not. A game’s store page says whether it contains ads.',
  ],
  sections: [
    {
      heading: 'What stays on your device',
      paragraphs: [
        'Our games may save your progress and settings on your device. If you back up your device, Apple, Google or your computer may keep a copy as part of that backup. Deleting a game deletes what it saved on that device.',
      ],
    },
    {
      heading: 'Ads in our games',
      paragraphs: [
        'Games that show ads use Unity’s ad services: Unity Ads and, in some games, Unity LevelPlay, which includes ironSource technology. When one of these games starts them or shows an ad, Unity may collect:',
      ],
      list: [
        'your IP address, which shows the country you are in',
        'identifiers for your device or for the game on it, including your device’s advertising ID if your settings allow it',
        'which ads you saw and tapped, and purchases connected with ads or made in the game',
        'how you use the game, such as when you play and for how long',
        'details about your device, such as its model, language, screen size and connection type',
        'performance data, such as how fast ads load',
      ],
      after: [
        'Unity uses this data to choose and show ads, measure results, prevent fraud and improve its service. Depending on your choices, ads may be personalized. Unity shares data, including the advertising ID, with advertising partners. Some laws, such as California’s, may call this “selling” or “sharing” personal information.',
        'Unity is responsible for how it handles this data. Its [privacy policy for players](https://unity.com/legal/game-player-app-user-privacy-policy) lists its partners and explains how long it keeps data. Unity may process data outside your country.',
      ],
    },
    {
      heading: 'Your choices about ads',
      list: [
        '**Consent:** where the law requires it, such as in the European Economic Area, the United Kingdom and Switzerland, you see personalized ads only if you agree to them. Otherwise you still see ads, but they are not personalized.',
        '**On an ad:** tap the Unity Data Privacy icon to turn off personalized ads, see the data Unity collected, or ask Unity to delete it. If a game has its own ad choices in its settings, you can use those too.',
        '**On iPhone and iPad:** a game can use your advertising ID only if you allow tracking when Apple’s prompt asks. You can change this in Settings, under Privacy & Security, then Tracking.',
        '**On Android:** you can delete your advertising ID in your device’s privacy settings.',
      ],
      after: [
        'Deleting a game stops all data collection by it, but does not delete data that was already sent.',
      ],
    },
    {
      heading: 'How you play',
      paragraphs: [
        'Some of our games ask whether we may collect data about how you play. If you agree, we use it to understand how far players get and to decide what to improve or add. If you don’t agree, nothing is collected for this purpose and the game works the same.',
        'If you agree, we collect:',
      ],
      list: [
        'your progress and activity in the game, such as days played, time played, items bought and ads watched, including totals from before you agreed',
        'an ID for the game on your device, and an ID that your device gives to our games',
        'your IP address, which shows the country you are in',
        'details about your device, such as its model, system version, language, screen, memory, battery level and volume',
      ],
      after: [
        'Unity Analytics collects and stores this data for us, and may process it outside your country. Unity keeps personal data from this service for 13 months by default.',
        'You can change your mind at any time in the game’s settings. When you switch this off, the game stops collecting the data and asks Unity to delete what it has. Do this before you delete the game, because afterwards the game can’t send that request. You can also write to [support@patrion.xyz](mailto:support@patrion.xyz).',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Depending on where you live, you may have the right to see, correct or delete your personal data, to object to its use, to withdraw consent, and to complain to your data protection authority. For data from ads, use the Data Privacy icon on an ad or write to [DPO@unity3d.com](mailto:DPO@unity3d.com). For anything else, write to [support@patrion.xyz](mailto:support@patrion.xyz).',
      ],
    },
    {
      heading: 'What Apple may share with us',
      paragraphs: [
        'If you have chosen in your iPhone settings to share analytics with app developers, Apple may send us crash reports and usage figures. They do not tell us who you are. You can turn this off in Settings, under Privacy & Security, then Analytics & Improvements. Apple handles this data under its own privacy policy.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'Our games are made for a general audience and are not directed at children. If you are a parent and have a question about your child’s data, please write to us.',
      ],
    },
    {
      heading: 'Our website',
      paragraphs: [
        'The privacy policy link in our games opens this page in your browser. Our web host may record standard technical details of the visit, such as your IP address, to run and protect the site.',
      ],
    },
    {
      heading: 'If you write to us',
      paragraphs: [
        'If you email us, we receive your address and whatever you write. We use them only to answer you, and we delete them if you ask.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'If a game starts to handle data differently, we will update this page and its date before that version is released.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: ['Patrion Digital, [support@patrion.xyz](mailto:support@patrion.xyz)', '[Support](/support/)'],
    },
  ],
};

const supportEn = {
  title: 'Help with our games',
  intro: [
    'Need help or found a bug? Email [support@patrion.xyz](mailto:support@patrion.xyz) with the name of the game, your device model and its system version. That helps us find the problem.',
  ],
  sections: [
    {
      heading: 'Where is my progress saved?',
      paragraphs: [
        'Unless the game says otherwise, on your device. Deleting the game then deletes your progress, and it does not sync between devices.',
      ],
    },
    {
      heading: 'Why do I see ads?',
      paragraphs: ['Ads pay for some of our games. A game’s store page says whether it contains ads.'],
    },
    {
      heading: 'Why is there no ad to watch for a reward?',
      paragraphs: [
        'Ads need an internet connection, and sometimes none is available. Please try again later.',
      ],
    },
    {
      heading: 'I watched an ad but got no reward. What can I do?',
      paragraphs: [
        'Rewards are given only when an ad has played for long enough. If yours did and the reward is missing, email us with the name of the game and about when it happened.',
      ],
    },
    {
      heading: 'How do I turn off personalized ads?',
      paragraphs: [
        'Tap the Unity Data Privacy icon on an ad. If the game has ad choices in its settings, you can also use those.',
      ],
    },
    {
      heading: 'Can I stop sharing how I play?',
      paragraphs: [
        'Yes. If the game collects this data, its settings have a switch for it. Switching it off also asks for the data to be deleted, so do this before you delete the game.',
      ],
    },
    {
      heading: 'How do I turn off sound or vibration?',
      paragraphs: ['Look in the game’s settings.'],
    },
  ],
  outro: ['[Privacy policy](/privacy/)'],
};

const privacyJa = {
  title: 'プライバシーポリシー',
  intro: [
    '本ポリシーは、Patrion Digital が提供するゲームと本ウェブサイトに適用されます。2026年12月27日施行。',
    '当方のゲームには、広告を表示するものと表示しないものがあります。広告の有無は、各ゲームのストアページに記載されています。',
  ],
  sections: [
    {
      heading: '端末に保存される情報',
      paragraphs: [
        '当方のゲームは、進行状況や設定をお使いの端末に保存することがあります。端末をバックアップしている場合、そのバックアップの一部として Apple、Google、またはお使いのコンピュータにコピーが残ることがあります。ゲームを削除すると、そのゲームが端末に保存した内容も削除されます。',
      ],
    },
    {
      heading: 'ゲーム内の広告',
      paragraphs: [
        '広告を表示するゲームは、Unity の広告サービスを利用しています。Unity Ads と、一部のゲームでは ironSource の技術を含む Unity LevelPlay です。これらのゲームが広告サービスを開始する際や広告を表示する際に、Unity は次の情報を収集することがあります。',
      ],
      list: [
        'IP アドレス(お客様がいる国がわかります)',
        'お使いの端末、または端末上のゲームを識別する ID(設定で許可されている場合は、端末の広告 ID を含みます)',
        '表示された広告とタップした広告、および広告に関連する購入やゲーム内での購入',
        'ゲームの利用状況(いつ、どのくらいの時間遊んだかなど)',
        'お使いの端末の詳細(機種、言語、画面サイズ、接続の種類など)',
        'パフォーマンスデータ(広告の読み込み速度など)',
      ],
      after: [
        'Unity はこれらのデータを、広告の選択と表示、効果測定、不正防止、サービスの改善のために使用します。お客様の選択によっては、広告がパーソナライズされることがあります。Unity は、広告 ID を含むデータを広告パートナーと共有します。カリフォルニア州法など一部の法律では、これを個人情報の「販売」または「共有」と呼ぶことがあります。',
        'これらのデータの取り扱いについては Unity が責任を負います。Unity の[プレイヤー向けプライバシーポリシー](https://unity.com/ja/legal/game-player-and-app-user-privacy-policy)に、パートナーの一覧とデータの保存期間が記載されています。Unity はお住まいの国以外でデータを処理することがあります。',
      ],
    },
    {
      heading: '広告に関するお客様の選択',
      list: [
        '**同意:** 欧州経済領域(EEA)、英国、スイスなど、法律で求められている地域では、同意した場合にのみパーソナライズ広告が表示されます。同意しない場合も広告は表示されますが、パーソナライズされません。',
        '**広告上で:** Unity のデータプライバシーアイコンをタップすると、パーソナライズ広告をオフにしたり、Unity が収集したデータを確認したり、削除を依頼したりできます。ゲームの設定に広告に関する項目がある場合は、そちらも利用できます。',
        '**iPhone と iPad:** Apple の確認画面でトラッキングを許可した場合にのみ、ゲームは広告 ID を使用できます。この設定は「設定」>「プライバシーとセキュリティ」>「トラッキング」で変更できます。',
        '**Android:** 端末のプライバシー設定で広告 ID を削除できます。',
      ],
      after: [
        'ゲームを削除すると、そのゲームによるデータ収集はすべて停止しますが、すでに送信されたデータは削除されません。',
      ],
    },
    {
      heading: 'プレイに関するデータ',
      paragraphs: [
        '当方のゲームの中には、プレイに関するデータの収集に同意するかどうかをお尋ねするものがあります。同意いただいた場合、プレイヤーがどこまで進んでいるかを把握し、改善や追加の内容を決めるために使用します。同意いただかない場合、この目的でのデータ収集は一切行われず、ゲームはそのまま同じように遊べます。',
        '同意いただいた場合、次の情報を収集します。',
      ],
      list: [
        'ゲーム内の進行状況と行動(プレイした日数、プレイ時間、購入したアイテム、視聴した広告など。同意前の合計値も含みます)',
        '端末上のゲームの ID と、端末が当方のゲームに割り当てる ID',
        'IP アドレス(お客様がいる国がわかります)',
        'お使いの端末の詳細(機種、OS のバージョン、言語、画面、メモリ、バッテリー残量、音量など)',
      ],
      after: [
        'これらのデータは Unity Analytics が当方に代わって収集・保存し、お住まいの国以外で処理することがあります。Unity は、このサービスの個人データを初期設定で13か月間保存します。',
        'ゲームの設定で、いつでも選択を変更できます。オフにすると、ゲームはデータの収集を停止し、保存済みのデータの削除を Unity に依頼します。ゲームを削除するとこの依頼を送れなくなるため、削除する前にオフにしてください。[support@patrion.xyz](mailto:support@patrion.xyz) までご連絡いただくこともできます。',
      ],
    },
    {
      heading: 'お客様の権利',
      paragraphs: [
        'お住まいの地域によっては、ご自身の個人データの開示、訂正、削除を求める権利、利用に異議を唱える権利、同意を撤回する権利、データ保護当局に苦情を申し立てる権利がある場合があります。広告に関するデータについては、広告上のデータプライバシーアイコンを使うか、[DPO@unity3d.com](mailto:DPO@unity3d.com) までご連絡ください。それ以外については、[support@patrion.xyz](mailto:support@patrion.xyz) までご連絡ください。',
      ],
    },
    {
      heading: 'Apple から当方に共有される情報',
      paragraphs: [
        'iPhone の設定で App デベロッパとの解析データの共有を選んでいる場合、Apple から当方にクラッシュレポートや利用状況の数値が送られることがあります。これらからお客様が誰であるかはわかりません。この共有は「設定」>「プライバシーとセキュリティ」>「解析および改善」でオフにできます。Apple はこれらのデータを自社のプライバシーポリシーに基づいて取り扱います。',
      ],
    },
    {
      heading: 'お子様について',
      paragraphs: [
        '当方のゲームは一般向けに作られており、お子様を対象としたものではありません。保護者の方で、お子様のデータについてご質問がある場合は、当方までご連絡ください。',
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
      heading: '変更について',
      paragraphs: [
        'ゲームでのデータの取り扱いが変わる場合は、そのバージョンの公開前に、このページと日付を更新します。',
      ],
    },
    {
      heading: 'お問い合わせ',
      paragraphs: ['Patrion Digital、[support@patrion.xyz](mailto:support@patrion.xyz)', '[サポート](/support/)'],
    },
  ],
};

const supportJa = {
  title: 'ゲームのサポート',
  intro: [
    'お困りのことや不具合がありましたら、ゲームの名前、お使いの端末の機種と OS のバージョンを添えて、[support@patrion.xyz](mailto:support@patrion.xyz) までメールでご連絡ください。原因の特定に役立ちます。',
  ],
  sections: [
    {
      heading: '進行状況はどこに保存されますか?',
      paragraphs: [
        'ゲーム内で特に案内がない限り、お使いの端末に保存されます。その場合、ゲームを削除すると進行状況も削除され、端末間での同期はできません。',
      ],
    },
    {
      heading: 'なぜ広告が表示されるのですか?',
      paragraphs: [
        '一部のゲームは広告収入で運営しています。広告の有無は、各ゲームのストアページに記載されています。',
      ],
    },
    {
      heading: '報酬のための広告が見られないのはなぜ?',
      paragraphs: [
        '広告にはインターネット接続が必要で、つながらないことがあります。しばらくしてからもう一度お試しください。',
      ],
    },
    {
      heading: '広告を見たのに報酬がもらえません',
      paragraphs: [
        '報酬は、広告が十分な時間再生された場合にのみもらえます。十分に再生されたのに報酬がもらえていない場合は、ゲームの名前とおおよその日時を添えてメールでご連絡ください。',
      ],
    },
    {
      heading: 'パーソナライズ広告をオフにするには?',
      paragraphs: [
        '広告上の Unity のデータプライバシーアイコンをタップしてください。ゲームの設定に広告に関する項目がある場合は、そちらも利用できます。',
      ],
    },
    {
      heading: 'プレイに関するデータの共有をやめられますか?',
      paragraphs: [
        'はい。このデータを収集するゲームでは、設定に切り替えスイッチがあります。オフにするとデータの削除も依頼されるため、ゲームを削除する前にオフにしてください。',
      ],
    },
    {
      heading: '音や振動をオフにするには?',
      paragraphs: ['ゲームの設定をご確認ください。'],
    },
  ],
  outro: ['[プライバシーポリシー](/privacy/)'],
};

export const LANGS = [
  // tag is the page's <html lang>: the texts are written for Spain and Brazil.
  { code: 'en', tag: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'ja', tag: 'ja', flag: '🇯🇵', label: '日本語' },
  { code: 'fr', tag: 'fr', flag: '🇫🇷', label: 'Français' },
  { code: 'es', tag: 'es-ES', flag: '🇪🇸', label: 'Español' },
  { code: 'pt', tag: 'pt-BR', flag: '🇧🇷', label: 'Português' },
];

// Page chrome that changes with the language.
export const ui = {
  en: { language: 'Language', site: 'Patrion Digital' },
  ja: { language: '言語', site: 'Patrion Digital' },
  fr: { language: 'Langue', site: 'Patrion Digital' },
  es: { language: 'Idioma', site: 'Patrion Digital' },
  pt: { language: 'Idioma', site: 'Patrion Digital' },
};

export const support = { en: supportEn, ja: supportJa, fr: supportFr, es: supportEs, pt: supportPt };
export const privacy = { en: privacyEn, ja: privacyJa, fr: privacyFr, es: privacyEs, pt: privacyPt };
