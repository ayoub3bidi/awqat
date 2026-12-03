import { formatTime } from '../lib/i18n'
import type { PrayerInput } from '../lib/prayer'

export const NO_ADJ = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }

export const TUNIS: PrayerInput = {
  lat: 36.8065,
  lng: 10.1815,
  tz: 'Africa/Tunis',
  method: 'Tunisia',
  madhab: 'shafi',
  adjustments: NO_ADJ,
}

/** `HH:MM` in tz. */
export const hm = (d: Date, tz: string) => formatTime(d, 'en', tz)
/** `YYYY-MM-DD` in tz. */
export const ymd = (d: Date, tz: string) => d.toLocaleDateString('en-CA', { timeZone: tz })
