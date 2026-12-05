import { liveZone } from '../tz-country'
import ar from './ar'
import en, { type Messages } from './en'
import fr from './fr'

export type Lang = 'en' | 'fr' | 'ar'
export type { Messages }

export const messages: Record<Lang, Messages> = { en, fr, ar }

/** Each language in its own script, so people can find theirs from any UI language. */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français', ar: 'العربية' }

/** `auto` follows the browser UI language (pass `browser.i18n.getUILanguage()`). */
export function resolveLang(setting: 'auto' | Lang, uiLang: string): Lang {
  if (setting !== 'auto') return setting
  const base = uiLang.toLowerCase().split('-')[0]
  return base === 'ar' || base === 'fr' ? base : 'en'
}

export function dirFor(lang: Lang) {
  return lang === 'ar' ? 'rtl' : 'ltr'
}

/** `15:42` in the location's timezone, Western digits in every language. `—` for a time adhan
 * couldn't compute (polar night), instead of the RangeError Intl throws. */
export function formatTime(date: Date, lang: Lang, tz: string): string {
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat(lang, {
    timeZone: liveZone(tz),
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    numberingSystem: 'latn',
  }).format(date)
}

/** A Hijri day from `hijriDay` (a local-midnight Date) on the Umm al-Qura calendar, Western digits. */
export function formatHijri(day: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(`${lang}-u-ca-islamic-umalqura-nu-latn`, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(day)
}
