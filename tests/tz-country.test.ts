import { expect, it } from 'vitest'
import { countryFromTimezone, liveZone } from '../lib/tz-country'

it.each([
  ['Africa/Tunis', 'TN'],
  ['Africa/Casablanca', 'MA'],
  ['America/Toronto', 'CA'],
  ['America/Indiana/Indianapolis', 'US'],
  ['Europe/London', 'GB'],
  ['Asia/Jakarta', 'ID'],
  ['Mars/Olympus_Mons', undefined],
])('%s → %s', (tz, cc) => expect(countryFromTimezone(tz)).toBe(cc))

it.each([
  ['Africa/Casablanca', 'UTC'],
  ['Africa/El_Aaiun', 'UTC'],
  ['Africa/Tunis', 'Africa/Tunis'],
])('liveZone(%s) → %s', (tz, zone) => expect(liveZone(tz)).toBe(zone))
