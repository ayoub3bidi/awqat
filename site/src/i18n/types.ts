export type Lang = 'en' | 'fr' | 'ar'
export type Page = 'home' | 'privacy'

export const langs: Lang[] = ['en', 'fr', 'ar']

export type FeatureIcon =
  | 'toolbar'
  | 'glow'
  | 'adhan'
  | 'calendar'
  | 'pin'
  | 'lang'
  | 'theme'
  | 'shield'

export type Messages = {
  brand: string
  /** Header wordmark (Arabic carries tashkil). */
  wordmark: string
  themeLabel: string
  navPrivacy: string
  navHome: string
  langLabel: string
  ctaChrome: string
  ctaFirefox: string
  meta: { homeTitle: string; homeDesc: string; privacyTitle: string; privacyDesc: string }
  heroTitle: string
  heroSub: string
  heroMeta: string
  heroImgLabel: string
  storyKicker: string
  storyTitle: string
  storyBody: string
  storyImgLabel: string
  /** Fajr, Dhuhr, Asr, Maghrib, Isha */
  prayers: [string, string, string, string, string]
  featTitle: string
  features: { icon: FeatureIcon; title: string; body: string }[]
  privTitle: string
  privLink: string
  privItems: string[]
  videoTitle: string
  videoLabel: string
  ossTitle: string
  ossBody: string
  ossCode: string
  ossSponsor: string
  /** Banner promoting the sister extension. */
  sister: { kicker: string; title: string; body: string; cta: string }
  footMade: string
  footCopy: string
  popup: {
    settings: string
    /** Today's Hijri date, as the popup header shows it under the name. */
    hijri: string
    location: string
    next: string
    at: string
    sunrise: string
    footer: string
  }
}
