import { beforeEach, expect, it, vi } from 'vitest'
import { fakeBrowser } from 'wxt/testing/fake-browser'
import { DEFAULTS, getSettings, updateSettings, watchSettings } from '../lib/settings'

beforeEach(() => fakeBrowser.reset())

it('returns the defaults on first read', async () => {
  expect(await getSettings()).toEqual(DEFAULTS)
})

it('notifies watchers on change', async () => {
  const cb = vi.fn()
  const unwatch = watchSettings(cb)
  await updateSettings({ glow: false })
  await vi.waitFor(() => expect(cb).toHaveBeenCalledOnce())
  expect(cb.mock.calls[0]?.[0].glow).toBe(false)
  unwatch()
})

it('clamps adjustments to ±30 minutes and keeps the others', async () => {
  await updateSettings({ adjustments: { ...DEFAULTS.adjustments, asr: 3 } })
  const s = await updateSettings({ adjustments: { ...DEFAULTS.adjustments, asr: 45, isha: -40 } })
  expect(s.adjustments).toEqual({ fajr: 0, dhuhr: 0, asr: 30, maghrib: 0, isha: -30 })
})

it('a new location re-picks the preset while the method is automatic', async () => {
  const s = await updateSettings({ lat: 33.6, lng: 73.0, tz: 'Asia/Karachi', country: 'PK' })
  expect([s.method, s.madhab]).toEqual(['Karachi', 'hanafi'])
})

it("a new location keeps the user's own method", async () => {
  await updateSettings({ method: 'Egyptian', methodSource: 'user' })
  const s = await updateSettings({ lat: 36.8, lng: 10.2, tz: 'Africa/Tunis', country: 'TN' })
  expect(s.method).toBe('Egyptian')
})
