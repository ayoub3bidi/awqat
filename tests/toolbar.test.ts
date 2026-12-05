import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest'
import { fakeBrowser } from 'wxt/testing/fake-browser'
import { computeNext } from '../lib/prayer'
import { DEFAULTS, glowUntilItem, type Settings, settingsItem } from '../lib/settings'
import { ensureTick, GLOW_MS, glow, glowColor, refresh, serial, toolbarState } from '../lib/toolbar'
import { TUNIS } from './helpers'

const HERE: Settings = { ...DEFAULTS, ...TUNIS, country: 'TN', label: 'Tunis' }
// Tunis, 20 Nov 2026: Asr 14:47 local (13:47 UTC), Isha 18:37.
const ASR = new Date('2026-11-20T13:47:00Z')
const minsBefore = (min: number) => new Date(ASR.getTime() - min * 60_000)

let setIcon: MockInstance
beforeEach(() => {
  fakeBrowser.reset()
  setIcon = vi.spyOn(fakeBrowser.action, 'setIcon').mockResolvedValue(undefined)
  fakeBrowser.i18n.getUILanguage = () => 'en-US'
})
afterEach(() => vi.useRealTimers())

describe('toolbarState', () => {
  it('asks for a location when none is set', () => {
    expect(toolbarState(DEFAULTS, ASR, 'en-US')).toEqual({
      kind: 'noLocation',
      title: 'Awqat: set your location',
    })
  })

  it('shows no badge outside the last 30 minutes, but the tooltip keeps the exact time', () => {
    expect(computeNext(TUNIS, minsBefore(31))?.time).toEqual(ASR)
    expect(toolbarState(HERE, minsBefore(31), 'en')).toMatchObject({
      text: '',
      title: 'Asr at 14:47',
    })
    expect(toolbarState(HERE, minsBefore(30), 'en')).toMatchObject({ text: '30m' })
    expect(toolbarState(HERE, minsBefore(1), 'en')).toMatchObject({ text: '1m' })
  })

  it('points at tomorrow’s Fajr after Isha', () => {
    const state = toolbarState(HERE, new Date('2026-11-20T20:00:00Z'), 'en')
    expect(state).toMatchObject({ kind: 'ok', next: { name: 'fajr' }, text: '' })
  })

  it('uses the chosen language, with Western digits', () => {
    expect(toolbarState({ ...HERE, lang: 'ar' }, minsBefore(31), 'en').title).toBe(
      'العصر على الساعة 14:47',
    )
    expect(toolbarState(HERE, minsBefore(31), 'fr-FR').title).toBe('Asr à 14:47')
  })
})

describe('glowColor', () => {
  it('blends green to amber and flips the text color at the midpoint', () => {
    expect(glowColor(0)).toEqual({ bg: [15, 110, 86, 255], text: '#FFFFFF' })
    expect(glowColor(1)).toEqual({ bg: [250, 199, 117, 255], text: '#412402' })
  })
})

describe('refresh and alarms', () => {
  it('shows "?" and creates the tick, but no prayer alarm, without a location', async () => {
    await ensureTick()
    await refresh(ASR)
    expect(await fakeBrowser.action.getBadgeText({})).toBe('?')
    expect((await fakeBrowser.alarms.get('tick'))?.periodInMinutes).toBe(1)
    expect(await fakeBrowser.alarms.get('prayer')).toBeUndefined()
  })

  it('aligns the tick to the next minute boundary', async () => {
    await ensureTick()
    expect(((await fakeBrowser.alarms.get('tick'))?.scheduledTime ?? 1) % 60_000).toBe(0)
  })

  it('sets the badge, icon and prayer alarm once a location is set', async () => {
    await settingsItem.setValue(HERE)
    await refresh(minsBefore(30))
    expect(await fakeBrowser.action.getBadgeText({})).toBe('30m')
    expect(await fakeBrowser.action.getTitle({})).toBe('Asr at 14:47')
    expect(setIcon).toHaveBeenCalledWith({
      path: { 16: '/icon/next-asr-16.png', 32: '/icon/next-asr-32.png' },
    })
    expect((await fakeBrowser.alarms.get('prayer'))?.scheduledTime).toBe(ASR.getTime())
  })

  it('leaves an unchanged prayer alarm and icon alone', async () => {
    await settingsItem.setValue(HERE)
    await refresh(minsBefore(30))
    const create = vi.spyOn(fakeBrowser.alarms, 'create')
    await refresh(minsBefore(29))
    expect(create).not.toHaveBeenCalled()
    expect(setIcon).toHaveBeenCalledTimes(1)
  })

  it('moves the prayer alarm when an adjustment moves the prayer', async () => {
    await settingsItem.setValue(HERE)
    await refresh(minsBefore(30))
    await settingsItem.setValue({ ...HERE, adjustments: { ...HERE.adjustments, asr: 5 } })
    await refresh(minsBefore(29))
    expect((await fakeBrowser.alarms.get('prayer'))?.scheduledTime).toBe(ASR.getTime() + 5 * 60_000)
  })

  it('does not touch the badge while the glow owns it', async () => {
    await settingsItem.setValue(HERE)
    await glowUntilItem.setValue(minsBefore(29).getTime() + 1)
    await refresh(minsBefore(29))
    expect(await fakeBrowser.action.getBadgeText({})).toBe('')
  })
})

describe('glow', () => {
  beforeEach(async () => {
    await settingsItem.setValue(HERE)
    vi.useFakeTimers({ now: ASR })
  })

  it('pulses the short name for 60 s, then hands the badge back', async () => {
    const done = glow(ASR.getTime())
    await vi.advanceTimersByTimeAsync(GLOW_MS / 2)
    expect(await fakeBrowser.action.getBadgeText({})).toBe('Asr')
    expect(await glowUntilItem.getValue()).toBe(ASR.getTime() + GLOW_MS)
    await vi.advanceTimersByTimeAsync(GLOW_MS / 2 + 100)
    await done
    expect(await glowUntilItem.getValue()).toBe(0)
    expect(await fakeBrowser.action.getBadgeTextColor({})).toBe('#FFFFFF')
    // Next is Maghrib, hours away: the badge clears and the alarm moves on.
    expect(await fakeBrowser.action.getBadgeText({})).toBe('')
    expect((await fakeBrowser.alarms.get('prayer'))?.scheduledTime).toBe(
      new Date('2026-11-20T16:07:00Z').getTime(),
    )
  })

  it('uses the Arabic short name', async () => {
    await settingsItem.setValue({ ...HERE, lang: 'ar' })
    const done = glow(ASR.getTime())
    await vi.advanceTimersByTimeAsync(1000)
    expect(await fakeBrowser.action.getBadgeText({})).toBe('عصر')
    await vi.advanceTimersByTimeAsync(GLOW_MS)
    await done
  })

  it('uses 3-letter names on Firefox, where 4 letters clip', async () => {
    const ISHA = new Date('2026-11-20T17:37:00Z')
    vi.setSystemTime(ISHA)
    vi.stubEnv('FIREFOX', 'true') // WXT sets a boolean; stubEnv types only allow strings
    try {
      const done = glow(ISHA.getTime())
      await vi.advanceTimersByTimeAsync(1000)
      expect(await fakeBrowser.action.getBadgeText({})).toBe('Ish')
      await vi.advanceTimersByTimeAsync(GLOW_MS)
      await done
    } finally {
      vi.unstubAllEnvs()
    }
  })

  it('is skipped when muted', async () => {
    await settingsItem.setValue({ ...HERE, glow: false })
    await glow(ASR.getTime())
    expect(await glowUntilItem.getValue()).toBe(0)
  })

  it('is skipped when the alarm fires more than 2 minutes late', async () => {
    vi.setSystemTime(ASR.getTime() + 3 * 60_000)
    await glow(ASR.getTime())
    expect(await glowUntilItem.getValue()).toBe(0)
  })

  it.each([
    ['tick first', ['tick', 'prayer']],
    ['prayer first', ['prayer', 'tick']],
  ])('keeps its label when the tick fires in the same minute (%s)', async (_, order) => {
    const run = (name: string) =>
      serial(() => (name === 'prayer' ? glow(ASR.getTime()) : refresh()))
    const done = Promise.all(order.map(run))
    await vi.advanceTimersByTimeAsync(5000)
    expect(await fakeBrowser.action.getBadgeText({})).toBe('Asr')
    await vi.advanceTimersByTimeAsync(GLOW_MS)
    await done
    expect(await fakeBrowser.action.getBadgeText({})).toBe('')
  })

  it('is skipped when the prayer moved since the alarm was set', async () => {
    await settingsItem.setValue({ ...HERE, adjustments: { ...HERE.adjustments, asr: 5 } })
    await glow(ASR.getTime())
    expect(await glowUntilItem.getValue()).toBe(0)
  })
})

describe('badge window setting', () => {
  it.each([
    [15, 20, ''],
    [15, 15, '15m'],
    [60, 45, '45m'],
    [60, 61, ''],
    ['always', 120, '2h00'],
  ] as const)('window %s, %i min before: %j', (badgeWindow, min, text) => {
    expect(toolbarState({ ...HERE, badgeWindow }, minsBefore(min), 'en')).toMatchObject({ text })
  })
})

describe('Jumuah', () => {
  it('names a Friday Dhuhr Jumuah in the tooltip (20 Nov 2026 is a Friday)', () => {
    const title = toolbarState(HERE, new Date('2026-11-20T09:00:00Z'), 'en').title
    expect(title).toMatch(/^Jumu’ah at 12:0\d$/)
    expect(toolbarState(HERE, new Date('2026-11-19T09:00:00Z'), 'en').title).toMatch(/^Dhuhr at/)
  })
})

describe('polar night', () => {
  it('Tromsø in December still gets a tooltip and a prayer alarm', async () => {
    await settingsItem.setValue({ ...HERE, lat: 69.6492, lng: 18.9553, tz: 'Europe/Oslo' })
    await refresh(new Date('2026-12-05T11:50:00Z'))
    expect(await fakeBrowser.action.getTitle({})).toMatch(/^Isha at \d\d:\d\d$/)
    expect(await fakeBrowser.alarms.get('prayer')).toBeDefined()
  })
})

describe('notification at prayer time', () => {
  let create: MockInstance
  beforeEach(async () => {
    await settingsItem.setValue(HERE)
    vi.useFakeTimers({ now: ASR })
    create = vi.spyOn(fakeBrowser.notifications, 'create').mockResolvedValue(undefined)
  })

  it('notifies with the prayer, its time and the place, and still glows', async () => {
    const done = glow(ASR.getTime())
    await vi.advanceTimersByTimeAsync(1000)
    expect(create).toHaveBeenCalledWith(
      `prayer-${ASR.getTime()}`,
      expect.objectContaining({
        type: 'basic',
        iconUrl: expect.stringMatching(/\/icon\/prayer-asr-128\.png$/),
        title: 'It’s time for Asr',
        message: '14:47 · Tunis',
      }),
    )
    expect(await fakeBrowser.action.getBadgeText({})).toBe('Asr')
    await vi.advanceTimersByTimeAsync(GLOW_MS)
    await done
  })

  it('notifies without the glow when the glow is off', async () => {
    await settingsItem.setValue({ ...HERE, glow: false })
    await glow(ASR.getTime())
    expect(create).toHaveBeenCalledOnce()
    expect(await glowUntilItem.getValue()).toBe(0)
  })

  it('stays quiet when turned off, or when the alarm is late', async () => {
    await settingsItem.setValue({ ...HERE, notify: false, glow: false })
    await glow(ASR.getTime())
    await settingsItem.setValue(HERE)
    vi.setSystemTime(ASR.getTime() + 3 * 60_000)
    await glow(ASR.getTime())
    expect(create).not.toHaveBeenCalled()
  })

  it('a failed notification does not stop the glow', async () => {
    create.mockRejectedValue(new Error('blocked'))
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const done = glow(ASR.getTime())
    await vi.advanceTimersByTimeAsync(1000)
    expect(await fakeBrowser.action.getBadgeText({})).toBe('Asr')
    await vi.advanceTimersByTimeAsync(GLOW_MS)
    await done
  })
})

/** These APIs type their spies after the callback overload; resolve them as the promise ones do. */
const stub = (spy: unknown, value: unknown) => (spy as MockInstance).mockResolvedValue(value)

describe('adhan overlay at prayer time', () => {
  let contains: MockInstance
  let inject: MockInstance
  let send: MockInstance
  let notify: MockInstance
  beforeEach(async () => {
    await settingsItem.setValue({ ...HERE, adhanOverlay: true })
    vi.useFakeTimers({ now: ASR })
    contains = stub(vi.spyOn(fakeBrowser.permissions, 'contains'), true)
    stub(vi.spyOn(fakeBrowser.tabs, 'query'), [{ id: 7 } as Browser.tabs.Tab])
    inject = stub(vi.spyOn(fakeBrowser.scripting, 'executeScript'), [])
    send = stub(vi.spyOn(fakeBrowser.tabs, 'sendMessage'), undefined)
    notify = stub(vi.spyOn(fakeBrowser.notifications, 'create'), '')
  })

  const run = async () => {
    const done = glow(ASR.getTime())
    await vi.advanceTimersByTimeAsync(1000)
    const badge = await fakeBrowser.action.getBadgeText({})
    await vi.advanceTimersByTimeAsync(GLOW_MS)
    await done
    return badge
  }

  it('injects into the active tab, then sends the lines, and still glows', async () => {
    expect(await run()).toBe('Asr')
    expect(contains).toHaveBeenCalledWith({ origins: ['<all_urls>'] })
    expect(fakeBrowser.tabs.query).toHaveBeenCalledWith({ active: true, lastFocusedWindow: true })
    expect(inject).toHaveBeenCalledOnce()
    expect(inject).toHaveBeenCalledWith({
      target: { tabId: 7 },
      files: ['/content-scripts/adhan.js'],
    })
    expect(send).toHaveBeenCalledWith(
      7,
      expect.objectContaining({
        type: 'awqat-adhan',
        lang: 'en',
        title: 'It’s time for Asr',
        close: 'Close the adhan',
      }),
    )
    // Tunis: two opening takbirs, no Fajr line.
    expect(send.mock.calls[0]?.[1].steps).toHaveLength(11 + 2)
  })

  it('stays off when the setting is off, without the permission, or when late', async () => {
    await settingsItem.setValue({ ...HERE, adhanOverlay: false })
    await run()
    await settingsItem.setValue({ ...HERE, adhanOverlay: true })
    contains.mockResolvedValue(false)
    await run()
    contains.mockResolvedValue(true)
    vi.setSystemTime(ASR.getTime() + 3 * 60_000)
    await glow(ASR.getTime())
    expect(inject).not.toHaveBeenCalled()
    expect(send).not.toHaveBeenCalled()
  })

  it('a page that refuses the script still gets the glow and the notification', async () => {
    inject.mockRejectedValue(new Error('Cannot access a chrome:// URL'))
    expect(await run()).toBe('Asr')
    expect(notify).toHaveBeenCalledOnce()
    expect(send).not.toHaveBeenCalled()
  })

  it('runs with the glow off too', async () => {
    await settingsItem.setValue({ ...HERE, adhanOverlay: true, glow: false })
    await glow(ASR.getTime())
    await vi.advanceTimersByTimeAsync(0)
    expect(send).toHaveBeenCalledOnce()
  })
})
