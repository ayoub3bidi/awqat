import type { Messages } from './types'

// Narrow no-break space before « ; : ? ! » and inside guillemets, per French typography.
const nb = '\u202f'

const fr: Messages = {
  brand: 'Awqat',
  wordmark: 'Awqat',
  navPrivacy: 'Confidentialité',
  navHome: 'Accueil',
  langLabel: 'Langue',
  themeLabel: 'Basculer entre thème clair et sombre',
  ctaChrome: 'Ajouter à Chrome',
  ctaFirefox: 'Ajouter à Firefox',
  meta: {
    homeTitle: 'Awqat – Le compte à rebours des prières dans votre navigateur',
    homeDesc:
      'Un compte à rebours jusqu’à la prochaine prière, dans la barre d’outils de votre navigateur. Gratuit et open source, pour Chrome et Firefox, en français, anglais et arabe.',
    privacyTitle: 'Politique de confidentialité – Awqat',
    privacyDesc:
      'Ce qu’Awqat enregistre, ce qui quitte votre appareil, et pourquoi chaque autorisation est demandée.',
  },
  heroTitle: 'La prochaine prière, d’un coup d’œil.',
  heroSub:
    'Awqat affiche un compte à rebours jusqu’à la prochaine prière dans la barre d’outils de votre navigateur, puis s’illumine doucement et vous prévient quand l’heure arrive. Pas de tableau de bord, pas de pub, pas de compte.',
  heroMeta: 'Gratuit · Open source',
  heroImgLabel:
    'Barre d’outils du navigateur avec l’icône Awqat et la fenêtre listant les horaires de prière du jour',
  storyKicker: 'L’icône',
  storyTitle: 'Cinq points. Cinq prières. Un mihrab.',
  storyBody:
    'Chaque point est une prière, de Fajr à Isha. Ensemble, ils dessinent l’arc d’un mihrab. Le point ambré marque la prochaine prière et avance le long de l’arc au fil de la journée.',
  storyImgLabel: `L’icône Awqat${nb}: cinq points qui forment l’arc d’un mihrab`,
  prayers: ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'],
  featTitle: 'Petit, et c’est voulu',
  features: [
    {
      icon: 'toolbar',
      title: 'Dans votre barre d’outils',
      body: 'Dans la dernière demi-heure avant chaque prière, un badge décompte les minutes. Choisissez plutôt 15 min, 1 h ou en permanence. Survolez-le pour voir l’heure exacte.',
    },
    {
      icon: 'glow',
      title: 'S’illumine et vous prévient',
      body: 'À chaque prière, le badge pulse pendant une minute et une notification s’affiche. Vous pouvez couper l’un ou l’autre si vous préférez le calme.',
    },
    {
      icon: 'adhan',
      title: 'L’adhan sur votre page',
      body: 'Facultatif, et désactivé par défaut. À l’heure de la prière, la page s’assombrit et l’adhan, son invocation et un hadith s’affichent ligne par ligne, sans son, pendant une minute. Échap le ferme.',
    },
    {
      icon: 'calendar',
      title: 'Date hégirienne et Joumou’a',
      body: 'La fenêtre affiche la date hégirienne du jour, que vous pouvez décaler d’un ou deux jours pour suivre l’observation du croissant dans votre pays. Le vendredi, Dhuhr devient Joumou’a.',
    },
    {
      icon: 'pin',
      title: 'Juste, là où vous priez',
      body: 'Les horaires sont calculés sur votre appareil à partir de votre position. La méthode est choisie selon votre pays, et vous pouvez décaler chaque prière de quelques minutes pour suivre votre mosquée.',
    },
    {
      icon: 'lang',
      title: 'Parle votre langue',
      body: 'Français, anglais et arabe, avec une mise en page entièrement de droite à gauche pour l’arabe.',
    },
    {
      icon: 'theme',
      title: 'Clair et sombre',
      body: 'Suit le thème de votre navigateur, ou choisissez vous-même.',
    },
    {
      icon: 'shield',
      title: 'Respecte votre vie privée',
      body: 'Pas de compte, pas de statistiques, pas de pub. Les horaires sont calculés sur votre appareil.',
    },
  ],
  privTitle: 'Ce qui quitte votre appareil',
  privLink: 'Lire la politique de confidentialité',
  privItems: [
    `Vos coordonnées, une seule fois, quand vous touchez «${nb}Utiliser ma position${nb}», pour trouver le nom de votre ville (BigDataCloud).`,
    'Le texte que vous tapez quand vous cherchez une ville (Open-Meteo).',
    'Rien d’autre. Les horaires de prière sont calculés hors ligne, sur votre appareil.',
  ],
  videoTitle: 'Awqat en action',
  videoLabel: 'Regarder la vidéo d’Awqat sur YouTube',
  ossTitle: 'Gratuit et open source',
  ossBody:
    'Sous licence MIT. Lisez le code, signalez un bug ou aidez à le traduire dans votre langue.',
  ossCode: 'Voir sur GitHub',
  ossSponsor: 'Soutenir',
  sister: {
    kicker: 'Du même auteur',
    title: 'SeekLess',
    body: 'Ne perdez plus le fil des longues vidéos. SeekLess verrouille la barre de progression et les touches de navigation de YouTube en un clic.',
    cta: 'En savoir plus',
  },
  footMade: 'Fait par',
  footCopy: '© 2026 Awqat',
  popup: {
    settings: 'Réglages',
    hijri: '25 joumada ath-thania 1448 AH',
    location: 'Le Kef, Tunisie',
    next: 'Prochaine prière',
    at: 'à 14:56',
    sunrise: 'Lever du soleil',
    footer: 'Tunisie · calculé sur votre appareil',
  },
}

export default fr
