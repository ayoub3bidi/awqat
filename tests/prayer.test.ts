import { describe, expect, it } from 'vitest'
import {
  computeNext,
  countdownParts,
  formatCountdown,
  type PrayerInput,
  todaysTimes,
} from '../lib/prayer'
import { hm, NO_ADJ, TUNIS, ymd } from './helpers'

// Tunis is UTC+1 all year; 19 Nov 2026: Fajr 05:31, sunrise 07:01, Dhuhr 12:05, Isha 18:38.
const tunis = (h: number, m = 0, day = 19) => new Date(Date.UTC(2026, 10, day, h - 1, m))

describe('computeNext', () => {
  it('before Fajr: Fajr', () => {
    const next = computeNext(TUNIS, tunis(3))
    expect([next.name, hm(next.time, TUNIS.tz)]).toEqual(['fajr', '05:31'])
  })

  it('between Fajr and sunrise: Dhuhr, never sunrise', () => {
    const next = computeNext(TUNIS, tunis(6))
    expect([next.name, hm(next.time, TUNIS.tz)]).toEqual(['dhuhr', '12:05'])
  })

  it("after Isha: tomorrow's Fajr", () => {
    const next = computeNext(TUNIS, tunis(20))
    expect(next.name).toBe('fajr')
    expect([ymd(next.time, TUNIS.tz), hm(next.time, TUNIS.tz)]).toEqual(['2026-11-20', '05:32'])
  })
})

describe('todaysTimes', () => {
  it('flags past rows and the next prayer', () => {
    const rows = todaysTimes(TUNIS, tunis(13))
    expect(rows.map((r) => [r.name, r.past, r.next])).toEqual([
      ['fajr', true, false],
      ['sunrise', true, false],
      ['dhuhr', true, false],
      ['asr', false, true],
      ['maghrib', false, false],
      ['isha', false, false],
    ])
  })

  it('a user adjustment moves only that prayer', () => {
    const now = tunis(13)
    const base = todaysTimes(TUNIS, now)
    const moved = todaysTimes({ ...TUNIS, adjustments: { ...NO_ADJ, asr: 3 } }, now)
    const diffs = moved.map((r, i) => (r.time.getTime() - (base[i]?.time.getTime() ?? 0)) / 60_000)
    expect(diffs).toEqual([0, 0, 0, 3, 0, 0])
  })

  it('London on 21 June: the high-latitude rule keeps Fajr and Isha valid', () => {
    const london: PrayerInput = {
      ...TUNIS,
      lat: 51.5074,
      lng: -0.1278,
      tz: 'Europe/London',
      method: 'MuslimWorldLeague',
    }
    const rows = todaysTimes(london, new Date(Date.UTC(2026, 5, 21, 12)))
    for (const r of rows) expect(Number.isNaN(r.time.getTime())).toBe(false)
    const times = rows.map((r) => r.time.getTime())
    expect(times).toEqual([...times].sort((a, b) => a - b))
  })

  describe('Europe/Paris on DST days', () => {
    const paris: PrayerInput = {
      ...TUNIS,
      lat: 48.8566,
      lng: 2.3522,
      tz: 'Europe/Paris',
      method: 'MuslimWorldLeague',
    }
    for (const day of ['2026-03-29', '2026-10-25']) {
      it(`${day}: every time falls on that day, in order`, () => {
        const rows = todaysTimes(paris, new Date(`${day}T12:00:00Z`))
        expect(rows.map((r) => ymd(r.time, paris.tz))).toEqual(Array(6).fill(day))
        const times = rows.map((r) => r.time.getTime())
        expect(times).toEqual([...times].sort((a, b) => a - b))
      })

      it(`${day}: after Isha the night before, next is that day's Fajr`, () => {
        const eve = new Date(`${day}T00:00:00Z`) // 01:00 or 02:00 in Paris, already the DST day
        const night = new Date(eve.getTime() - 2 * 3_600_000) // the evening before
        const next = computeNext(paris, night)
        expect([next.name, ymd(next.time, paris.tz)]).toEqual(['fajr', day])
      })
    }
  })

  // Machine is on New York time (vitest.config.ts); the location's calendar day must win.
  it("Makkah location at 23:30 New York: Makkah's next day, and its Dhuhr", () => {
    const makkah: PrayerInput = {
      ...TUNIS,
      lat: 21.4225,
      lng: 39.8262,
      tz: 'Asia/Riyadh',
      method: 'UmmAlQura',
    }
    const now = new Date('2026-11-19T23:30:00-05:00') // 07:30 on 20 Nov in Makkah
    expect(todaysTimes(makkah, now).map((r) => ymd(r.time, makkah.tz))).toEqual(
      Array(6).fill('2026-11-20'),
    )
    const next = computeNext(makkah, now)
    expect([next.name, ymd(next.time, makkah.tz)]).toEqual(['dhuhr', '2026-11-20'])
  })

  it("Auckland location while New York is a day behind: Auckland's day", () => {
    const auckland: PrayerInput = {
      ...TUNIS,
      lat: -36.8485,
      lng: 174.7633,
      tz: 'Pacific/Auckland',
      method: 'MuslimWorldLeague',
    }
    const now = new Date('2026-11-19T08:00:00-05:00') // 02:00 on 20 Nov in Auckland
    expect(todaysTimes(auckland, now).map((r) => ymd(r.time, auckland.tz))).toEqual(
      Array(6).fill('2026-11-20'),
    )
    const next = computeNext(auckland, now)
    expect([next.name, ymd(next.time, auckland.tz)]).toEqual(['fajr', '2026-11-20'])
  })
})

describe('formatCountdown', () => {
  const min = 60_000
  it.each([
    [30_000, '1m'],
    [59 * min, '59m'],
    [60 * min, '1h00'],
    [83 * min, '1h23'],
    [599 * min, '9h59'],
    [600 * min, '10h'],
    [-5 * min, '0m'],
  ])('%i ms → %s', (ms, text) => expect(formatCountdown(ms)).toBe(text))
})

describe('countdownParts', () => {
  const min = 60_000
  it('rounds up to the minute like the badge, so popup and badge agree', () => {
    expect(countdownParts(83 * min - 30_000)).toEqual({ h: 1, m: 23 })
    expect(countdownParts(1)).toEqual({ h: 0, m: 1 })
    expect(countdownParts(-1)).toEqual({ h: 0, m: 0 })
  })
})
