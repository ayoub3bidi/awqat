import { browser } from 'wxt/browser'
import { formatTime, messages, resolveLang } from './i18n'
import { computeNext, formatCountdown, type PrayerName } from './prayer'
import { getSettings, glowUntilItem, lastIconItem, type Settings } from './settings'

/** The badge only shows in the last stretch before a prayer; otherwise it would hide the arch. */
export const BADGE_WINDOW_MS = 30 * 60_000
export const GLOW_MS = 60_000
/** A prayer alarm this late means the machine was asleep: skip the glow. */
export const LATE_GLOW_MS = 2 * 60_000

const GREEN = [15, 110, 86] // #0F6E56
const AMBER = [250, 199, 117] // #FAC775
const IDLE = '#5F5E5A'
/** Firefox clips 4-letter badge text; the other Latin short names are already 3 letters. */
const FIREFOX_SHORT: Partial<Record<PrayerName, string>> = { fajr: 'Fjr', isha: 'Ish' }

export type ToolbarState =
  | { kind: 'noLocation'; title: string }
  | { kind: 'ok'; next: { name: PrayerName; time: Date }; text: string; title: string }

const uiLang = () => browser.i18n.getUILanguage()

export function toolbarState(s: Settings, now: Date, ui: string): ToolbarState {
  const lang = resolveLang(s.lang, ui)
  const m = messages[lang]
  if (s.lat == null || s.lng == null) return { kind: 'noLocation', title: m.noLocation }
  const next = computeNext({ ...s, lat: s.lat, lng: s.lng }, now)
  const left = next.time.getTime() - now.getTime()
  return {
    kind: 'ok',
    next,
    text: left <= BADGE_WINDOW_MS ? formatCountdown(left) : '',
    title: m.tooltip(m.prayers[next.name], formatTime(next.time, lang, s.tz)),
  }
}

/** Badge background at pulse position k (0 = green, 1 = amber); text flips at the midpoint. */
export function glowColor(k: number) {
  const bg = GREEN.map((g, i) => Math.round(g + ((AMBER[i] as number) - g) * k))
  return {
    bg: [...bg, 255] as [number, number, number, number],
    text: k > 0.5 ? '#412402' : '#FFFFFF',
  }
}

async function setIcon(name: PrayerName) {
  if ((await lastIconItem.getValue()) === name) return
  await browser.action.setIcon({
    path: { 16: `/icon/next-${name}-16.png`, 32: `/icon/next-${name}-32.png` },
  })
  await lastIconItem.setValue(name)
}

export async function ensureTick() {
  if (await browser.alarms.get('tick')) return
  await browser.alarms.create('tick', {
    when: Math.ceil(Date.now() / 60_000) * 60_000,
    periodInMinutes: 1,
  })
}

export async function refresh(now = new Date()) {
  if (now.getTime() < (await glowUntilItem.getValue())) return // the glow owns the badge
  const state = toolbarState(await getSettings(), now, uiLang())
  await browser.action.setTitle({ title: state.title })
  await browser.action.setBadgeTextColor({ color: '#FFFFFF' })
  if (state.kind === 'noLocation') {
    await browser.action.setBadgeText({ text: '?' })
    await browser.action.setBadgeBackgroundColor({ color: IDLE })
    await setIcon('fajr')
    return
  }
  await browser.action.setBadgeText({ text: state.text })
  await browser.action.setBadgeBackgroundColor({ color: '#0F6E56' })
  await setIcon(state.next.name)

  // Recreate only on change: recreating every minute could push it past Chrome's 30 s minimum.
  const when = state.next.time.getTime()
  const existing = await browser.alarms.get('prayer')
  if (existing?.scheduledTime !== when) await browser.alarms.create('prayer', { when })
}

/** Resolves when the glow ends. If the worker dies mid-glow, glowUntil expires and a tick restores the badge. */
export async function glow(scheduledTime: number) {
  const s = await getSettings()
  // The prayer this alarm was set for, read from its time: a same-minute tick has already moved on.
  const at = toolbarState(s, new Date(scheduledTime - 1), uiLang())
  const due = at.kind === 'ok' && at.next.time.getTime() === scheduledTime
  if (!s.glow || !due || Date.now() - scheduledTime > LATE_GLOW_MS) return refresh()

  const start = Date.now()
  await glowUntilItem.setValue(start + GLOW_MS)
  const lang = resolveLang(s.lang, uiLang())
  const short = messages[lang].short[at.next.name]
  await browser.action.setBadgeText({
    text: (import.meta.env.FIREFOX && lang !== 'ar' && FIREFOX_SHORT[at.next.name]) || short,
  })

  await new Promise<void>((done) => {
    const id = setInterval(() => {
      const t = Date.now() - start
      const { bg, text } = glowColor((Math.sin(t / 500) + 1) / 2)
      browser.action.setBadgeBackgroundColor({ color: bg })
      browser.action.setBadgeTextColor({ color: text })
      if (t >= GLOW_MS) {
        clearInterval(id)
        done()
      }
    }, 100)
  })
  await glowUntilItem.removeValue()
  await refresh()
}

let queue: Promise<unknown> = Promise.resolve()

/**
 * Runs handlers one at a time. The tick and prayer alarms fire in the same minute; run side by
 * side in Chrome, the tick's refresh wrote over the glow's badge text.
 */
export function serial(fn: () => Promise<unknown>) {
  queue = queue.then(fn).catch((e) => console.error(e))
  return queue
}
