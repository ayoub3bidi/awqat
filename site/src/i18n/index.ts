import ar from './ar'
import en from './en'
import fr from './fr'
import type { Lang, Messages, Page } from './types'

export { langs } from './types'

export const messages: Record<Lang, Messages> = { en, fr, ar }

export const SITE_URL = 'https://awqat.ayoub3bidi.me'
export const REPO_URL = 'https://github.com/ayoub3bidi/awqat'
export const SPONSOR_URL = 'https://github.com/sponsors/ayoub3bidi'
export const SISTER_URL = 'https://seekless.ayoub3bidi.me'
export const AUTHOR_URL = 'https://github.com/ayoub3bidi'
export const CHROME_URL =
  'https://chromewebstore.google.com/detail/odhdbaelkeelbdfneobllbekmmpaihpd'
export const FIREFOX_URL = 'https://addons.mozilla.org/firefox/addon/awqat/'
export const VIDEO_URL = 'https://www.youtube.com/watch?v=nHUHVwobUac'

export function dir(lang: Lang) {
  return lang === 'ar' ? 'rtl' : 'ltr'
}

/** Root-relative path of a page: /, /fr/, /ar/, /privacy, /fr/privacy, /ar/privacy */
export function href(lang: Lang, page: Page) {
  const prefix = lang === 'en' ? '' : `/${lang}`
  return page === 'home' ? `${prefix}/` : `${prefix}/privacy`
}
