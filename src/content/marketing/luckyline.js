// patrion.xyz/luckyline: links, artwork and copy. The copy follows the Steam
// page text; mode names are the ones the game shows in each language.
import { games } from '../site.js';

const site = games.find((g) => g.slug === 'lucky-line');
const base = '/luckyline';
const clip = (name) => ({
  video: `${base}/lucky-line-${name}.mp4`,
  poster: `${base}/lucky-line-${name}.jpg`,
});

const facts = {
  en: [
    ['Developer', 'Patrion Digital'],
    ['Publisher', 'Ikemoto Systems'],
    ['Release', '{date}'],
    ['Platforms', 'Windows and macOS on Steam; free browser version on itch.io'],
    ['Genre', 'Dice puzzle, score attack'],
    ['Players', '1, or 2 on one screen or online'],
    ['Controls', 'Mouse, keyboard or controller'],
    ['Languages', 'English, Japanese, French, Spanish, Brazilian Portuguese'],
    ['Recognition', '8th place, Fun, Official 2026 Unity Game Jam'],
  ],
  ja: [
    ['開発', 'Patrion Digital'],
    ['パブリッシャー', 'Ikemoto Systems'],
    ['発売日', '{date}'],
    ['対応機種', 'Windows・macOS（Steam）、itch.ioで無料ブラウザ版'],
    ['ジャンル', 'ダイスパズル、スコアアタック'],
    ['プレイ人数', '1人、または2人（同じ画面・オンライン）'],
    ['操作', 'マウス、キーボード、コントローラー'],
    ['対応言語', '日本語、英語、フランス語、スペイン語、ポルトガル語（ブラジル）'],
    ['評価', 'Official 2026 Unity Game Jam「Fun」部門8位'],
  ],
  fr: [
    ['Développeur', 'Patrion Digital'],
    ['Éditeur', 'Ikemoto Systems'],
    ['Sortie', '{date}'],
    ['Plateformes', 'Windows et macOS sur Steam ; version navigateur gratuite sur itch.io'],
    ['Genre', 'Puzzle de dés, course au score'],
    ['Joueurs', '1, ou 2 sur le même écran ou en ligne'],
    ['Commandes', 'Souris, clavier ou manette'],
    ['Langues', 'Français, anglais, japonais, espagnol, portugais du Brésil'],
    ['Distinction', '8e place, catégorie Fun, Official 2026 Unity Game Jam'],
  ],
  es: [
    ['Desarrollo', 'Patrion Digital'],
    ['Editor', 'Ikemoto Systems'],
    ['Lanzamiento', '{date}'],
    ['Plataformas', 'Windows y macOS en Steam; versión gratuita para navegador en itch.io'],
    ['Género', 'Puzle de dados, puntuación'],
    ['Jugadores', '1, o 2 en la misma pantalla u online'],
    ['Controles', 'Ratón, teclado o mando'],
    ['Idiomas', 'Español, inglés, japonés, francés, portugués de Brasil'],
    ['Reconocimiento', '8.º puesto, categoría Fun, Official 2026 Unity Game Jam'],
  ],
  pt: [
    ['Desenvolvimento', 'Patrion Digital'],
    ['Publicação', 'Ikemoto Systems'],
    ['Lançamento', '{date}'],
    ['Plataformas', 'Windows e macOS no Steam; versão gratuita para navegador no itch.io'],
    ['Gênero', 'Puzzle de dados, pontuação'],
    ['Jogadores', '1, ou 2 na mesma tela ou online'],
    ['Controles', 'Mouse, teclado ou controle'],
    ['Idiomas', 'Português do Brasil, inglês, japonês, francês, espanhol'],
    ['Reconhecimento', '8º lugar, categoria Fun, Official 2026 Unity Game Jam'],
  ],
};

const en = {
  tagline: 'Place dice. Hit the lucky number. Clear the line.',
  short:
    'Place dice on a 3x3 board. Any row, column or diagonal that adds up to the lucky number clears, but every three lines the number changes and the whole board is checked again. A dice puzzle on a glowing 80s screen, with 11 modes and couch or online versus.',
  blocks: [
    {
      heading: 'The number never stays put',
      text: 'You are handed one die at a time. Drop it on a 3x3 board, and any full row, column or diagonal that adds up to the lucky number clears. Every three lines the number changes, the whole board is checked again, and a board you built carefully for 10 can fall apart at 8, or go off in a chain you never planned.',
    },
    {
      heading: 'Spend your luck',
      items: [
        ['Hold', 'Keep a die for later, and see the next one coming.'],
        ['Reroll', 'Throw the die in your hand again for 1 luck.'],
        ['Nudge', 'Move a die on the board up or down by one for 2 luck.'],
      ],
      after: 'Every line you clear earns luck back. Fill the board with no way out, and you are out of luck.',
    },
    {
      heading: 'Eight ways to play alone',
      items: [
        ['Classic', 'Beat seven lucky numbers for the jackpot.'],
        ['Daily', 'The same dice for everyone, one ranked try a day.'],
        ['Blitz', 'Two minutes on the clock, and every line buys time.'],
        ['Countdown', 'Exactly 40 dice. Make them count.'],
        ['Endless', 'The number never stops shifting. How far can you go?'],
        ['Lucky Run', 'Seven numbers, charms to buy between them, a curse at the end.'],
        ['Gauntlet', 'Seven cursed numbers in a fixed order.'],
        ['Odd Dice', 'Play with d4, d8, d10 or a mixed bag.'],
      ],
    },
    {
      heading: 'Three ways to fight',
      text: 'Two boards, one fight, against a friend on the same screen, a rival online, or the CPU.',
      items: [
        ['Garbage Duel', 'Your clears push the pressure gauge toward your rival. When it tips, you pick the die they have to place next.'],
        ['Shared Number', 'One lucky number for both boards. Shift it to score, and wreck your rival’s plan. First to seven.'],
        ['Hex', 'Luck is ammo. Padlock a cell, Jinx a die, Shove a die, Pickpocket their hold, or Blindfold what comes next.'],
      ],
    },
  ],
};

const ja = {
  tagline: 'サイコロを置く。ラッキーナンバーを狙う。列を消す。',
  short:
    '3×3の盤にサイコロを置こう。縦・横・斜めの合計がラッキーナンバーになった列は消える。ただし3列消すたびにナンバーが変わり、盤面全体がもう一度判定される。80年代ブラウン管風のダイスパズル。11のモードに加え、ローカル・オンライン対戦も搭載。',
  blocks: [
    {
      heading: 'ナンバーは変わり続ける',
      text: '手元に配られるサイコロは1個ずつ。3×3の盤に置いて、縦・横・斜めの列の合計がラッキーナンバーになれば、その列が消えます。3列消すたびにナンバーが変わり、盤面全体がもう一度判定されます。10に向けて丁寧に組んだ盤が8で崩れることもあれば、思いもよらない連鎖が起きることも。',
    },
    {
      heading: '運を使いこなせ',
      items: [
        ['ホールド', 'サイコロを1個取っておける。次に来るサイコロも見える。'],
        ['リロール', '手元のサイコロを振り直す（運を1消費）。'],
        ['調整', '盤上のサイコロの目を1つ上げるか下げる（運を2消費）。'],
      ],
      after: '列を消すたびに運が戻ってくる。打つ手のないまま盤が埋まれば、運の尽き。',
    },
    {
      heading: '1人で遊ぶ8つのモード',
      items: [
        ['クラシック', 'ラッキーナンバーを7つ突破してジャックポットを狙う。'],
        ['デイリー', '全員が同じサイコロで挑む。ランキング挑戦は1日1回。'],
        ['ブリッツ', '制限時間は2分。列を消すたびに時間が増える。'],
        ['カウントダウン', '使えるサイコロはちょうど40個。1個も無駄にできない。'],
        ['エンドレス', 'ナンバーは永遠に変わり続ける。どこまで行ける？'],
        ['ラッキーラン', '7つのナンバーに挑み、合間にお守りを買い、最後には呪いが待つ。'],
        ['ガントレット', '決まった順番で7つの呪われたナンバーに挑む。'],
        ['変わりダイス', 'd4、d8、d10、またはミックスで遊ぶ。'],
      ],
    },
    {
      heading: '3つの対戦モード',
      text: '2つの盤で真っ向勝負。同じ画面の友だち、オンラインのライバル、またはCPUと対戦。',
      items: [
        ['おじゃまデュエル', '列を消すとプレッシャーゲージが相手側へ傾く。振り切れたら、相手が置くサイコロをあなたが選ぶ。'],
        ['シェアナンバー', '2つの盤でラッキーナンバーは1つだけ。ナンバーを変えた方が得点し、相手の計画は台無しに。先に7点取った方の勝ち。'],
        ['ヘックス', '運は弾薬だ。マスに南京錠、サイコロにジンクス、相手のサイコロを突き飛ばし、ホールドをスリ、次のサイコロに目隠し。'],
      ],
    },
  ],
};

const fr = {
  tagline: 'Posez les dés. Visez le nombre fétiche. Effacez la ligne.',
  short:
    'Posez des dés sur une grille de 3x3. Toute ligne, colonne ou diagonale dont la somme fait le nombre fétiche s’efface, mais toutes les trois lignes ce nombre change et toute la grille est recomptée. Un puzzle de dés rétro années 80, avec 11 modes et du versus en local ou en ligne.',
  blocks: [
    {
      heading: 'Le nombre ne tient pas en place',
      text: 'Vous recevez un dé à la fois. Posez-le sur une grille de 3x3 : toute ligne, colonne ou diagonale complète dont la somme fait le nombre fétiche s’efface. Toutes les trois lignes, le nombre change et toute la grille est recomptée. Une grille montée avec soin pour 10 peut s’effondrer à 8, ou partir en réaction en chaîne que vous n’aviez pas prévue.',
    },
    {
      heading: 'Dépensez votre chance',
      items: [
        ['Réserve', 'Gardez un dé pour plus tard, et voyez venir le suivant.'],
        ['Relancer', 'Relancez le dé en main pour 1 point de chance.'],
        ['Ajuster', 'Changez un dé déjà posé, de un vers le haut ou vers le bas, pour 2 points de chance.'],
      ],
      after: 'Chaque ligne effacée vous rend de la chance. Remplissez la grille sans issue, et c’est fini : plus de chance.',
    },
    {
      heading: 'Huit façons de jouer en solo',
      items: [
        ['Classique', 'Battez sept nombres fétiches pour décrocher le jackpot.'],
        ['Défi du jour', 'Les mêmes dés pour tout le monde, un seul essai classé par jour.'],
        ['Blitz', 'Deux minutes au chrono, et chaque ligne fait gagner du temps.'],
        ['Compte à rebours', 'Exactement 40 dés. Faites-les compter.'],
        ['Sans fin', 'Le nombre ne cesse jamais de changer. Jusqu’où irez-vous ?'],
        ['Lucky Run', 'Sept nombres, des porte-bonheur à acheter entre eux, une malédiction à la fin.'],
        ['L’Épreuve', 'Sept nombres maudits, dans un ordre fixe.'],
        ['Dés insolites', 'Jouez avec des d4, des d8, des d10 ou un sac mélangé.'],
      ],
    },
    {
      heading: 'Trois façons de s’affronter',
      text: 'Deux grilles, un seul combat : contre un ami sur le même écran, un rival en ligne ou l’ordinateur.',
      items: [
        ['Duel encombrant', 'Vos lignes font pencher la jauge de pression vers votre rival. Quand elle bascule, c’est vous qui choisissez le dé qu’il devra poser.'],
        ['Nombre partagé', 'Un seul nombre fétiche pour les deux grilles. Faites-le changer pour marquer, et ruinez les plans de votre rival. Le premier à sept l’emporte.'],
        ['Sortilège', 'La chance est votre munition. Cadenas sur une case, Poisse sur un dé, Bousculade d’un dé, Pickpocket de sa réserve, ou Bandeau sur ce qui arrive.'],
      ],
    },
  ],
};

const es = {
  tagline: 'Coloca dados. Acierta el número de la suerte. Limpia la línea.',
  short:
    'Coloca dados en un tablero de 3x3. Cualquier fila, columna o diagonal que sume el número de la suerte desaparece, pero cada tres líneas el número cambia y todo el tablero se vuelve a comprobar. Un puzle de dados en una pantalla ochentera, con 11 modos y versus local u online.',
  blocks: [
    {
      heading: 'El número nunca se está quieto',
      text: 'Recibes un dado cada vez. Colócalo en un tablero de 3x3 y cualquier fila, columna o diagonal completa que sume el número de la suerte desaparece. Cada tres líneas el número cambia, todo el tablero se vuelve a comprobar, y un tablero que montaste con cuidado para el 10 puede venirse abajo con el 8, o desatar una cadena que nunca planeaste.',
    },
    {
      heading: 'Gasta tu suerte',
      items: [
        ['Reserva', 'Guarda un dado para más tarde, y mira cuál viene después.'],
        ['Relanzar', 'Vuelve a tirar el dado que tienes en la mano por 1 de suerte.'],
        ['Ajustar', 'Cambia un dado del tablero, uno arriba o abajo, por 2 de suerte.'],
      ],
      after: 'Cada línea que limpias te devuelve suerte. Llena el tablero sin salida, y te quedas sin suerte.',
    },
    {
      heading: 'Ocho formas de jugar en solitario',
      items: [
        ['Clásico', 'Supera siete números de la suerte y llévate el premio gordo.'],
        ['Diario', 'Los mismos dados para todos, un intento clasificatorio al día.'],
        ['Blitz', 'Dos minutos en el reloj, y cada línea te da más tiempo.'],
        ['Cuenta atrás', 'Exactamente 40 dados. Que cuenten todos.'],
        ['Infinito', 'El número nunca deja de cambiar. ¿Hasta dónde llegarás?'],
        ['Lucky Run', 'Siete números, amuletos que comprar entre ellos y una maldición al final.'],
        ['El Desafío', 'Siete números malditos en un orden fijo.'],
        ['Dados raros', 'Juega con d4, d8, d10 o una bolsa mezclada.'],
      ],
    },
    {
      heading: 'Tres formas de enfrentarse',
      text: 'Dos tableros, una pelea: contra un amigo en la misma pantalla, un rival online o la CPU.',
      items: [
        ['Duelo de estorbos', 'Tus líneas empujan el indicador de presión hacia tu rival. Cuando se inclina, eliges tú el dado que tendrá que colocar.'],
        ['Número compartido', 'Un solo número de la suerte para los dos tableros. Cámbialo para puntuar y arruina los planes de tu rival. Gana el primero en llegar a siete.'],
        ['Hechizo', 'La suerte es tu munición. Pon un Candado en una casilla, una Gafe en un dado, dale un Empujón a un dado, haz de Carterista con su reserva o ponle una Venda a lo que viene.'],
      ],
    },
  ],
};

const pt = {
  tagline: 'Coloque os dados. Acerte o número da sorte. Limpe a linha.',
  short:
    'Coloque dados em um tabuleiro 3x3. Qualquer linha, coluna ou diagonal que some o número da sorte é eliminada, mas a cada três linhas o número muda e o tabuleiro inteiro é conferido de novo. Um puzzle de dados numa tela retrô dos anos 80, com 11 modos e versus local ou online.',
  blocks: [
    {
      heading: 'O número nunca fica parado',
      text: 'Você recebe um dado por vez. Coloque-o em um tabuleiro 3x3, e qualquer linha, coluna ou diagonal completa que some o número da sorte é eliminada. A cada três linhas o número muda, o tabuleiro inteiro é conferido de novo, e um tabuleiro montado com cuidado para o 10 pode desmoronar no 8, ou disparar uma reação em cadeia que você nunca planejou.',
    },
    {
      heading: 'Gaste a sua sorte',
      items: [
        ['Reserva', 'Guarde um dado para depois, e veja o próximo que vem.'],
        ['Rolar de novo', 'Jogue de novo o dado na sua mão por 1 de sorte.'],
        ['Ajustar', 'Mude um dado que já está no tabuleiro, um para cima ou para baixo, por 2 de sorte.'],
      ],
      after: 'Cada linha que você limpa devolve sorte. Encha o tabuleiro sem saída, e a sua sorte acabou.',
    },
    {
      heading: 'Oito jeitos de jogar sozinho',
      items: [
        ['Clássico', 'Supere sete números da sorte e leve o jackpot.'],
        ['Diário', 'Os mesmos dados para todo mundo, uma tentativa ranqueada por dia.'],
        ['Blitz', 'Dois minutos no relógio, e cada linha compra mais tempo.'],
        ['Contagem', 'Exatamente 40 dados. Faça cada um valer.'],
        ['Infinito', 'O número nunca para de mudar. Até onde você vai?'],
        ['Lucky Run', 'Sete números, amuletos para comprar entre eles, uma maldição no final.'],
        ['Desafio', 'Sete números amaldiçoados, numa ordem fixa.'],
        ['Dados estranhos', 'Jogue com d4, d8, d10 ou um saco misturado.'],
      ],
    },
    {
      heading: 'Três jeitos de lutar',
      text: 'Dois tabuleiros, uma briga: contra um amigo na mesma tela, um rival online ou a CPU.',
      items: [
        ['Duelo de lixo', 'Suas linhas empurram o medidor de pressão para o lado do rival. Quando ele vira, é você quem escolhe o dado que ele vai ter que colocar.'],
        ['Número compartilhado', 'Um só número da sorte para os dois tabuleiros. Mude o número para pontuar e acabe com os planos do rival. Quem chegar a sete primeiro vence.'],
        ['Feitiço', 'Sorte é munição. Cadeado numa casa, Zica num dado, Empurrão num dado, Ladrão na reserva dele, ou Venda no que vem a seguir.'],
      ],
    },
  ],
};

export const luckyline = {
  slug: 'luckyline',
  title: 'Lucky Line',
  launchAt: site.store.launchAt,
  store: site.store,
  itch: 'https://patriondigital.itch.io/lucky-line',
  logo: { src: `${base}/logo.webp`, width: 1280, height: 275 },
  trailer: { video: `${base}/trailer.mp4`, poster: `${base}/trailer-poster.jpg` },
  // One clip per block, in the same order.
  media: [clip('chain-shift'), clip('clear'), clip('lucky-run'), clip('garbage-duel')],
  shots: ['classic-chain-amber', 'odd-dice-d8', 'garbage-duel-send', 'hex', 'countdown-replicant'].map(
    (name) => `${base}/shots/lucky-line-${name}.webp`,
  ),
  downloads: [
    ['lucky-line-press-kit.zip', 'ZIP · 16 MB', `${base}/press/lucky-line-press-kit.zip`],
    ['Trailer', 'MP4 · 1280 × 720 · 13 MB', `${base}/trailer.mp4`],
    ['Key art', 'PNG · 1920 × 1080', `${base}/press/lucky-line-key-art-1920x1080.png`],
    ['Logo', 'PNG · 1280 × 275', `${base}/press/lucky-line-library-logo-1280w.png`],
    ['Hero', 'PNG · 3840 × 1240', `${base}/press/lucky-line-library-hero-3840x1240.png`],
    ['Capsule', 'PNG · 1232 × 706', `${base}/press/lucky-line-main-capsule-1232x706.png`],
    ['Header', 'PNG · 920 × 430', `${base}/press/lucky-line-header-capsule-920x430.png`],
    ['Portrait capsule', 'PNG · 748 × 896', `${base}/press/lucky-line-vertical-capsule-748x896.png`],
    ['Icon', 'PNG · 512 × 512', `${base}/press/lucky-line-shortcut-icon-512.png`],
  ],
  facts,
  copy: { en, ja, fr, es, pt },
};
