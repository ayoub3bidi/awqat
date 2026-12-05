import { describe, expect, it } from 'vitest'
import { adhanLines, adhanSequence, DUA_MS, HADITH_MS, HADITHS } from '../lib/adhan'

const seq = (o: Partial<Parameters<typeof adhanSequence>[0]> = {}) =>
  adhanSequence({ fajr: false, country: 'FR', lang: 'en', hadith: 0, ...o })
const total = (o: Parameters<typeof seq>[0]) => seq(o).reduce((t, s) => t + s.ms, 0)

describe('adhanLines', () => {
  it('has 12 steps, 14 at Fajr, one opening step fewer in the Maghreb', () => {
    expect(adhanLines(false, 'FR')).toHaveLength(12)
    expect(adhanLines(false, null)).toHaveLength(12)
    expect(adhanLines(true, 'FR')).toHaveLength(14)
    for (const c of ['TN', 'DZ', 'MA', 'LY', 'MR']) expect(adhanLines(false, c)).toHaveLength(11)
    expect(adhanLines(true, 'TN')).toHaveLength(13)
  })

  it('puts «as-salatu khayrun mina-n-nawm» twice right after hayya ʿala-l-falah', () => {
    const ar = adhanLines(true, 'FR').map((l) => l.ar)
    expect(ar.slice(8, 12)).toEqual([
      'حَيَّ عَلَى الْفَلَاحِ',
      'حَيَّ عَلَى الْفَلَاحِ',
      'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
      'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
    ])
    expect(ar.at(-1)).toBe('لَا إِلٰهَ إِلَّا اللّٰهُ')
  })
})

describe('adhanSequence', () => {
  it('shows Arabic only in Arabic, with transliteration and meaning in EN and FR', () => {
    for (const s of seq({ lang: 'ar' })) {
      expect(s).not.toHaveProperty('translit')
      expect(s).not.toHaveProperty('meaning')
    }
    for (const lang of ['en', 'fr'] as const) {
      const steps = seq({ lang })
      for (const s of steps) expect(s.meaning).toBeTruthy()
      for (const s of steps.slice(0, -1)) expect(s.translit).toBeTruthy()
    }
    expect(seq({ lang: 'fr' })[0]?.meaning).toBe('Allah est le plus grand, Allah est le plus grand')
  })

  it('ends with the du’a, then the chosen hadith and its reference', () => {
    const steps = seq({ hadith: 1 })
    expect(steps.at(-2)).toMatchObject({ ms: DUA_MS, ar: expect.stringMatching(/^اللَّهُمَّ رَبَّ/) })
    expect(steps.at(-1)).toMatchObject({
      ms: HADITH_MS,
      ar: HADITHS[1]?.ar,
      ref: 'Sahih al-Bukhari 528',
    })
    expect(seq({ lang: 'ar', hadith: 3 }).at(-1)?.ref).toBe('سورة النساء، الآية 103')
  })

  it('lasts about a minute, each adhan step 3 to 3.5 s', () => {
    for (const o of [{}, { fajr: true }, { country: 'TN' }, { fajr: true, country: 'MA' }]) {
      expect(total(o)).toBeGreaterThanOrEqual(56_000)
      expect(total(o)).toBeLessThanOrEqual(64_000)
      for (const s of seq(o).slice(0, -2)) expect(s.ms).toBeGreaterThanOrEqual(3_000)
      for (const s of seq(o).slice(0, -2)) expect(s.ms).toBeLessThanOrEqual(3_500)
    }
  })
})
