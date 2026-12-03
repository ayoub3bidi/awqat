import ar from './ar'
import en, { type Messages } from './en'
import fr from './fr'

export type Lang = 'en' | 'fr' | 'ar'
export type { Messages }

export const messages: Record<Lang, Messages> = { en, fr, ar }

/** `auto` follows the browser UI language (pass `browser.i18n.getUILanguage()`). */
export function resolveLang(setting: 'auto' | Lang, uiLang: string): Lang {
  if (setting !== 'auto') return setting
  const base = uiLang.toLowerCase().split('-')[0]
  return base === 'ar' || base === 'fr' ? base : 'en'
}

export function dirFor(lang: Lang) {
  return lang === 'ar' ? 'rtl' : 'ltr'
}

/** `15:42` in the location's timezone, Western digits in every language. */
export function formatTime(date: Date, lang: Lang, tz: string): string {
  return new Intl.DateTimeFormat(lang, {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    numberingSystem: 'latn',
  }).format(date)
}
