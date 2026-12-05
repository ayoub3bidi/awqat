import { type KeyboardEvent, useEffect, useId, useState } from 'react'
import { type Lang, messages } from '../../lib/i18n'
import { type City, detectLocation, type GeoError, searchCities } from '../../lib/location'
import { updateSettings } from '../../lib/settings'
import { Locate } from './ui'

type Status = 'idle' | 'loading' | 'done' | 'error'

const save = ({
  lat,
  lng,
  tz,
  label,
  city,
  country,
}: City | Awaited<ReturnType<typeof detectLocation>>) =>
  updateSettings({ lat, lng, tz, label, city, country })

/**
 * "Use my location" + city search. The two location APIs are only called from here, and only
 * on a button press or while typing a search.
 */
export function LocationPicker({ lang, primary }: { lang: Lang; primary: boolean }) {
  const p = messages[lang].popup
  const id = useId()
  const [locating, setLocating] = useState(false)
  const [geoError, setGeoError] = useState<GeoError | null>(null)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<City[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [active, setActive] = useState(0)

  async function locate() {
    setLocating(true)
    setGeoError(null)
    try {
      await save(await detectLocation(lang))
    } catch (e) {
      setGeoError(typeof e === 'string' ? (e as GeoError) : 'unavailable')
    } finally {
      setLocating(false)
    }
  }

  // Debounced: fast typing sends one request per pause, and a new one cancels the last.
  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      setStatus('idle')
      setResults([])
      return
    }
    const ctrl = new AbortController()
    const timer = setTimeout(() => {
      setStatus('loading')
      searchCities(q, lang, ctrl.signal)
        .then((r) => {
          setResults(r)
          setActive(0)
          setStatus('done')
        })
        .catch(() => {
          if (!ctrl.signal.aborted) setStatus('error')
        })
    }, 300)
    return () => {
      clearTimeout(timer)
      ctrl.abort()
    }
  }, [query, lang])

  async function pick(city: City) {
    await save(city)
    setQuery('')
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((a) => (a + step + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const city = results[active]
      if (city) pick(city)
    }
  }

  const open = status === 'done' && results.length > 0
  const message =
    status === 'loading'
      ? p.searching
      : status === 'error'
        ? p.searchError
        : status === 'done' && !results.length
          ? p.noResults
          : ''

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={locate}
        disabled={locating}
        aria-busy={locating}
        className={`flex items-center justify-center gap-2 rounded-[10px] disabled:opacity-70 ${
          primary
            ? 'h-[46px] bg-hero text-[15px] font-medium text-white'
            : 'h-11 border border-accent text-sm font-medium text-accent'
        }`}
      >
        <Locate />
        {locating ? p.locating : p.useMyLocation}
      </button>
      {geoError && (
        <p role="alert" className="mt-2 text-xs text-muted">
          {p.geoErrors[geoError]}
        </p>
      )}

      {primary && (
        <div className="my-4 flex items-center gap-2.5 text-xs text-muted">
          <span className="h-px flex-1 bg-line" />
          {p.or}
          <span className="h-px flex-1 bg-line" />
        </div>
      )}

      <label htmlFor={`${id}-q`} className="sr-only">
        {p.searchCity}
      </label>
      <input
        id={`${id}-q`}
        type="search"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-autocomplete="list"
        autoComplete="off"
        placeholder={p.searchCity}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={onKeyDown}
        className={`${primary ? '' : 'mt-2.5 '}h-11 rounded-[10px] border border-field bg-field-bg px-3.5 text-sm text-ink placeholder:text-muted focus:border-accent`}
      />
      <div
        id={`${id}-list`}
        role="listbox"
        aria-label={p.matchingCities}
        hidden={!open}
        className="mt-1.5 flex flex-col overflow-hidden rounded-[10px] border border-line"
      >
        {results.map((city, i) => (
          // biome-ignore lint/a11y/useKeyWithClickEvents: the combobox input handles the keyboard (arrows + Enter)
          <div
            key={`${city.lat},${city.lng}`}
            id={`${id}-${i}`}
            role="option"
            tabIndex={-1}
            aria-selected={i === active}
            onClick={() => pick(city)}
            onMouseEnter={() => setActive(i)}
            className={`flex min-h-[52px] cursor-pointer flex-col justify-center gap-0.5 px-3.5 py-2 ${
              i ? 'border-t border-line' : ''
            } ${i === active ? 'bg-next-bg' : ''}`}
          >
            <span className={`text-sm font-medium ${i === active ? 'text-next-text' : 'text-ink'}`}>
              {city.name}
            </span>
            <span className={`text-xs ${i === active ? 'text-next-sub' : 'text-muted'}`}>
              {city.detail}
            </span>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="text-xs text-muted empty:hidden mt-2">
        {message}
      </p>
    </div>
  )
}
