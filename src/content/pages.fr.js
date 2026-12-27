// French copy for /privacy and /support. Mirrors the English in pages.js.
const UNITY_POLICY = 'https://unity.com/legal/game-player-app-user-privacy-policy';

export const privacyFr = {
  title: 'Politique de confidentialité',
  intro: [
    'Cette politique s’applique aux jeux publiés par Patrion Digital et à ce site web. En vigueur le 27 décembre 2026.',
    'Certains de nos jeux affichent des publicités, d’autres non. La page d’un jeu sur la boutique indique s’il contient des publicités.',
  ],
  sections: [
    {
      heading: 'Ce qui reste sur votre appareil',
      paragraphs: [
        'Nos jeux peuvent enregistrer votre progression et vos réglages sur votre appareil. Si vous sauvegardez votre appareil, Apple, Google ou votre ordinateur peuvent en conserver une copie dans cette sauvegarde. Supprimer un jeu supprime ce qu’il a enregistré sur cet appareil.',
      ],
    },
    {
      heading: 'Les publicités dans nos jeux',
      paragraphs: [
        'Les jeux qui affichent des publicités utilisent les services publicitaires de Unity : Unity Ads et, dans certains jeux, Unity LevelPlay, qui intègre la technologie ironSource. Lorsqu’un de ces jeux les démarre ou affiche une publicité, Unity peut collecter :',
      ],
      list: [
        'votre adresse IP, qui indique le pays où vous vous trouvez',
        'des identifiants de votre appareil ou du jeu installé dessus, dont l’identifiant publicitaire de votre appareil si vos réglages le permettent',
        'les publicités que vous avez vues et touchées, ainsi que les achats liés aux publicités ou effectués dans le jeu',
        'votre utilisation du jeu, par exemple quand vous jouez et combien de temps',
        'des informations sur votre appareil, comme son modèle, sa langue, la taille de son écran et le type de connexion',
        'des données de performance, comme la vitesse de chargement des publicités',
      ],
      after: [
        'Unity utilise ces données pour choisir et afficher des publicités, mesurer leurs résultats, prévenir la fraude et améliorer son service. Selon vos choix, les publicités peuvent être personnalisées. Unity partage des données, dont l’identifiant publicitaire, avec des partenaires publicitaires. Certaines lois, comme celle de la Californie, peuvent qualifier cela de « vente » ou de « partage » d’informations personnelles.',
        `Unity est responsable de la manière dont il traite ces données. Sa [politique de confidentialité pour les joueurs](${UNITY_POLICY}) (en anglais) liste ses partenaires et précise combien de temps il conserve les données. Unity peut traiter des données en dehors de votre pays.`,
      ],
    },
    {
      heading: 'Vos choix concernant les publicités',
      list: [
        '**Consentement :** lorsque la loi l’exige, par exemple dans l’Espace économique européen, au Royaume-Uni et en Suisse, vous ne voyez des publicités personnalisées que si vous les acceptez. Sinon, vous voyez toujours des publicités, mais elles ne sont pas personnalisées.',
        '**Sur une publicité :** touchez l’icône Unity Data Privacy pour désactiver les publicités personnalisées, consulter les données collectées par Unity ou lui demander de les supprimer. Si un jeu propose ses propres choix publicitaires dans ses réglages, vous pouvez aussi les utiliser.',
        '**Sur iPhone et iPad :** un jeu ne peut utiliser votre identifiant publicitaire que si vous autorisez le suivi lorsque la demande d’Apple s’affiche. Vous pouvez modifier ce choix dans Réglages, sous Confidentialité et sécurité, puis Suivi.',
        '**Sur Android :** vous pouvez supprimer votre identifiant publicitaire dans les paramètres de confidentialité de votre appareil.',
      ],
      after: [
        'Supprimer un jeu met fin à toute collecte de données par ce jeu, mais ne supprime pas les données déjà envoyées.',
      ],
    },
    {
      heading: 'Votre façon de jouer',
      paragraphs: [
        'Certains de nos jeux vous demandent si nous pouvons collecter des données sur votre façon de jouer. Si vous acceptez, nous les utilisons pour comprendre jusqu’où vont les joueurs et décider quoi améliorer ou ajouter. Si vous refusez, rien n’est collecté à cette fin et le jeu fonctionne de la même manière.',
        'Si vous acceptez, nous collectons :',
      ],
      list: [
        'votre progression et votre activité dans le jeu, comme les jours joués, le temps de jeu, les objets achetés et les publicités regardées, y compris les totaux d’avant votre accord',
        'un identifiant du jeu sur votre appareil, et un identifiant que votre appareil attribue à nos jeux',
        'votre adresse IP, qui indique le pays où vous vous trouvez',
        'des informations sur votre appareil, comme son modèle, la version du système, la langue, l’écran, la mémoire, le niveau de batterie et le volume',
      ],
      after: [
        'Unity Analytics collecte et conserve ces données pour nous, et peut les traiter en dehors de votre pays. Par défaut, Unity conserve les données personnelles de ce service pendant 13 mois.',
        'Vous pouvez changer d’avis à tout moment dans les réglages du jeu. Lorsque vous désactivez cette option, le jeu arrête de collecter les données et demande à Unity de supprimer celles qu’il détient. Faites-le avant de supprimer le jeu, car ensuite le jeu ne peut plus envoyer cette demande. Vous pouvez aussi écrire à [support@patrion.xyz](mailto:support@patrion.xyz).',
      ],
    },
    {
      heading: 'Vos droits',
      paragraphs: [
        'Selon l’endroit où vous vivez, vous pouvez avoir le droit d’accéder à vos données personnelles, de les rectifier ou de les supprimer, de vous opposer à leur utilisation, de retirer votre consentement et de déposer une plainte auprès de votre autorité de protection des données. Pour les données liées aux publicités, utilisez l’icône Data Privacy sur une publicité ou écrivez à [DPO@unity3d.com](mailto:DPO@unity3d.com). Pour tout le reste, écrivez à [support@patrion.xyz](mailto:support@patrion.xyz).',
      ],
    },
    {
      heading: 'Ce qu’Apple peut partager avec nous',
      paragraphs: [
        'Si vous avez choisi dans les réglages de votre iPhone de partager des analyses avec les développeurs d’apps, Apple peut nous envoyer des rapports de plantage et des statistiques d’utilisation. Ils ne nous disent pas qui vous êtes. Vous pouvez désactiver ce partage dans Réglages, sous Confidentialité et sécurité, puis Analyse et améliorations. Apple traite ces données selon sa propre politique de confidentialité.',
      ],
    },
    {
      heading: 'Enfants',
      paragraphs: [
        'Nos jeux s’adressent à un public général et ne sont pas destinés aux enfants. Si vous êtes parent et avez une question sur les données de votre enfant, écrivez-nous.',
      ],
    },
    {
      heading: 'Notre site web',
      paragraphs: [
        'Le lien vers la politique de confidentialité dans nos jeux ouvre cette page dans votre navigateur. Notre hébergeur web peut enregistrer des informations techniques courantes sur la visite, comme votre adresse IP, pour faire fonctionner et protéger le site.',
      ],
    },
    {
      heading: 'Si vous nous écrivez',
      paragraphs: [
        'Si vous nous envoyez un e-mail, nous recevons votre adresse et ce que vous écrivez. Nous les utilisons uniquement pour vous répondre, et nous les supprimons si vous le demandez.',
      ],
    },
    {
      heading: 'Modifications',
      paragraphs: [
        'Si un jeu commence à traiter les données différemment, nous mettrons à jour cette page et sa date avant la sortie de cette version.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: ['Patrion Digital, [support@patrion.xyz](mailto:support@patrion.xyz)', '[Assistance](/support/)'],
    },
  ],
};

export const supportFr = {
  title: 'Aide pour nos jeux',
  intro: [
    'Besoin d’aide ou vous avez trouvé un bug ? Écrivez à [support@patrion.xyz](mailto:support@patrion.xyz) en indiquant le nom du jeu, le modèle de votre appareil et la version de son système. Cela nous aide à trouver le problème.',
  ],
  sections: [
    {
      heading: 'Où ma progression est-elle enregistrée ?',
      paragraphs: [
        'Sauf indication contraire dans le jeu, sur votre appareil. Supprimer le jeu supprime alors votre progression, et elle n’est pas synchronisée entre appareils.',
      ],
    },
    {
      heading: 'Pourquoi est-ce que je vois des publicités ?',
      paragraphs: [
        'Les publicités financent certains de nos jeux. La page d’un jeu sur la boutique indique s’il contient des publicités.',
      ],
    },
    {
      heading: 'Pourquoi n’y a-t-il pas de publicité à regarder pour obtenir une récompense ?',
      paragraphs: [
        'Les publicités nécessitent une connexion Internet, qui n’est pas toujours disponible. Veuillez réessayer plus tard.',
      ],
    },
    {
      heading: 'J’ai regardé une publicité mais je n’ai pas reçu de récompense. Que faire ?',
      paragraphs: [
        'Les récompenses ne sont accordées que si la publicité a été lue assez longtemps. Si c’était le cas et que la récompense manque, écrivez-nous en indiquant le nom du jeu et à peu près quand c’est arrivé.',
      ],
    },
    {
      heading: 'Comment désactiver les publicités personnalisées ?',
      paragraphs: [
        'Touchez l’icône Unity Data Privacy sur une publicité. Si le jeu propose des choix publicitaires dans ses réglages, vous pouvez aussi les utiliser.',
      ],
    },
    {
      heading: 'Puis-je arrêter de partager ma façon de jouer ?',
      paragraphs: [
        'Oui. Si le jeu collecte ces données, ses réglages comportent un interrupteur pour cela. Le désactiver demande aussi la suppression des données, donc faites-le avant de supprimer le jeu.',
      ],
    },
    {
      heading: 'Comment désactiver le son ou les vibrations ?',
      paragraphs: ['Consultez les réglages du jeu.'],
    },
  ],
  outro: ['[Politique de confidentialité](/privacy/)'],
};
