import { messages } from '../i18n'
import type { Lang } from '../i18n/types'
import { ArchIcon, PATHS, Stroke } from './icons'

// shortcut: static copy of the popup design from the canvas. Swap for the real popup component once phase 5 exists.

/** In Arabic, numbers are Inter, left-to-right, tabular (design spec › Typography). */
function withNums(text: string, ar: boolean) {
  if (!ar) return text
  return text.split(/(\d[\d:]*)/).map((part, i) =>
    i % 2 ? (
      <span key={part + String(i)} dir="ltr" className="font-num tabular-nums">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

const TIMES = ['05:38', '12:12', '14:56', '17:16', '18:46']
const NEXT = 2 // Asr
/** The popup's live clock (formatClock in lib/prayer.ts), 23 min before Asr like the badge. */
const COUNTDOWN = '−00:23:41'

export function PopupPreview({ lang }: { lang: Lang }) {
  const t = messages[lang]
  const p = t.popup
  const ar = lang === 'ar'
  const time = (v: string) => (
    <span dir="ltr" className="font-num tabular-nums">
      {v}
    </span>
  )

  const rows = t.prayers.map((name, i) => {
    if (i === NEXT) {
      return (
        <div
          key={name}
          className="flex items-center justify-between rounded-[10px] bg-next-bg px-3 py-2.5 text-[15px] font-semibold text-next-text"
        >
          <span className="flex items-center gap-2">
            <span className="flex size-3.5 items-center justify-center">
              <span className="size-2.5 rounded-full bg-amber-dot" />
            </span>
            {name}
          </span>
          {time(TIMES[i])}
        </div>
      )
    }
    if (i < NEXT) {
      return (
        <div
          key={name}
          className="peer flex items-center justify-between px-3 py-2.5 text-[15px] text-muted"
        >
          <span className="flex items-center gap-2">
            <Stroke d={PATHS.check} size={14} width={2.2} />
            {name}
          </span>
          {time(TIMES[i])}
        </div>
      )
    }
    return (
      <div
        key={name}
        className="flex items-center justify-between py-2.5 ps-[34px] pe-3 text-[15px]"
      >
        <span>{name}</span>
        {time(TIMES[i])}
      </div>
    )
  })

  return (
    <div
      dir={ar ? 'rtl' : 'ltr'}
      className={`flex min-h-[560px] w-[360px] max-w-full flex-col bg-bg text-ink ${ar ? 'font-popup-ar' : 'font-sans'}`}
    >
      <div className="flex items-center justify-between ps-5 pe-4 pt-3.5 pb-1.5">
        <div className="flex items-center gap-2.5">
          <ArchIcon size={28} next={2} />
          <div className="flex flex-col">
            <span
              className={`font-semibold ${ar ? 'text-[17px]' : 'text-base tracking-[-0.01em]'}`}
            >
              {t.brand}
            </span>
            <span className="text-xs text-muted">{withNums(p.hijri, ar)}</span>
          </div>
        </div>
        <span
          role="img"
          aria-label={p.settings}
          className="flex size-11 items-center justify-center rounded-[10px] text-muted"
        >
          <Stroke d={PATHS.gear} size={20} width={1.8}>
            <circle cx="12" cy="12" r="3" />
          </Stroke>
        </span>
      </div>
      <div className="flex items-center gap-1.5 px-5 pb-3.5 text-[13px] text-muted">
        <Stroke d={PATHS.mapPin} size={14}>
          <circle cx="12" cy="9.5" r="2.5" />
        </Stroke>
        <span>{p.location}</span>
      </div>
      <div className="mx-4 flex flex-col gap-1 rounded-2xl bg-hero px-5 py-[18px] text-white">
        <span
          className={`text-hero-sub ${ar ? 'text-[13px]' : 'text-xs tracking-[0.06em] uppercase'}`}
        >
          {p.next}
        </span>
        <div className="flex items-baseline justify-between gap-3">
          <span
            className={`font-semibold ${ar ? 'text-[22px] sm:text-[28px]' : 'text-[22px] sm:text-[26px]'}`}
          >
            {t.prayers[NEXT]}
          </span>
          <span
            className={`font-semibold whitespace-nowrap ${ar ? 'text-[22px] sm:text-[30px]' : 'text-[22px] sm:text-[34px] tracking-[-0.02em]'}`}
          >
            <span dir="ltr" className="font-num tabular-nums">
              {COUNTDOWN}
            </span>
          </span>
        </div>
        <span className="text-[13px] text-hero-sub">{withNums(p.at, ar)}</span>
      </div>
      <div className="flex flex-col gap-0.5 px-4 pt-3">
        {rows[0]}
        {/* Folded like the popup's: it opens on hovering Fajr, the `peer` before it. */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-150 peer-hover:grid-rows-[1fr] hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <div className="flex items-center justify-between py-1 ps-[34px] pe-3 text-xs text-muted">
              <span>{p.sunrise}</span>
              <span dir="ltr" className="font-num tabular-nums">
                07:07
              </span>
            </div>
          </div>
        </div>
        {rows.slice(1)}
      </div>
      <div className="mt-auto border-t border-line px-5 pt-3 pb-4 text-center text-xs text-muted">
        {p.footer}
      </div>
    </div>
  )
}
