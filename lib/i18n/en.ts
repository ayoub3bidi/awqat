import type { MethodId } from '../presets'

// Source of keys: fr.ts and ar.ts must match this shape (`satisfies Messages`).
// Popup screen strings are added in phase 5, screen by screen, from the canvas.
const en = {
  prayers: {
    fajr: 'Fajr',
    sunrise: 'Sunrise',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha',
  },
  /** Badge text during the glow, max 4 characters. */
  short: { fajr: 'Fajr', dhuhr: 'Dhr', asr: 'Asr', maghrib: 'Mgh', isha: 'Isha' },
  tooltip: (prayer: string, time: string) => `${prayer} at ${time}`,
  noLocation: 'Awqat: set your location',
  madhabs: { shafi: 'Standard (Shafi, Maliki, Hanbali)', hanafi: 'Hanafi' },
  methods: {
    MuslimWorldLeague: 'Muslim World League',
    Tunisia: 'Tunisia (Ministry of Religious Affairs)',
    Algeria: 'Algeria',
    Morocco: 'Morocco',
    Egyptian: 'Egyptian General Authority',
    UmmAlQura: 'Umm al-Qura (Makkah)',
    Dubai: 'Dubai',
    Qatar: 'Qatar',
    Kuwait: 'Kuwait',
    Turkey: 'Turkey (Diyanet)',
    Singapore: 'Singapore',
    Tehran: 'Tehran',
    NorthAmerica: 'ISNA (North America)',
    MoonsightingCommittee: 'Moonsighting Committee',
    Karachi: 'Karachi (University of Islamic Sciences)',
  } satisfies Record<MethodId, string>,
}

export type Messages = typeof en
export default en
