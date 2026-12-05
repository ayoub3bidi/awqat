import { useEffect, useRef, useState } from 'react'
import { formatTime, type Lang, messages } from '../../lib/i18n'
import {
  computeNext,
  countdownParts,
  PRAYERS,
  type PrayerInput,
  todaysTimes,
} from '../../lib/prayer'
import { glowUntilItem, type Settings } from '../../lib/settings'
import { ArchIcon, Nums, PATHS, Stroke } from './ui'

type Props = {
  s: Settings
  at: PrayerInput
  lang: Lang
  focusGear: boolean
  onSettings: () => void
}

/** Today's times. Re-renders every second, so it rolls over at prayer time without reopening. */
export function Main({ s, at, lang, focusGear, onSettings }: Props) {
  const t = messages[lang]
  const p = t.popup
  const ar = lang === 'ar'
  const [now, setNow] = useState(() => new Date())
  const [glowUntil, setGlowUntil] = useState(0)
  const gear = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (focusGear) gear.current?.focus()
  }, [focusGear])

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    glowUntilItem.getValue().then(setGlowUntil)
    return glowUntilItem.watch((v) => setGlowUntil(v ?? 0))
  }, [])

  const rows = todaysTimes(at, now)
  const next = computeNext(at, now)
  // While the badge glows, the hero shows the prayer that just came in, not the countdown.
  const current = rows.findLast((r) => r.past && r.name !== 'sunrise')
  const glowing = now.getTime() < glowUntil && current
  const hero = glowing ? { name: current.name, time: current.time } : next
  const { h, m } = countdownParts(next.time.getTime() - now.getTime())
  const time = (d: Date) => formatTime(d, lang, s.tz)

  return (
    <main className="flex h-full flex-col">
      <header className="flex items-center justify-between ps-5 pe-4 pt-3.5 pb-1.5">
        <div className="flex items-center gap-2.5">
          <ArchIcon size={28} next={PRAYERS.indexOf(next.name)} />
          <h1 className={`font-semibold ${ar ? 'text-[17px]' : 'text-base tracking-[-0.01em]'}`}>
            {p.appName}
          </h1>
        </div>
        <button
          ref={gear}
          type="button"
          onClick={onSettings}
          aria-label={p.settings}
          className="flex size-11 items-center justify-center rounded-[10px] text-muted hover:text-ink"
        >
          <Stroke d={PATHS.gear} size={20} width={1.8}>
            <circle cx="12" cy="12" r="3" />
          </Stroke>
        </button>
      </header>

      <div className="flex items-center gap-1.5 px-5 pb-3.5 text-[13px] text-muted">
        <Stroke d={PATHS.mapPin} size={14}>
          <circle cx="12" cy="9.5" r="2.5" />
        </Stroke>
        <span className="truncate">{s.label}</span>
      </div>

      <section
        aria-label={glowing ? p.now : p.nextPrayer}
        className="mx-4 flex flex-col gap-1 rounded-2xl bg-hero px-5 py-[18px] text-white"
      >
        <span
          className={`text-hero-sub ${ar ? 'text-[13px]' : 'text-xs tracking-[0.06em] uppercase'}`}
        >
          {glowing ? p.now : p.nextPrayer}
        </span>
        <div className="flex items-baseline justify-between gap-3">
          <span className={`font-semibold ${ar ? 'text-[28px]' : 'text-[26px]'}`}>
            {t.prayers[hero.name]}
          </span>
          {/* Kept, invisible, during the glow so the card keeps its height and the list doesn't jump. */}
          <span
            aria-hidden={glowing ? true : undefined}
            className={`font-semibold whitespace-nowrap ${glowing ? 'invisible' : ''} ${ar ? 'text-[30px]' : 'text-[34px] tracking-[-0.02em]'}`}
          >
            <Nums text={p.countdown(h, m)} />
          </span>
        </div>
        <span className="text-[13px] text-hero-sub">
          <Nums text={p.at(time(hero.time))} />
        </span>
      </section>

      <ol className="flex flex-col gap-0.5 px-4 pt-3">
        {rows.map((r) => {
          const clock = (
            <span dir="ltr" className="font-num tabular-nums">
              {time(r.time)}
            </span>
          )
          if (r.name === 'sunrise') {
            return (
              <li
                key={r.name}
                className="flex items-center justify-between py-1 ps-[34px] pe-3 text-xs text-muted"
              >
                <span>{t.prayers.sunrise}</span>
                {clock}
              </li>
            )
          }
          if (r.next) {
            return (
              <li
                key={r.name}
                aria-current="time"
                className="flex items-center justify-between rounded-[10px] bg-next-bg px-3 py-2.5 text-[15px] font-semibold text-next-text"
              >
                <span className="flex items-center gap-2">
                  <span className="flex size-3.5 items-center justify-center">
                    <span className="size-2.5 rounded-full bg-amber-dot" />
                  </span>
                  {t.prayers[r.name]}
                </span>
                {clock}
              </li>
            )
          }
          if (r.past) {
            return (
              <li
                key={r.name}
                className="flex items-center justify-between px-3 py-2.5 text-[15px] text-muted"
              >
                <span className="flex items-center gap-2">
                  <Stroke d={PATHS.check} size={14} width={2.2} />
                  {t.prayers[r.name]}
                </span>
                {clock}
              </li>
            )
          }
          return (
            <li
              key={r.name}
              className="flex items-center justify-between py-2.5 ps-[34px] pe-3 text-[15px]"
            >
              <span>{t.prayers[r.name]}</span>
              {clock}
            </li>
          )
        })}
      </ol>

      <footer className="mt-auto border-t border-line px-5 pt-3 pb-4 text-center text-xs text-muted">
        {/* The full name is in settings; here it must fit one line. */}
        {t.methods[s.method].replace(/ \(.*\)$/, '')} · {p.onDevice}
      </footer>
    </main>
  )
}
