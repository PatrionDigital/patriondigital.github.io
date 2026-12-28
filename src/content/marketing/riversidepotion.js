// patrion.xyz/riversidepotion: links, artwork and copy. The text is the
// game's own App Store text (1.1.0), and {lang} in a path is the page's
// language, because the game and its screenshots come in all five.
import { games } from '../site.js';

const site = games.find((g) => g.slug === 'riverside-potion');
const base = '/riversidepotion';
const shot = (name) => `${base}/shots/{lang}-${name}.webp`;

const facts = {
  en: [
    ['Developer', 'Patrion Digital'],
    ['Release', 'Coming soon to the App Store'],
    ['Platforms', 'iPhone (iOS 15 or later)'],
    ['Genre', 'Casual, simulation'],
    ['Price', 'Free with ads; no in-app purchases'],
    ['Languages', 'English, Japanese, French, Spanish, Portuguese (Brazil)'],
    ['Content', '62 recipes, 7 regulars, 18 decorations, 17 Game Center achievements'],
    ['Built with', 'Unity, with our own Tumbler package', '/#/work/tumbler'],
  ],
  ja: [
    ['開発', 'Patrion Digital'],
    ['配信', 'App Storeで近日配信'],
    ['対応機種', 'iPhone（iOS 15以降）'],
    ['ジャンル', 'カジュアル、シミュレーション'],
    ['価格', '無料（広告あり、アプリ内課金なし）'],
    ['対応言語', '日本語、英語、フランス語、スペイン語、ポルトガル語（ブラジル）'],
    ['内容', 'レシピ62種類、常連さん7組、かざり18種類、Game Centerの実績17個'],
    ['開発環境', 'Unity、自社製パッケージ「Tumbler」', '/#/work/tumbler'],
  ],
  fr: [
    ['Développeur', 'Patrion Digital'],
    ['Sortie', 'Bientôt sur l’App Store'],
    ['Plateformes', 'iPhone (iOS 15 ou plus récent)'],
    ['Genre', 'Casual, simulation'],
    ['Prix', 'Gratuit avec publicités ; aucun achat intégré'],
    ['Langues', 'Français, anglais, japonais, espagnol, portugais (Brésil)'],
    ['Contenu', '62 recettes, 7 habitués, 18 décorations, 17 succès Game Center'],
    ['Conçu avec', 'Unity et Tumbler, notre propre package', '/#/work/tumbler'],
  ],
  es: [
    ['Desarrollo', 'Patrion Digital'],
    ['Lanzamiento', 'Próximamente en el App Store'],
    ['Plataformas', 'iPhone (iOS 15 o posterior)'],
    ['Género', 'Casual, simulación'],
    ['Precio', 'Gratis con anuncios; sin compras dentro de la app'],
    ['Idiomas', 'Español, inglés, japonés, francés, portugués (Brasil)'],
    ['Contenido', '62 recetas, 7 clientes habituales, 18 decoraciones, 17 logros de Game Center'],
    ['Hecho con', 'Unity y Tumbler, nuestro propio paquete', '/#/work/tumbler'],
  ],
  pt: [
    ['Desenvolvimento', 'Patrion Digital'],
    ['Lançamento', 'Em breve na App Store'],
    ['Plataformas', 'iPhone (iOS 15 ou posterior)'],
    ['Gênero', 'Casual, simulação'],
    ['Preço', 'Grátis com anúncios; sem compras no app'],
    ['Idiomas', 'Português (Brasil), inglês, japonês, francês, espanhol'],
    ['Conteúdo', '62 receitas, 7 clientes fiéis, 18 decorações, 17 conquistas do Game Center'],
    ['Feito com', 'Unity e Tumbler, nosso próprio pacote', '/#/work/tumbler'],
  ],
};

const en = {
  tagline: 'Cozy brews for river animals',
  short:
    'A crocodile wants something warm. A swan wants something sweet. Open your riverside stand, stir the cauldron and send every customer home happy.',
  blocks: [
    {
      heading: 'Mix cozy potions by the river',
      text: 'Run a little potion stand by the river, where every customer is an animal with a very particular thirst. Read the order, pick your ingredients and hold to blend. Match the traits just right for three stars and a new page in your recipe book. Not quite right? They’ll still pay, and the next customer is on the way.',
    },
    {
      heading: 'Discover 62 recipes',
      text: 'Combine ember peppers, river mint, honey drops and more. Each ingredient adds its own mix of Warm, Fresh, Sweet and Bold. Find every recipe, from Sunday Glow to Thunderclap.',
    },
    {
      heading: 'Meet the riverside regulars',
      text: 'Serve a beaver, a frog, a kingfisher, a swan, a snapping turtle, a crocodile and a manatee.',
    },
    {
      heading: 'Make the stand your own',
      text: 'Spend your coins on new ingredients and on 18 decorations. Choose which ones go on your stand, and change them whenever you like.',
    },
    {
      heading: 'Win medals for every recipe',
      text: 'Earn bronze, silver, gold and rainbow medals for every recipe, each with a fancier bottle. Get a stamp for each day you visit, up to 14, for free helpers and a golden cauldron. Missing a day costs nothing.',
    },
    {
      heading: 'Play your way',
      text: 'Short days of six customers, no countdown and no way to lose. It plays offline. There are no in-app purchases: the game is supported by ads, which never interrupt a game day.',
    },
  ],
};

const ja = {
  tagline: '川辺でまぜる、癒しのポーション屋',
  short:
    'ワニのお客さんは、ぽかぽかするのがお好み。ハクチョウは、あまあまなのがお好み。川辺のポーション屋さんを開いて、大なべをかきまぜて、みんなを笑顔で見送りましょう。',
  blocks: [
    {
      heading: '川辺でポーションをブレンド',
      text: '川辺の小さなポーション屋さんへようこそ。お客さんはみんな、好みにうるさい動物たちです。注文を読んで、材料を選んで、長押しでブレンド。ぴったり合えば星3つ、レシピ帳に新しいページが増えます。少しくらいずれても大丈夫。お代はもらえるし、次のお客さんもすぐにやって来ます。',
    },
    {
      heading: '62種類のレシピを見つけよう',
      text: 'ほむらペッパー、川辺ミント、はちみつドロップなどを組み合わせましょう。材料ごとに「ぽかぽか」「さわやか」「あまあま」「ビリリ」の配合が違います。「日曜のきらめき」から「かみなりドカン」まで、全62種類のレシピを集めましょう。',
    },
    {
      heading: '川辺の常連さんに会おう',
      text: 'ビーバー、カエル、カワセミ、ハクチョウ、カミツキガメ、ワニ、マナティーがやって来ます。',
    },
    {
      heading: 'お店を自分好みに',
      text: 'ためたコインで、新しい材料や全18種類のかざりを買いましょう。どれをかざるかは自由。いつでも入れ替えられます。',
    },
    {
      heading: 'レシピごとにメダルをもらおう',
      text: 'レシピごとに、銅・銀・金・虹のメダルがもらえて、びんも豪華になります。遊んだ日にはスタンプを1個。14個のスタンプカードで、お助けアイテムや金の大なべが手に入ります。お休みした日があっても大丈夫。',
    },
    {
      heading: '自分のペースで',
      text: '1日のお客さんは6組だけ。制限時間もゲームオーバーもなく、オフラインで遊べます。アプリ内課金はありません。広告はありますが、営業中に割り込むことはありません。',
    },
  ],
};

const fr = {
  tagline: 'Potions au bord de la rivière',
  short:
    'Un crocodile veut quelque chose de chaud. Un cygne veut quelque chose de sucré. Ouvre ton stand au bord de l’eau, remue le chaudron et régale chaque client.',
  blocks: [
    {
      heading: 'Des potions au bord de l’eau',
      text: 'Tiens un petit stand de potions au bord de la rivière, où chaque client est un animal aux goûts bien précis. Lis la commande, choisis tes ingrédients et maintiens pour mélanger. Un mélange parfait rapporte trois étoiles et une nouvelle page dans ton livre de recettes. Pas tout à fait réussi ? On te paie quand même, et le client suivant arrive déjà.',
    },
    {
      heading: 'Découvre 62 recettes',
      text: 'Associe piment de braise, menthe de rivière, gouttes de miel et bien d’autres. Chaque ingrédient apporte son propre dosage de Chaud, Frais, Sucré et Corsé. Trouve toutes les recettes, d’Éclat du dimanche à Coup de tonnerre.',
    },
    {
      heading: 'Rencontre les habitués',
      text: 'Sers un castor, une grenouille, un martin-pêcheur, un cygne, une tortue serpentine, un crocodile et un lamantin.',
    },
    {
      heading: 'Un stand à ton image',
      text: 'Dépense tes pièces en nouveaux ingrédients et en 18 décorations. Choisis celles qui vont sur ton stand et change-les quand tu veux.',
    },
    {
      heading: 'Des médailles à gagner',
      text: 'Gagne des médailles de bronze, d’argent, d’or et arc-en-ciel pour chaque recette, avec un flacon plus beau à chaque fois. Reçois un tampon par jour de jeu, jusqu’à 14, pour obtenir des aides gratuites et un chaudron doré. Si tu manques un jour, tu ne perds rien.',
    },
    {
      heading: 'À ton rythme',
      text: 'Des journées courtes de six clients, pas de compte à rebours, impossible de perdre. Jouable hors ligne. Aucun achat intégré : le jeu est financé par des pubs, qui n’interrompent jamais une journée de jeu.',
    },
  ],
};

const es = {
  tagline: 'Pociones para animales del río',
  short:
    'Un cocodrilo quiere algo cálido. Un cisne quiere algo dulce. Abre tu puesto junto al río, remueve el caldero y haz que cada cliente se vaya feliz.',
  blocks: [
    {
      heading: 'Mezcla pociones junto al río',
      text: 'Atiende un pequeño puesto de pociones junto al río, donde cada cliente es un animal con gustos muy particulares. Lee el pedido, elige los ingredientes y mantén pulsado para mezclar. Si aciertas de lleno, ganas tres estrellas y una página nueva en tu libro de recetas. ¿No salió perfecta? Te pagan igual, y el próximo cliente ya viene en camino.',
    },
    {
      heading: 'Descubre 62 recetas',
      text: 'Combina pimiento de brasa, menta de río, gotas de miel y mucho más. Cada ingrediente aporta su propia mezcla de Cálido, Fresco, Dulce e Intenso. Encuentra todas las recetas, desde Brillo de domingo hasta Trueno.',
    },
    {
      heading: 'Conoce a la clientela del río',
      text: 'Atiende a un castor, una rana, un martín pescador, un cisne, una tortuga mordedora, un cocodrilo y un manatí.',
    },
    {
      heading: 'Dale tu toque al puesto',
      text: 'Gasta tus monedas en ingredientes nuevos y en 18 decoraciones. Elige cuáles pones en tu puesto y cámbialas cuando quieras.',
    },
    {
      heading: 'Gana medallas con cada receta',
      text: 'Gana medallas de bronce, plata, oro y arcoíris con cada receta, y mejora su frasco con cada una. Consigue un sello por cada día que juegues, hasta 14, a cambio de ayudas gratis y un caldero dorado. Si faltas un día, no pierdes nada.',
    },
    {
      heading: 'A tu ritmo',
      text: 'Días cortos de seis clientes, sin cuenta atrás y sin forma de perder. Se juega sin conexión. No hay compras dentro de la app: incluye anuncios, que nunca interrumpen un día de juego.',
    },
  ],
};

const pt = {
  tagline: 'Poções para os bichos do rio',
  short:
    'Um crocodilo quer algo quente. Um cisne quer algo doce. Abra sua barraca à beira do rio, mexa o caldeirão e deixe cada cliente feliz.',
  blocks: [
    {
      heading: 'Misture poções à beira do rio',
      text: 'Cuide de uma barraquinha de poções à beira do rio, onde cada cliente é um animal com um gosto bem particular. Leia o pedido, escolha os ingredientes e segure para misturar. Se acertar em cheio, você ganha três estrelas e uma página nova no livro de receitas. Não ficou perfeita? Você recebe mesmo assim, e o próximo cliente já está chegando.',
    },
    {
      heading: 'Descubra 62 receitas',
      text: 'Combine pimenta-brasa, hortelã do rio, gotas de mel e muito mais. Cada ingrediente traz sua própria mistura de Quente, Fresco, Doce e Intenso. Encontre todas as receitas, de Brilho de domingo a Trovoada.',
    },
    {
      heading: 'Conheça a clientela do rio',
      text: 'Atenda um castor, uma rã, um martim-pescador, um cisne, uma tartaruga-mordedora, um crocodilo e um peixe-boi.',
    },
    {
      heading: 'Deixe a barraca com a sua cara',
      text: 'Gaste suas moedas em novos ingredientes e em 18 decorações. Escolha quais vão para a barraca e troque quando quiser.',
    },
    {
      heading: 'Ganhe medalhas em cada receita',
      text: 'Ganhe medalhas de bronze, prata, ouro e arco-íris em cada receita, e melhore o frasco a cada uma. Receba um selo por dia que jogar, até 14, e ganhe ajudas grátis e um caldeirão dourado. Se faltar um dia, você não perde nada.',
    },
    {
      heading: 'No seu ritmo',
      text: 'Dias curtos, com seis clientes, sem contagem regressiva e sem como perder. Funciona offline. Não há compras no app: contém anúncios, que nunca interrompem um dia de jogo.',
    },
  ],
};

export const riversidepotion = {
  slug: 'riversidepotion',
  title: 'Riverside Potion',
  // No store link until the game is out: add `store` in site.js then.
  store: site.store ?? { kind: 'appstore', href: null },
  launchAt: site.store?.launchAt ?? null,
  devices: 'iphone',
  header: { src: `${base}/header.webp`, width: 1920, height: 823 },
  trailer: { video: `${base}/trailer.mp4`, poster: `${base}/trailer-poster.jpg`, youtube: 'https://youtu.be/XjB9UOV7iAg' },
  media: [
    { trailer: `${base}/preview.mp4`, poster: `${base}/preview-poster.jpg` },
    { image: shot('4-recipes') },
    { image: shot('3-regulars') },
    { image: shot('6-stand') },
    { image: shot('7-medal') },
  ],
  portraitShots: true,
  shots: [
    '1-counter',
    '2-result',
    '3-regulars',
    '4-recipes',
    '5-shop',
    '6-stand',
    '7-medal',
    '8-decorations',
  ].map(shot),
  downloads: [
    ['riverside-potion-screenshots.zip', 'ZIP · 40 JPG, 1320 × 2868 · 20 MB', `${base}/press/riverside-potion-screenshots.zip`],
    ['Trailer', 'MP4 · 1920 × 1080 · 33 MB', `${base}/trailer.mp4`],
    ['Gameplay video', 'MP4 · 720 × 1560 · 4 MB', `${base}/preview.mp4`],
    ['Key art with title', 'PNG · 2560 × 1440 · 1.9 MB', `${base}/press/riverside-potion-key-art.png`],
    ['Header art', 'PNG · 3840 × 1646 · 4.8 MB', `${base}/press/riverside-potion-header.png`],
    ['App icon', 'PNG · 1024 × 1024 · 0.8 MB', `${base}/press/riverside-potion-icon.png`],
  ],
  facts,
  copy: { en, ja, fr, es, pt },
};
