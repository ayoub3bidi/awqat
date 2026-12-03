import { beforeEach, expect, it } from 'vitest'
import { fakeBrowser } from 'wxt/testing/fake-browser'

beforeEach(() => fakeBrowser.reset())

it('runs against the fake browser API', async () => {
  await browser.storage.sync.set({ lang: 'ar' })
  expect(await browser.storage.sync.get('lang')).toEqual({ lang: 'ar' })
})
