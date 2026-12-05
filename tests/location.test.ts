import { afterEach, describe, expect, it, vi } from 'vitest'
import { detectLocation, geoErrorOf, searchCities } from '../lib/location'

const SAKIET = { latitude: 36.2236, longitude: 8.3556 }

function stubPosition(result: { coords: typeof SAKIET } | { code: number }) {
  vi.stubGlobal('navigator', {
    geolocation: {
      getCurrentPosition: (ok: (p: unknown) => void, fail: (e: unknown) => void) =>
        'code' in result ? fail(result) : ok(result),
    },
  })
}
const stubFetch = (impl: (url: string) => Promise<Response>) => {
  const fetch = vi.fn(impl)
  vi.stubGlobal('fetch', fetch)
  return fetch
}
const json = (body: unknown) => Promise.resolve(new Response(JSON.stringify(body)))

afterEach(() => vi.unstubAllGlobals())

describe('detectLocation', () => {
  it('labels the place with the city and country in the UI language', async () => {
    stubPosition({ coords: SAKIET })
    const fetch = stubFetch(() =>
      json({ city: 'ساقية سيدي يوسف', countryName: 'تونس', countryCode: 'TN' }),
    )
    const place = await detectLocation('ar')
    expect(place).toMatchObject({ lat: 36.2236, lng: 8.3556, label: 'ساقية سيدي يوسف، تونس' })
    expect(place.country).toBe('TN')
    expect(fetch.mock.calls[0]?.[0]).toContain('localityLanguage=ar')
  })

  it('falls back from city to locality to region', async () => {
    stubPosition({ coords: SAKIET })
    stubFetch(() => json({ city: '', principalSubdivision: 'Kef', countryName: 'Tunisia' }))
    expect((await detectLocation('en')).label).toBe('Kef, Tunisia')
  })

  it('offline: "My location", country from the browser timezone', async () => {
    stubPosition({ coords: SAKIET })
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    stubFetch(() => Promise.reject(new TypeError('Failed to fetch')))
    // vitest.config sets TZ=America/New_York
    expect(await detectLocation('fr')).toMatchObject({
      label: 'Ma position',
      tz: 'America/New_York',
      country: 'US',
    })
  })

  it('rejects with the geolocation error, without calling the network', async () => {
    stubPosition({ code: 1 })
    const fetch = stubFetch(() => json({}))
    await expect(detectLocation('en')).rejects.toBe('denied')
    expect(fetch).not.toHaveBeenCalled()
  })

  it('maps error codes', () => {
    expect([1, 2, 3].map(geoErrorOf)).toEqual(['denied', 'unavailable', 'timeout'])
  })
})

describe('searchCities', () => {
  it('maps results to places in the UI language, without whole countries', async () => {
    const fetch = stubFetch(() =>
      json({
        results: [
          {
            name: 'Tunis',
            latitude: 36.81897,
            longitude: 10.16579,
            timezone: 'Africa/Tunis',
            country_code: 'TN',
            country: 'Tunisie',
            admin1: 'Tunis',
          },
          { name: 'No timezone', latitude: 0, longitude: 0 },
          {
            name: 'Tunisie',
            latitude: 34,
            longitude: 9,
            timezone: 'Africa/Tunis',
            feature_code: 'PCLI',
          },
        ],
      }),
    )
    expect(await searchCities(' Tunis ', 'fr')).toEqual([
      {
        lat: 36.81897,
        lng: 10.16579,
        tz: 'Africa/Tunis',
        country: 'TN',
        label: 'Tunis, Tunisie',
        city: 'Tunis',
        name: 'Tunis',
        detail: 'Tunis, Tunisie',
      },
    ])
    const url = new URL(String(fetch.mock.calls[0]?.[0]))
    expect(Object.fromEntries(url.searchParams)).toEqual({
      name: 'Tunis',
      count: '8',
      language: 'fr',
      format: 'json',
    })
  })

  it('no match: an empty list (Open-Meteo leaves out "results")', async () => {
    stubFetch(() => json({ generationtime_ms: 0.4 }))
    expect(await searchCities('zzzz', 'en')).toEqual([])
  })

  it('throws on an HTTP error, so the UI can show it', async () => {
    stubFetch(() => Promise.resolve(new Response('', { status: 500 })))
    await expect(searchCities('Tunis', 'en')).rejects.toThrow('Open-Meteo 500')
  })
})
