import { expect, it } from 'vitest'
import { dirFor, formatTime, messages, resolveLang } from '../lib/i18n'

it('formats times with Western digits, in the location timezone, in every language', () => {
  const t = new Date('2026-11-19T14:42:00Z') // 15:42 in Tunis
  expect(formatTime(t, 'ar', 'Africa/Tunis')).toBe('15:42')
  expect(formatTime(t, 'fr', 'Africa/Tunis')).toBe('15:42')
  expect(formatTime(t, 'en', 'Africa/Tunis')).toBe('15:42')
})

it('shows Morocco on GMT even where the browser tzdata still says GMT+1', () => {
  const t = new Date('2026-11-19T14:42:00Z')
  expect(formatTime(t, 'en', 'Africa/Casablanca')).toBe('14:42')
  expect(formatTime(t, 'ar', 'Africa/El_Aaiun')).toBe('14:42')
})

it('resolves auto from the browser language, else keeps the choice', () => {
  expect(resolveLang('auto', 'ar-TN')).toBe('ar')
  expect(resolveLang('auto', 'fr-CA')).toBe('fr')
  expect(resolveLang('auto', 'de')).toBe('en')
  expect(resolveLang('fr', 'ar')).toBe('fr')
  expect(dirFor('ar')).toBe('rtl')
})

it('keeps Latin badge names to 3 letters, since a 4th gets clipped', () => {
  for (const lang of ['en', 'fr'] as const) {
    for (const name of Object.values(messages[lang].short))
      expect(name.length).toBeLessThanOrEqual(3)
  }
})
