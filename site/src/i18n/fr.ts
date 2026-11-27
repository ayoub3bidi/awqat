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
    'Awqat affiche un compte à rebours jusqu’à la prochaine prière dans la barre d’outils de votre navigateur, et s’illumine doucement quand l’heure arrive. Pas de tableau de bord, pas de pub, pas de compte.',
  heroMeta: 'Gratuit · Open source',
  heroImgLabel:
    'Barre d’outils du navigateur avec le badge Awqat affichant 1h23 et la fenêtre listant les horaires de prière du jour',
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
      body: 'Un badge décompte le temps jusqu’à la prochaine prière, minute par minute. Survolez-le pour voir l’heure exacte.',
    },
    {
      icon: 'glow',
      title: 'S’illumine à l’heure',
      body: 'Le badge pulse pendant une minute à chaque prière. Vous pouvez le couper si vous préférez le calme.',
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
      body: 'Pas de compte, pas de statistiques, pas de pub. Votre position reste dans votre navigateur.',
    },
  ],
  privTitle: 'Ce qui quitte votre appareil',
  privLink: 'Lire la politique de confidentialité',
  privItems: [
    `Vos coordonnées, une seule fois, quand vous touchez «${nb}Utiliser ma position${nb}», pour trouver le nom de votre ville (BigDataCloud).`,
    'Le texte que vous tapez quand vous cherchez une ville (Open-Meteo).',
    'Rien d’autre. Les horaires de prière sont calculés hors ligne, sur votre appareil.',
  ],
  ossTitle: 'Gratuit et open source',
  ossBody:
    'Sous licence MIT. Lisez le code, signalez un bug ou aidez à le traduire dans votre langue.',
  ossCode: 'Voir sur GitHub',
  ossSponsor: 'Soutenir',
  footMade: 'Fait par',
  footCopy: '© 2026 Awqat',
  popup: {
    settings: 'Réglages',
    location: 'Le Kef, Tunisie',
    next: 'Prochaine prière',
    countdown: '1h 23min',
    at: 'à 14:56',
    sunrise: 'Lever du soleil',
    footer: 'Méthode tunisienne · calculé sur votre appareil',
  },
}

export default fr
