import type { ReactNode } from 'react'

// Icon shapes copied from site/src/components/icons.tsx (site/ is a separate package).

/** Centered arch on the 64×64 grid, Fajr → Isha. The toolbar's arch lives in scripts/icons.ts. */
const ARCH: [number, number][] = [
  [19, 48],
  [20, 31],
  [32, 18],
  [44, 31],
  [45, 48],
]

/** The Awqat icon; the amber dot is the next prayer (`next` = index, -1 for none). */
export function ArchIcon({ size, next }: { size: number; next: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0F6E56" />
      {ARCH.map(([cx, cy], i) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
          r={i === next ? 6 : 4}
          fill={i === next ? '#FAC775' : '#fff'}
        />
      ))}
    </svg>
  )
}

export const PATHS = {
  check: 'M5 12l5 5L20 7',
  mapPin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z',
  back: 'M15 6l-6 6 6 6',
  crosshair: 'M12 2v3M12 19v3M2 12h3M19 12h3',
  gear: 'M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
}

type StrokeProps = {
  d: string
  size: number
  width?: number
  className?: string
  children?: ReactNode
}

/** Stroked 24×24 line icon, decorative. */
export function Stroke({ d, size, width = 2, className, children }: StrokeProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={d} />
      {children}
    </svg>
  )
}

/** Location crosshair for the "Use my location" buttons. */
export const Locate = () => (
  <Stroke d={PATHS.crosshair} size={16}>
    <circle cx="12" cy="12" r="3" />
  </Stroke>
)

/**
 * Text with every number as an Inter, left-to-right, tabular span (design spec › Typography),
 * so `14:56` and `1 س 23 د` read right in Arabic.
 */
export function Nums({ text }: { text: string }) {
  return text.split(/(\d[\d:]*)/).map((part, i) =>
    i % 2 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one string never reorder
      <span key={i} dir="ltr" className="font-num tabular-nums">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export const sectionLabel = 'text-xs font-semibold text-muted uppercase tracking-[0.06em]'
export const fieldClass =
  'h-11 rounded-[10px] border border-field bg-field-bg px-3 text-sm text-ink focus:border-accent'

type SegmentedProps<T extends string> = {
  legend: string
  name: string
  value: T
  options: [T, string][]
  onChange: (v: T) => void
  children?: ReactNode
}

/** Radio group drawn as a segmented control; `children` go under it (helper text). */
export function Segmented<T extends string>(props: SegmentedProps<T>) {
  const { legend, name, value, options, onChange, children } = props
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className={`mb-2 p-0 ${sectionLabel}`}>{legend}</legend>
      <div
        className="grid rounded-[10px] border border-field bg-field-bg p-[3px]"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map(([v, label]) => (
          <label
            key={v}
            className={`flex h-[38px] cursor-pointer items-center justify-center rounded-lg text-sm has-focus-visible:outline-2 has-focus-visible:outline-accent ${
              v === value ? 'border border-accent bg-bg font-medium text-ink' : 'text-muted'
            }`}
          >
            <input
              type="radio"
              name={name}
              checked={v === value}
              onChange={() => onChange(v)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </div>
      {children}
    </fieldset>
  )
}

type StepperProps = {
  label: string
  value: number
  min: number
  max: number
  earlier: string
  later: string
  onChange: (v: number) => void
}

/** A prayer's minute adjustment: − value +. A non-zero value shows in the accent color. */
export function Stepper({ label, value, min, max, earlier, later, onChange }: StepperProps) {
  const btn =
    'h-10 w-11 rounded-lg border border-field bg-field-bg text-lg text-ink disabled:opacity-40'
  return (
    <div className="flex h-12 items-center justify-between text-[15px]">
      <span>{label}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={earlier}
          className={btn}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <span
          dir="ltr"
          aria-live="polite"
          className={`w-10 text-center font-num tabular-nums ${value ? 'font-semibold text-accent' : ''}`}
        >
          {value > 0 ? `+${value}` : value}
        </span>
        <button
          type="button"
          aria-label={later}
          className={btn}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  )
}
