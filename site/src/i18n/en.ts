import type { Messages } from './types'

const en: Messages = {
  brand: 'Awqat',
  wordmark: 'Awqat',
  navPrivacy: 'Privacy',
  navHome: 'Home',
  langLabel: 'Language',
  themeLabel: 'Toggle light and dark theme',
  ctaChrome: 'Add to Chrome',
  ctaFirefox: 'Add to Firefox',
  meta: {
    homeTitle: 'Awqat – Prayer time countdown for your browser',
    homeDesc:
      'A countdown to the next prayer in your browser toolbar. Free and open source, for Chrome and Firefox, in English, French and Arabic.',
    privacyTitle: 'Privacy policy – Awqat',
    privacyDesc: 'What Awqat stores, what leaves your device, and why it asks for each permission.',
  },
  heroTitle: 'The next prayer, one glance away.',
  heroSub:
    'Awqat puts a countdown to the next prayer in your browser toolbar, then glows softly and lets you know when it’s time. No dashboard, no ads, no account.',
  heroMeta: 'Free · Open source',
  heroImgLabel: 'Browser toolbar with the Awqat icon and the popup listing today’s prayer times',
  storyKicker: 'The icon',
  storyTitle: 'Five dots. Five prayers. One mihrab.',
  storyBody:
    'Each dot is a prayer, from Fajr to Isha. Together they draw the arch of a mihrab. The amber dot is the prayer coming next, and it moves along the arch through the day.',
  storyImgLabel: 'The Awqat icon: five dots forming a mihrab arch',
  prayers: ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'],
  featTitle: 'Small on purpose',
  features: [
    {
      icon: 'toolbar',
      title: 'Lives in your toolbar',
      body: 'In the last half hour before each prayer, a badge counts down the minutes. Pick 15 min, 1 h or always instead. Hover it for the exact time.',
    },
    {
      icon: 'glow',
      title: 'Glows and notifies when it’s time',
      body: 'At each prayer the badge pulses for one minute and a notification appears. Turn either off if you prefer quiet.',
    },
    {
      icon: 'adhan',
      title: 'The adhan on your page',
      body: 'Optional, and off by default. At prayer time the page dims and the adhan, its du’a and a hadith appear line by line, silently, for a minute. Esc closes it.',
    },
    {
      icon: 'calendar',
      title: 'Hijri date and Jumu’ah',
      body: 'The popup shows today’s Hijri date, which you can shift by a day or two to match your country’s moon sighting. On Fridays, Dhuhr is named Jumu’ah.',
    },
    {
      icon: 'pin',
      title: 'Right for where you pray',
      body: 'Times are computed on your device from your location. The method is picked from your country, and you can shift any prayer by a few minutes to match your mosque.',
    },
    {
      icon: 'lang',
      title: 'Speaks your language',
      body: 'English, French and Arabic, with a full right-to-left layout.',
    },
    {
      icon: 'theme',
      title: 'Light and dark',
      body: 'Follows your browser’s theme, or pick one yourself.',
    },
    {
      icon: 'shield',
      title: 'Private by design',
      body: 'No account, no analytics, no ads. Prayer times are computed on your device.',
    },
  ],
  privTitle: 'What leaves your device',
  privLink: 'Read the privacy policy',
  privItems: [
    'Your coordinates, once, when you tap “Use my location”, to find your city’s name (BigDataCloud).',
    'The text you type when you search for a city (Open-Meteo).',
    'Nothing else. Prayer times are computed offline, on your device.',
  ],
  videoTitle: 'See it in action',
  videoLabel: 'Watch the Awqat video on YouTube',
  ossTitle: 'Free and open source',
  ossBody: 'MIT licensed. Read the code, report a bug, or help translate it into your language.',
  ossCode: 'View on GitHub',
  ossSponsor: 'Sponsor',
  sister: {
    kicker: 'Also by me',
    title: 'SeekLess',
    body: 'Keep your place in long videos. SeekLess locks YouTube’s seek bar and seek keys with one click.',
    cta: 'Learn more',
  },
  footMade: 'Made by',
  footCopy: '© 2026 Awqat',
  popup: {
    settings: 'Settings',
    hijri: 'Jumada II 25, 1448 AH',
    location: 'El Kef, Tunisia',
    next: 'Next prayer',
    at: 'at 14:56',
    sunrise: 'Sunrise',
    footer: 'Tunisia · computed on your device',
  },
}

export default en
