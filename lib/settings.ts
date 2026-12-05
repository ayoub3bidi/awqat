import { storage } from 'wxt/utils/storage'
import type { Lang } from './i18n'
import type { PrayerName } from './prayer'
import { type Madhab, type MethodId, presetFor } from './presets'

export type BadgeWindow = 15 | 30 | 60 | 'always'
export const BADGE_WINDOWS: BadgeWindow[] = [15, 30, 60, 'always']

export type Settings = {
  lat: number | null
  lng: number | null
  /** IANA timezone of the location, not of the machine. */
  tz: string
  /** Fallback place name, for "My location" and settings saved before `city` existed. */
  label: string
  /** The city's own name; the country part of the label follows the UI language. */
  city: string
  country: string | null
  method: MethodId
  /** 'auto' lets a location change re-pick the preset; 'user' means the user chose it by hand. */
  methodSource: 'auto' | 'user'
  madhab: Madhab
  adjustments: Record<PrayerName, number>
  glow: boolean
  notify: boolean
  /** The in-page adhan overlay; needs the optional `<all_urls>` permission too. */
  adhanOverlay: boolean
  /** Minutes before a prayer that the badge shows the countdown. */
  badgeWindow: BadgeWindow
  /** Days to shift the Hijri date to match the local moon-sighting announcement. */
  hijriOffset: number
  lang: 'auto' | Lang
  theme: 'system' | 'light' | 'dark'
}

export const DEFAULTS: Settings = {
  lat: null,
  lng: null,
  tz: 'UTC',
  label: '',
  city: '',
  country: null,
  method: 'MuslimWorldLeague',
  methodSource: 'auto',
  madhab: 'shafi',
  adjustments: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 },
  glow: true,
  notify: true,
  adhanOverlay: false,
  badgeWindow: 30,
  hijriOffset: 0,
  lang: 'auto',
  theme: 'system',
}

export const MAX_ADJUSTMENT = 30
export const MAX_HIJRI_OFFSET = 2

export const settingsItem = storage.defineItem<Settings>('sync:settings', {
  fallback: DEFAULTS,
  version: 3,
  // v2 added city, notify, badgeWindow and hijriOffset; v3 added adhanOverlay.
  migrations: {
    2: (old: Partial<Settings>) => ({ ...DEFAULTS, ...old }),
    3: (old: Partial<Settings>) => ({ ...DEFAULTS, ...old }),
  },
})
/** Set once the user closes the "pin Awqat" hint. */
export const pinHintDismissedItem = storage.defineItem<boolean>('local:pinHintDismissed', {
  fallback: false,
})
export const glowUntilItem = storage.defineItem<number>('session:glowUntil', { fallback: 0 })
/** The toolbar icon last set, so setIcon only runs when the next prayer changes. */
export const lastIconItem = storage.defineItem<PrayerName>('session:lastIcon')

export const getSettings = () => settingsItem.getValue()
export const watchSettings = (cb: (next: Settings, prev: Settings) => void) =>
  settingsItem.watch(cb)

const clamp = (n: number, max = MAX_ADJUSTMENT) => Math.max(-max, Math.min(max, Math.round(n)))

/**
 * Merge a patch into the stored settings. Adjustments are clamped to ±30 min, the Hijri offset
 * to ±2 days. A new location
 * re-picks method and madhab from its country, unless the user chose the method by hand.
 */
export async function updateSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = await settingsItem.getValue()
  const next: Settings = { ...current, ...patch }
  next.adjustments = Object.fromEntries(
    Object.entries({ ...current.adjustments, ...patch.adjustments }).map(([k, v]) => [k, clamp(v)]),
  ) as Settings['adjustments']
  next.hijriOffset = clamp(next.hijriOffset, MAX_HIJRI_OFFSET)
  const moved = patch.lat !== undefined || patch.lng !== undefined || patch.country !== undefined
  if (moved && next.methodSource === 'auto') {
    Object.assign(next, presetFor(next.country ?? undefined))
  }
  await settingsItem.setValue(next)
  return next
}
