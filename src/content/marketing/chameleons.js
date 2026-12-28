// patrion.xyz/chameleons: links, artwork and copy. The game itself is in
// English only; the page is translated.
import { games } from '../site.js';

const site = games.find((g) => g.slug === 'chameleons');
const base = '/chameleons';
const phone = (name) => ({ image: `${base}/shots/raw-${name}.webp` });

const facts = {
  en: [
    ['Developer', 'Patrion Digital'],
    ['Version', '2.0, released {date}'],
    ['Platforms', 'iPhone and iPad (iOS 15 or later); free browser demo on itch.io'],
    ['Genre', 'Colour-matching arcade'],
    ['Price', 'Free with ads; one purchase removes them'],
    ['Language', 'English'],
    ['First released', '2014, rebuilt from scratch for 2.0'],
  ],
  ja: [
    ['開発', 'Patrion Digital'],
    ['バージョン', '2.0（{date}公開）'],
    ['対応機種', 'iPhone・iPad（iOS 15以降）、itch.ioで無料ブラウザ体験版'],
    ['ジャンル', '色合わせアーケード'],
    ['価格', '無料（広告あり、1回の購入で広告を削除）'],
    ['対応言語', '英語'],
    ['初公開', '2014年。2.0で一から作り直し'],
  ],
  fr: [
    ['Développeur', 'Patrion Digital'],
    ['Version', '2.0, sortie le {date}'],
    ['Plateformes', 'iPhone et iPad (iOS 15 ou plus récent) ; démo gratuite pour navigateur sur itch.io'],
    ['Genre', 'Arcade, association de couleurs'],
    ['Prix', 'Gratuit avec publicités ; un seul achat les retire'],
    ['Langue', 'Anglais'],
    ['Première sortie', '2014, entièrement refait pour la 2.0'],
  ],
  es: [
    ['Desarrollo', 'Patrion Digital'],
    ['Versión', '2.0, publicada el {date}'],
    ['Plataformas', 'iPhone y iPad (iOS 15 o posterior); demo gratuita para navegador en itch.io'],
    ['Género', 'Arcade de combinar colores'],
    ['Precio', 'Gratis con anuncios; una sola compra los quita'],
    ['Idioma', 'Inglés'],
    ['Primera versión', '2014, rehecho desde cero para la 2.0'],
  ],
  pt: [
    ['Desenvolvimento', 'Patrion Digital'],
    ['Versão', '2.0, lançada em {date}'],
    ['Plataformas', 'iPhone e iPad (iOS 15 ou posterior); demo gratuita para navegador no itch.io'],
    ['Gênero', 'Arcade de combinar cores'],
    ['Preço', 'Grátis com anúncios; uma única compra remove os anúncios'],
    ['Idioma', 'Inglês'],
    ['Primeira versão', '2014, refeito do zero para a 2.0'],
  ],
};

const en = {
  tagline: 'Tap blocks to match the wall before it closes in.',
  short:
    'Chameleons is a fast colour-matching game with one rule: make every block match the wall before it closes in. Five grids, chain multipliers and three lives. Free for iPhone and iPad.',
  blocks: [
    {
      heading: 'The wall is your timer',
      text: 'There is no clock to watch. The wall around the grid closes in while you play, and its colour is the one you need. It never stops, so match every block before it hits. When it does, the target colour changes and it starts again.',
    },
    {
      heading: 'Tap to change colour',
      text: 'Each tap moves a block to the next colour in the cycle. Chain your matches and the multiplier climbs with them. Use as many fingers as you like.',
    },
    {
      heading: 'Three lives, and a way back',
      text: 'If the wall hits and you have not made a match, you lose a life. Clear a stage to win one back, then see how far the next one takes you.',
    },
    {
      heading: 'Five grids, from 3 x 3 to 7 x 7',
      text: 'Start with nine blocks and three colours, or take on forty-nine with four. Every colour also has its own shape, so you can play without telling colours apart, and a setting reduces the flashes.',
    },
  ],
};

const ja = {
  tagline: '壁が迫る前に、ブロックをタップして色を合わせよう。',
  short:
    'Chameleonsは、ルールがひとつだけのスピーディーな色合わせゲーム。壁が迫りきる前に、すべてのブロックを壁と同じ色にしよう。5種類のグリッド、連鎖によるスコア倍率、ライフは3つ。iPhone・iPadで無料。',
  blocks: [
    {
      heading: '壁がタイマー',
      text: '時計は出てきません。プレイ中、グリッドを囲む壁が少しずつ迫ってきます。合わせる色は、その壁の色。壁は決して止まりません。迫りきる前に、すべてのブロックの色を合わせましょう。壁が届くと、合わせる色が変わり、また端から迫ってきます。',
    },
    {
      heading: 'タップで色が変わる',
      text: 'タップするたびに、ブロックは次の色へ変わります。続けて合わせると連鎖になり、スコアの倍率が上がります。指は何本使ってもかまいません。',
    },
    {
      heading: 'ライフは3つ、取り戻すチャンスも',
      text: '一度も色を合わせられないまま壁が届くと、ライフが1つ減ります。ステージをクリアすると1つ回復。どこまで進めるか挑戦しましょう。',
    },
    {
      heading: '3×3から7×7まで、5種類のグリッド',
      text: '9ブロック・3色から始めて、49ブロック・4色まで。色ごとに形も決まっているので、色の見分けがつきにくくても遊べます。画面の点滅を抑える設定もあります。',
    },
  ],
};

const fr = {
  tagline: 'Touchez les blocs pour les accorder au mur avant qu’il ne se referme.',
  short:
    'Chameleons est un jeu de couleurs rapide avec une seule règle : donnez à tous les blocs la couleur du mur avant qu’il ne se referme. Cinq grilles, des multiplicateurs de chaîne et trois vies. Gratuit sur iPhone et iPad.',
  blocks: [
    {
      heading: 'Le mur est votre chrono',
      text: 'Aucune horloge à surveiller. Le mur qui entoure la grille se referme pendant que vous jouez, et sa couleur est celle qu’il vous faut. Rien ne l’arrête : accordez tous les blocs avant l’impact. Ensuite, la couleur à atteindre change et le mur repart du bord.',
    },
    {
      heading: 'Touchez pour changer de couleur',
      text: 'Chaque toucher fait passer un bloc à la couleur suivante. Enchaînez les blocs accordés et le multiplicateur grimpe. Utilisez autant de doigts que vous voulez.',
    },
    {
      heading: 'Trois vies, et une chance de se refaire',
      text: 'Si le mur arrive sans que vous ayez réussi un accord, vous perdez une vie. Terminez un niveau pour en regagner une, puis voyez jusqu’où vous irez.',
    },
    {
      heading: 'Cinq grilles, de 3 x 3 à 7 x 7',
      text: 'Commencez avec neuf blocs et trois couleurs, ou affrontez-en quarante-neuf avec quatre. Chaque couleur a aussi sa propre forme, pour jouer sans distinguer les couleurs, et un réglage réduit les flashs.',
    },
  ],
};

const es = {
  tagline: 'Toca los bloques para igualar el color del muro antes de que se cierre.',
  short:
    'Chameleons es un juego rápido de combinar colores con una sola regla: haz que todos los bloques tengan el color del muro antes de que se cierre. Cinco cuadrículas, multiplicadores por cadena y tres vidas. Gratis para iPhone y iPad.',
  blocks: [
    {
      heading: 'El muro es tu cronómetro',
      text: 'No hay reloj que mirar. El muro que rodea la cuadrícula se cierra mientras juegas, y su color es el que necesitas. Nada lo detiene: iguala todos los bloques antes de que llegue. Cuando llega, el color objetivo cambia y el muro vuelve a empezar desde el borde.',
    },
    {
      heading: 'Toca para cambiar de color',
      text: 'Cada toque pasa un bloque al siguiente color. Encadena aciertos y el multiplicador sube con ellos. Usa todos los dedos que quieras.',
    },
    {
      heading: 'Tres vidas, y una forma de recuperarlas',
      text: 'Si el muro llega y no has conseguido igualar los bloques, pierdes una vida. Supera una fase para recuperar una y descubre hasta dónde llegas.',
    },
    {
      heading: 'Cinco cuadrículas, de 3 x 3 a 7 x 7',
      text: 'Empieza con nueve bloques y tres colores, o atrévete con cuarenta y nueve y cuatro colores. Cada color tiene además su propia forma, para jugar sin distinguir los colores, y un ajuste reduce los destellos.',
    },
  ],
};

const pt = {
  tagline: 'Toque nos blocos para igualar a cor da parede antes que ela se feche.',
  short:
    'Chameleons é um jogo rápido de combinar cores com uma única regra: deixe todos os blocos da cor da parede antes que ela se feche. Cinco grades, multiplicadores por sequência e três vidas. Grátis para iPhone e iPad.',
  blocks: [
    {
      heading: 'A parede é o seu cronômetro',
      text: 'Não há relógio para olhar. A parede em volta da grade vai se fechando enquanto você joga, e a cor dela é a que você precisa. Nada a detém: iguale todos os blocos antes que ela chegue. Quando ela chega, a cor-alvo muda e a parede recomeça da borda.',
    },
    {
      heading: 'Toque para mudar de cor',
      text: 'Cada toque passa um bloco para a próxima cor. Emende os acertos e o multiplicador sobe junto. Use quantos dedos quiser.',
    },
    {
      heading: 'Três vidas, e um jeito de recuperar',
      text: 'Se a parede chegar e você não tiver igualado os blocos, você perde uma vida. Complete uma fase para ganhar uma de volta e veja até onde consegue ir.',
    },
    {
      heading: 'Cinco grades, de 3 x 3 a 7 x 7',
      text: 'Comece com nove blocos e três cores, ou encare quarenta e nove com quatro. Cada cor também tem a sua própria forma, para jogar sem precisar distinguir as cores, e um ajuste reduz os clarões.',
    },
  ],
};

export const chameleons = {
  slug: 'chameleons',
  title: 'Chameleons',
  launchAt: site.store.launchAt,
  store: site.store,
  itch: 'https://patriondigital.itch.io/chameleons',
  // The video is tall, so it sits beside the first block, not in its own section.
  media: [
    { trailer: `${base}/preview.mp4`, poster: `${base}/preview-poster.jpg` },
    phone('04_4x4_chain'),
    phone('05_4x4_stage_clear'),
    phone('08_7x7_play'),
  ],
  portraitShots: true,
  shots: [
    '01_wall_is_your_timer',
    '02_match_the_wall',
    '03_stage_clear',
    '04_five_grids',
    '05_chain',
    '06_pick_a_grid',
    '07_how_far',
  ].map((name) => `${base}/shots/${name}.webp`),
  downloads: [
    ['chameleons-screenshots.zip', 'ZIP · 17 PNG, 1320 × 2868 · 3 MB', `${base}/press/chameleons-screenshots.zip`],
    ['Gameplay video', 'MP4 · 720 × 1560 · 1.5 MB', `${base}/preview.mp4`],
    ['Full-size video', 'GitHub', 'https://github.com/PatrionDigital/chameleons-press'],
  ],
  facts,
  copy: { en, ja, fr, es, pt },
};
