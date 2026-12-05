import { Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from 'adhan'
import { type Madhab as MadhabId, type MethodId, paramsFor } from './presets'
import { liveZone } from './tz-country'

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

export type TimeRow = {
  name: PrayerName | 'sunrise'
  time: Date
  past: boolean
  next: boolean
  /** No such time today: polar day or night, where the sun never crosses the needed angle. */
  invalid?: boolean
  /** Tomorrow's first prayer, listed after Isha. */
  tomorrow?: boolean
}

const valid = (d: Date) => !Number.isNaN(d.getTime())

/**
 * The calendar day in `tz` as a local-midnight Date. adhan-js reads the day from the Date's
 * local fields (the machine's timezone), so passing `now` gives the wrong day for a location in
 * another timezone near midnight. `plusDays` moves by calendar days, so it's safe on DST days.
 */
export function dayIn(tz: string, now: Date, plusDays = 0): Date {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: liveZone(tz),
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

/**
 * The first of today's or tomorrow's five prayers still ahead. Times adhan can't compute (polar
 * night has no Maghrib) are skipped; null only when none is valid in two days.
 */
export function computeNext(s: PrayerInput, now: Date): { name: PrayerName; time: Date } | null {
  for (const plusDays of [0, 1]) {
    const pt = timesFor(s, now, plusDays)
    for (const name of PRAYERS) {
      const time = pt[name]
      if (valid(time) && time > now) return { name, time }
    }
  }
  return null
}

/**
 * Today's five prayers plus sunrise (shown as a small row), in the location's calendar day. When
 * the next prayer is tomorrow's (after Isha), it is added at the end as the highlighted row.
 */
export function todaysTimes(s: PrayerInput, now: Date): TimeRow[] {
  const pt = timesFor(s, now)
  const next = computeNext(s, now)
  const rows: TimeRow['name'][] = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']
  const today: TimeRow[] = rows.map((name) => {
    const time = pt[name]
    if (!valid(time)) return { name, time, past: false, next: false, invalid: true }
    return { name, time, past: time <= now, next: time.getTime() === next?.time.getTime() }
  })
  if (next && !today.some((r) => r.next)) {
    today.push({ name: next.name, time: next.time, past: false, next: true, tomorrow: true })
  }
  return today
}

/** True for a Dhuhr that falls on a Friday in the location's timezone: it is Jumu'ah. */
export function isJumuah(name: TimeRow['name'], time: Date, tz: string): boolean {
  if (name !== 'dhuhr' || !valid(time)) return false
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: liveZone(tz), weekday: 'short' })
  return weekday.format(time) === 'Fri'
}

/** The message key for a prayer's name: `jumuah` for a Friday Dhuhr. */
export const nameKey = <N extends TimeRow['name']>(name: N, time: Date, tz: string) =>
  isJumuah(name, time, tz) ? 'jumuah' : name

/**
 * The Hijri day as a local-midnight Date (format it with `formatHijri`). The Islamic day starts
 * at Maghrib, so from Maghrib on it is the next day; `hijriOffset` matches local moon sighting.
 */
export function hijriDay(s: PrayerInput & { hijriOffset: number }, now: Date): Date {
  const maghrib = timesFor(s, now).maghrib
  const afterMaghrib = valid(maghrib) && now >= maghrib
  return dayIn(s.tz, now, (afterMaghrib ? 1 : 0) + s.hijriOffset)
}

/** Whole hours and minutes left, minutes rounded up: the badge and the popup share this rule. */
export function countdownParts(ms: number): { h: number; m: number } {
  const total = Math.max(0, Math.ceil(ms / 60_000))
  return { h: Math.floor(total / 60), m: total % 60 }
}

/** Popup's live countdown, `−01:35:12`; seconds round up so it reads 00:00:00 exactly at prayer time. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const pad = (n: number) => String(n).padStart(2, '0')
  return `−${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`
}

/**
 * Badge countdown, 2 characters at most (wider text gets clipped): total minutes up to 99
 * (`23`, `80`), then whole hours: `1h`–`9h`, and a bare `10`–`23` from ten hours on.
 */
export function formatCountdown(ms: number): string {
  const { h, m } = countdownParts(ms)
  const total = h * 60 + m
  if (total < 100) return String(total)
  return h < 10 ? `${h}h` : String(h)
}
