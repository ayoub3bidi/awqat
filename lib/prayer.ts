import { Coordinates, HighLatitudeRule, Madhab, Prayer, PrayerTimes } from 'adhan'
import { type Madhab as MadhabId, type MethodId, paramsFor } from './presets'

export type PrayerName = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'
export const PRAYERS: PrayerName[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']

/** What the prayer math needs. Settings in lib/settings.ts is a superset. */
export type PrayerInput = {
  lat: number
  lng: number
  tz: string
  method: MethodId
  madhab: MadhabId
  adjustments: Record<PrayerName, number>
}

export type TimeRow = { name: PrayerName | 'sunrise'; time: Date; past: boolean; next: boolean }

/**
 * The calendar day in `tz` as a local-midnight Date. adhan-js reads the day from the Date's
 * local fields (the machine's timezone), so passing `now` gives the wrong day for a location in
 * another timezone near midnight. `plusDays` moves by calendar days, so it's safe on DST days.
 */
export function dayIn(tz: string, now: Date, plusDays = 0): Date {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  )
  return new Date(Number(p.year), Number(p.month) - 1, Number(p.day) + plusDays)
}

export function buildParams(s: PrayerInput) {
  const params = paramsFor(s.method)
  params.madhab = s.madhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi
  params.highLatitudeRule = HighLatitudeRule.recommended(new Coordinates(s.lat, s.lng))
  // Method offsets stay in params.methodAdjustments; user offsets go here, so neither overwrites.
  Object.assign(params.adjustments, s.adjustments)
  return params
}

function timesFor(s: PrayerInput, now: Date, plusDays = 0) {
  return new PrayerTimes(new Coordinates(s.lat, s.lng), dayIn(s.tz, now, plusDays), buildParams(s))
}

export function computeNext(s: PrayerInput, now: Date): { name: PrayerName; time: Date } {
  const pt = timesFor(s, now)
  const next = pt.nextPrayer(now)
  if (next === Prayer.None) return { name: 'fajr', time: timesFor(s, now, 1).fajr } // after Isha
  const name = next === Prayer.Sunrise ? 'dhuhr' : next // sunrise is not a prayer
  return { name, time: pt.timeForPrayer(name) as Date }
}

/** Today's five prayers plus sunrise (shown as a small row), in the location's calendar day. */
export function todaysTimes(s: PrayerInput, now: Date): TimeRow[] {
  const pt = timesFor(s, now)
  const next = computeNext(s, now)
  const rows: TimeRow['name'][] = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']
  return rows.map((name) => {
    const time = pt[name]
    return { name, time, past: time <= now, next: time.getTime() === next.time.getTime() }
  })
}

/** Badge countdown, at most 4 characters: `23m`, `1h23`, `10h`. */
export function formatCountdown(ms: number): string {
  const m = Math.max(0, Math.ceil(ms / 60_000))
  if (m >= 600) return `${Math.floor(m / 60)}h`
  if (m >= 60) return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`
  return `${m}m`
}
