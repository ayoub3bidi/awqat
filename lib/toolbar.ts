import { browser } from 'wxt/browser'
import { type AdhanMessage, ALL_SITES, adhanSequence, HADITHS } from './adhan'
import { formatTime, type Lang, type Messages, messages, resolveLang } from './i18n'
import { placeLabel } from './location'
import { computeNext, formatCountdown, nameKey, type PrayerName } from './prayer'
import {
  type BadgeWindow,
  getSettings,
  glowUntilItem,
  lastIconItem,
  type Settings,
} from './settings'

/**
 * The badge shows only in the last stretch before a prayer (the user picks how long), so it
 * doesn't hide the arch the rest of the time.
 */
export const windowMs = (w: BadgeWindow) => (w === 'always' ? Infinity : w * 60_000)
export const GLOW_MS = 60_000
/** A prayer alarm this late means the machine was asleep: skip the glow. */
export const LATE_GLOW_MS = 2 * 60_000

const GREEN = [15, 110, 86] // #0F6E56
const AMBER = [250, 199, 117] // #FAC775
const IDLE = '#5F5E5A'
/** Firefox clips 4-letter badge text; the other Latin short names are already 3 letters. */
const FIREFOX_SHORT: Partial<Record<keyof Messages['short'], string>> = { fajr: 'Fjr', isha: 'Ish' }

export type ToolbarState =
  | { kind: 'noLocation'; title: string }
  /** Polar day or night: no prayer time can be computed in the next two days. */
  | { kind: 'noTimes'; title: string }
  | { kind: 'ok'; next: { name: PrayerName; time: Date }; text: string; title: string }

const uiLang = () => browser.i18n.getUILanguage()

export function toolbarState(s: Settings, now: Date, ui: string): ToolbarState {
  const lang = resolveLang(s.lang, ui)
  const m = messages[lang]
  if (s.lat == null || s.lng == null) return { kind: 'noLocation', title: m.noLocation }
  const next = computeNext({ ...s, lat: s.lat, lng: s.lng }, now)
  if (!next) return { kind: 'noTimes', title: m.noTimes }
  const left = next.time.getTime() - now.getTime()
  return {
    kind: 'ok',
    next,
    text: left <= windowMs(s.badgeWindow) ? formatCountdown(left) : '',
    title: m.tooltip(
      m.prayers[nameKey(next.name, next.time, s.tz)],
      formatTime(next.time, lang, s.tz),
    ),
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
  if (state.kind !== 'ok') {
    await browser.action.setBadgeText({ text: state.kind === 'noLocation' ? '?' : '' })
    await browser.action.setBadgeBackgroundColor({ color: IDLE })
    await setIcon('fajr')
    await browser.alarms.clear('prayer') // a prayer alarm left from the last location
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
  if (!due || Date.now() - scheduledTime > LATE_GLOW_MS) return refresh()

  const lang = resolveLang(s.lang, uiLang())
  const m = messages[lang]
  const { name, time } = at.next
  const key = nameKey(name, time, s.tz)
  if (s.notify) {
    // A failed notification must not cost the user the glow too.
    await browser.notifications
      .create(`prayer-${scheduledTime}`, {
        type: 'basic',
        iconUrl: browser.runtime.getURL(`/icon/prayer-${name}-128.png`),
        title: m.notifyTitle(m.prayers[key]),
        message: m.notifyBody(formatTime(time, lang, s.tz), placeLabel(s, lang)),
      })
      .catch((e) => console.error(e))
  }
  // Not awaited, and its errors dropped: pages like the New Tab or the stores refuse scripts,
  // and that must not cost the user the glow.
  if (s.adhanOverlay) showAdhan(s, lang, key, name === 'fajr').catch(() => {})
  if (!s.glow) return refresh()

  const start = Date.now()
  await glowUntilItem.setValue(start + GLOW_MS)
  await browser.action.setBadgeText({
    text: (import.meta.env.FIREFOX && lang !== 'ar' && FIREFOX_SHORT[key]) || m.short[key],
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

/** Draws the adhan over the active tab of the last-focused window; it then runs on its own. */
async function showAdhan(s: Settings, lang: Lang, key: keyof Messages['short'], fajr: boolean) {
  if (!(await browser.permissions.contains(ALL_SITES))) return
  const [tab] = await browser.tabs.query({ active: true, lastFocusedWindow: true })
  if (tab?.id == null) return
  await browser.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['/content-scripts/adhan.js'],
  })
  const m = messages[lang]
  const hadith = Math.floor(Math.random() * HADITHS.length)
  const msg: AdhanMessage = {
    type: 'awqat-adhan',
    lang,
    title: m.notifyTitle(m.prayers[key]),
    close: m.popup.adhanClose,
    steps: adhanSequence({ fajr, country: s.country, lang, hadith }),
  }
  await browser.tabs.sendMessage(tab.id, msg)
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
