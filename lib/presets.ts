import { CalculationMethod, type CalculationParameters } from 'adhan'

type BuiltIn = Exclude<keyof typeof CalculationMethod, 'Other'>
export type MethodId = BuiltIn | 'Tunisia' | 'Algeria' | 'Morocco'
export type Madhab = 'shafi' | 'hanafi'

/** Order of the settings dropdown. Display names live in lib/i18n, keyed by id. */
export const METHOD_IDS: MethodId[] = [
  'MuslimWorldLeague',
  'Tunisia',
  'Algeria',
  'Morocco',
  'Egyptian',
  'UmmAlQura',
  'Dubai',
  'Qatar',
  'Kuwait',
  'Turkey',
  'Singapore',
  'Tehran',
  'NorthAmerica',
  'MoonsightingCommittee',
  'Karachi',
]

type Offsets = Partial<CalculationParameters['methodAdjustments']>

// Fajr / Isha angles and method offsets (minutes) for the methods adhan-js has no preset for.
const CUSTOM: Record<'Tunisia' | 'Algeria' | 'Morocco', [number, number, Offsets?]> = {
  Tunisia: [18, 18], // verified against the ministry's Tunis times, 18 Nov 2026
  Algeria: [18, 17], // reproduces Google's Algerian times (Sakiet Sidi Youssef check)
  // Fitted to the Ministry of Habous tables (habous.gov.ma, Oct–Dec 2026, 7 cities): Rabat
  // and Casablanca within 1 min on all five prayers. Inland/eastern cities drift up to 2 min on
  // Maghrib (Habous seems to correct per city), which a constant offset can't follow.
  Morocco: [19, 17, { sunrise: -3, dhuhr: 5, maghrib: 5 }],
}

const BY_COUNTRY: Record<string, MethodId> = {
  TN: 'Tunisia',
  DZ: 'Algeria',
  MA: 'Morocco',
  EG: 'Egyptian',
  SA: 'UmmAlQura',
  AE: 'Dubai',
  QA: 'Qatar',
  KW: 'Kuwait',
  TR: 'Turkey',
  SG: 'Singapore',
  IR: 'Tehran',
  US: 'NorthAmerica',
  CA: 'NorthAmerica',
  GB: 'MoonsightingCommittee',
  PK: 'Karachi',
  IN: 'Karachi',
  BD: 'Karachi',
  AF: 'Karachi',
}

const HANAFI = new Set(['PK', 'IN', 'BD', 'AF'])

export function presetFor(country?: string): { method: MethodId; madhab: Madhab } {
  const cc = country?.toUpperCase() ?? ''
  return {
    method: BY_COUNTRY[cc] ?? 'MuslimWorldLeague',
    madhab: HANAFI.has(cc) ? 'hanafi' : 'shafi',
  }
}

export function paramsFor(id: MethodId): CalculationParameters {
  if (id === 'Tunisia' || id === 'Algeria' || id === 'Morocco') {
    const params = CalculationMethod.Other()
    const [fajr, isha, offsets] = CUSTOM[id]
    params.fajrAngle = fajr
    params.ishaAngle = isha
    Object.assign(params.methodAdjustments, offsets)
    return params
  }
  return CalculationMethod[id]()
}
