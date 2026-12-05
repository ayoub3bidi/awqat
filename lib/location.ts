import { type Lang, messages } from './i18n'
import type { Settings } from './settings'
import { countryFromTimezone } from './tz-country'

/** The part of Settings a location sets. */
export type Place = Pick<Settings, 'tz' | 'label' | 'city' | 'country'> & {
  lat: number
  lng: number
}
/** A city search result: `name` and `detail` are the two lines of a result row. */
export type City = Place & { name: string; detail: string }
export type GeoError = 'denied' | 'unavailable' | 'timeout'

const sep = (lang: Lang) => (lang === 'ar' ? '، ' : ', ')
const join = (lang: Lang, ...parts: (string | undefined)[]) => parts.filter(Boolean).join(sep(lang))

/** GeolocationPositionError codes: 1 denied, 2 unavailable, 3 timeout. */
export const geoErrorOf = (code: number): GeoError =>
  code === 1 ? 'denied' : code === 3 ? 'timeout' : 'unavailable'

function position(): Promise<GeolocationCoordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject('unavailable' satisfies GeoError)
    navigator.geolocation.getCurrentPosition(
      (p) => resolve(p.coords),
      (e) => reject(geoErrorOf(e.code)),
      { timeout: 10_000, maximumAge: 600_000 },
    )
  })
}

type Reverse = {
  city?: string
  locality?: string
  principalSubdivision?: string
  countryName?: string
  countryCode?: string
}

/**
 * Asks the browser for the position (rejects with a GeoError), then BigDataCloud once for the
 * city name. Only call this on a button press. If the name lookup fails, times still work: the
 * label falls back to "My location" and the country comes from the browser's timezone.
 */
export async function detectLocation(lang: Lang): Promise<Place> {
  const { latitude: lat, longitude: lng } = await position()
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
  const fallback = countryFromTimezone(tz) ?? null
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=${lang}`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`BigDataCloud ${res.status}`)
    const d: Reverse = await res.json()
    const city = d.city || d.locality || d.principalSubdivision
    if (city) {
      return {
        lat,
        lng,
        tz,
        label: join(lang, city, d.countryName),
        city,
        country: d.countryCode || fallback,
      }
    }
  } catch (e) {
    console.warn('Reverse geocoding failed', e)
  }
  return { lat, lng, tz, label: messages[lang].popup.myLocation, city: '', country: fallback }
}

type Search = {
  results?: {
    name: string
    latitude: number
    longitude: number
    timezone?: string
    country_code?: string
    country?: string
    admin1?: string
    /** GeoNames code: PCLI etc. is a whole country, not a place to pray. */
    feature_code?: string
  }[]
}

/** Open-Meteo city search, names in the UI language. Throws on network errors and aborts. */
export async function searchCities(q: string, lang: Lang, signal?: AbortSignal): Promise<City[]> {
  const params = new URLSearchParams({ name: q.trim(), count: '8', language: lang, format: 'json' })
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`, { signal })
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`)
  const d: Search = await res.json()
  return (d.results ?? []).flatMap((r) =>
    r.timezone && !r.feature_code?.startsWith('PCL')
      ? [
          {
            lat: r.latitude,
            lng: r.longitude,
            tz: r.timezone,
            country: r.country_code ?? null,
            label: join(lang, r.name, r.country),
            city: r.name,
            name: r.name,
            detail: join(lang, r.admin1, r.country),
          },
        ]
      : [],
  )
}

/**
 * The place name in the current language: the city as it was found, then the country named by
 * the browser in `lang`. Without a city it is "My location", or the saved label for settings
 * from before `city` existed.
 */
export function placeLabel(s: Pick<Settings, 'label' | 'city' | 'country'>, lang: Lang): string {
  if (!s.city)
    return s.label === '' || isMyLocation(s.label) ? messages[lang].popup.myLocation : s.label
  let country: string | undefined
  try {
    country = s.country
      ? new Intl.DisplayNames([lang], { type: 'region' }).of(s.country)
      : undefined
  } catch {} // not a region code Intl knows
  return join(lang, s.city, country)
}

const isMyLocation = (label: string) =>
  Object.values(messages).some((m) => m.popup.myLocation === label)
