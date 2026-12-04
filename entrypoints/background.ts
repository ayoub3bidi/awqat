import { watchSettings } from '../lib/settings'
import { ensureTick, glow, refresh, serial } from '../lib/toolbar'

export default defineBackground(() => {
  // Registered synchronously, or events that wake the worker are lost.
  const start = () => serial(() => ensureTick().then(() => refresh()))
  browser.runtime.onInstalled.addListener(start)
  browser.runtime.onStartup.addListener(start) // alarms aren't guaranteed to survive a restart
  browser.alarms.onAlarm.addListener((a) =>
    serial(() => (a.name === 'prayer' ? glow(a.scheduledTime) : refresh())),
  )
  watchSettings(() => serial(() => refresh()))
})
