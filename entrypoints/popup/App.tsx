import { useCallback, useEffect, useState } from 'react'
import { browser } from 'wxt/browser'
import { dirFor, resolveLang } from '../../lib/i18n'
import { getSettings, type Settings, watchSettings } from '../../lib/settings'
import { Main } from './MainScreen'
import { Onboarding } from './Onboarding'
import { SettingsScreen } from './Settings'

const uiLang = browser.i18n.getUILanguage()

export default function App() {
  const [s, setS] = useState<Settings | null>(null)
  const [screen, setScreen] = useState<'main' | 'settings'>('main')
  // Coming back to main (from settings or onboarding) puts focus on the gear, not on <body>.
  const [returned, setReturned] = useState(false)
  const back = useCallback(() => {
    setScreen('main')
    setReturned(true)
  }, [])

  useEffect(() => {
    getSettings().then(setS)
    return watchSettings((next, prev) => {
      if (prev?.lat == null && next.lat != null) setReturned(true)
      setS(next)
    })
  }, [])

  const lang = s ? resolveLang(s.lang, uiLang) : null
  const theme = s?.theme
  useEffect(() => {
    if (!lang) return
    const root = document.documentElement
    root.lang = lang
    root.dir = dirFor(lang)
    // 'system' leaves it to prefers-color-scheme, which the CSS follows live.
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme
    else delete root.dataset.theme
  }, [lang, theme])

  if (!s || !lang) return null
  if (s.lat == null || s.lng == null) return <Onboarding lang={lang} />
  if (screen === 'settings')
    return <SettingsScreen s={s} lang={lang} uiLang={uiLang} onBack={back} />
  return (
    <Main
      s={s}
      at={{ ...s, lat: s.lat, lng: s.lng }}
      lang={lang}
      focusGear={returned}
      onSettings={() => setScreen('settings')}
    />
  )
}
