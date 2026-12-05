import { useEffect, useRef } from 'react'
import { browser } from 'wxt/browser'
import { ALL_SITES } from '../../lib/adhan'
import { LANG_NAMES, type Lang, messages, resolveLang } from '../../lib/i18n'
import { placeLabel } from '../../lib/location'
import { PRAYERS } from '../../lib/prayer'
import { METHOD_IDS, type MethodId, presetFor } from '../../lib/presets'
import {
  BADGE_WINDOWS,
  type BadgeWindow,
  MAX_ADJUSTMENT,
  MAX_HIJRI_OFFSET,
  type Settings,
  updateSettings,
} from '../../lib/settings'
import { LocationPicker } from './LocationPicker'
import { PATHS, Segmented, Select, Stepper, Stroke, sectionLabel } from './ui'

const REPO_URL = 'https://github.com/ayoub3bidi/awqat'
const SITE_URL = 'https://awqat.ayoub3bidi.me'
// The items' own labels already use the small uppercase `sectionLabel`, so groups read apart.
const group = 'flex flex-col gap-[22px] border-t border-line pt-[18px]'
const groupLabel = '-mb-2 text-[13px] font-semibold text-ink'

type Props = { s: Settings; lang: Lang; uiLang: string; onBack: () => void }

/** Every change saves at once; the background picks it up through storage.onChanged. */
export function SettingsScreen({ s, lang, uiLang, onBack }: Props) {
  const t = messages[lang]
  const p = t.popup
  const backButton = useRef<HTMLButtonElement>(null)

  useEffect(() => backButton.current?.focus(), [])
  // Show the real state: the site access can be removed from the browser's extensions page, and
  // in Firefox the permission prompt can close the popup before the grant is saved.
  const adhanOn = s.adhanOverlay
  useEffect(() => {
    browser.permissions.contains(ALL_SITES).then((granted) => {
      if (granted !== adhanOn) updateSettings({ adhanOverlay: granted })
    })
  }, [adhanOn])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onBack()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-1 border-b border-line ps-2 pe-4 py-2.5">
        <button
          ref={backButton}
          type="button"
          onClick={onBack}
          aria-label={p.back}
          className="flex size-11 items-center justify-center rounded-[10px]"
        >
          <Stroke d={PATHS.back} size={20} className="rtl:-scale-x-100" />
        </button>
        <h1 className="text-base font-semibold">{p.settings}</h1>
      </header>

      <main className="flex flex-1 flex-col overflow-y-auto [scrollbar-width:thin]">
        <div className="flex flex-col gap-[22px] px-5 pt-[18px] pb-5">
          <section className="flex flex-col gap-2.5">
            <h2 className={sectionLabel}>{p.location}</h2>
            <div className="flex items-center gap-2 text-[15px]">
              <Stroke d={PATHS.mapPin} size={16} className="shrink-0 text-accent">
                <circle cx="12" cy="9.5" r="2.5" />
              </Stroke>
              <span>{placeLabel(s, lang)}</span>
            </div>
            <LocationPicker lang={lang} primary={false} />
          </section>

          <section className={group}>
            <h2 className={groupLabel}>{p.groupAlerts}</h2>
            <Segmented
              legend={p.badgeWindow}
              name="badgeWindow"
              value={String(s.badgeWindow)}
              options={BADGE_WINDOWS.map((w) => [String(w), p.badgeWindows[w]])}
              onChange={(v) =>
                updateSettings({ badgeWindow: (v === 'always' ? v : Number(v)) as BadgeWindow })
              }
            >
              <span className="text-xs text-muted">{p.badgeWindowHelp}</span>
            </Segmented>

            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-[15px]">
              <span className="flex flex-col gap-0.5">
                <span>{p.notify}</span>
                <span className="text-xs text-muted">{p.notifyHelp}</span>
              </span>
              <input
                type="checkbox"
                checked={s.notify}
                onChange={(e) => updateSettings({ notify: e.target.checked })}
                className="m-0 size-5 shrink-0 accent-[#0F6E56]"
              />
            </label>

            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-[15px]">
              <span className="flex flex-col gap-0.5">
                <span>{p.glow}</span>
                <span className="text-xs text-muted">{p.glowHelp}</span>
              </span>
              <input
                type="checkbox"
                checked={s.glow}
                onChange={(e) => updateSettings({ glow: e.target.checked })}
                className="m-0 size-5 shrink-0 accent-[#0F6E56]"
              />
            </label>

            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-[15px]">
              <span className="flex flex-col gap-0.5">
                <span>{p.adhan}</span>
                <span className="text-xs text-muted">{p.adhanHelp}</span>
              </span>
              <input
                type="checkbox"
                checked={s.adhanOverlay}
                onChange={(e) => {
                  if (e.target.checked) {
                    // No await before the request: the browser needs it inside the click.
                    browser.permissions.request(ALL_SITES).then((granted) => {
                      if (granted) updateSettings({ adhanOverlay: true })
                    })
                  } else {
                    // Removed first, so the check above doesn't see it still granted and turn it back on.
                    browser.permissions
                      .remove(ALL_SITES)
                      .then(() => updateSettings({ adhanOverlay: false }))
                  }
                }}
                className="m-0 size-5 shrink-0 accent-[#0F6E56]"
              />
            </label>
          </section>

          <section className={group}>
            <h2 className={groupLabel}>{p.groupTimes}</h2>
            <div className="flex flex-col gap-2">
              <label htmlFor="method" className={sectionLabel}>
                {p.method}
              </label>
              <Select
                id="method"
                value={s.method}
                onChange={(e) =>
                  updateSettings({ method: e.target.value as MethodId, methodSource: 'user' })
                }
                className="h-11 text-sm"
              >
                {METHOD_IDS.map((id) => (
                  <option key={id} value={id}>
                    {t.methods[id]}
                  </option>
                ))}
              </Select>
              <span className="text-xs text-muted">
                {p.methodHelp}
                {s.methodSource === 'user' && (
                  <>
                    {' '}
                    <button
                      type="button"
                      className="text-accent underline"
                      onClick={() =>
                        updateSettings({
                          methodSource: 'auto',
                          ...presetFor(s.country ?? undefined),
                        })
                      }
                    >
                      {p.resetMethod}
                    </button>
                  </>
                )}
              </span>
            </div>

            <Segmented
              legend={p.asr}
              name="madhab"
              value={s.madhab}
              options={[
                ['shafi', t.madhabs.shafi],
                ['hanafi', t.madhabs.hanafi],
              ]}
              onChange={(madhab) => updateSettings({ madhab })}
            >
              <span className="text-xs text-muted">{p.madhabHelp}</span>
            </Segmented>

            <section className="flex flex-col gap-1">
              <h2 className={`mb-1 ${sectionLabel}`}>{p.adjust}</h2>
              {PRAYERS.map((name) => (
                <Stepper
                  key={name}
                  label={t.prayers[name]}
                  value={s.adjustments[name]}
                  min={-MAX_ADJUSTMENT}
                  max={MAX_ADJUSTMENT}
                  earlier={p.earlier(t.prayers[name])}
                  later={p.later(t.prayers[name])}
                  onChange={(v) => updateSettings({ adjustments: { ...s.adjustments, [name]: v } })}
                />
              ))}
            </section>

            <section className="flex flex-col gap-1">
              <Stepper
                label={p.hijri}
                value={s.hijriOffset}
                min={-MAX_HIJRI_OFFSET}
                max={MAX_HIJRI_OFFSET}
                earlier={p.hijriEarlier}
                later={p.hijriLater}
                onChange={(hijriOffset) => updateSettings({ hijriOffset })}
              />
              <span className="text-xs text-muted">{p.hijriHelp}</span>
            </section>
          </section>

          <section className={group}>
            <h2 className={groupLabel}>{p.groupAppearance}</h2>
            <div className="flex flex-col gap-2">
              <label htmlFor="lang" className={sectionLabel}>
                {p.language}
              </label>
              <Select
                id="lang"
                value={s.lang}
                onChange={(e) => updateSettings({ lang: e.target.value as Settings['lang'] })}
                className="h-11 text-sm"
              >
                <option value="auto">{p.langAuto(LANG_NAMES[resolveLang('auto', uiLang)])}</option>
                {(Object.keys(LANG_NAMES) as Lang[]).map((l) => (
                  <option key={l} value={l}>
                    {LANG_NAMES[l]}
                  </option>
                ))}
              </Select>
            </div>
            <Segmented
              legend={p.theme}
              name="theme"
              value={s.theme}
              options={[
                ['system', p.themes.system],
                ['light', p.themes.light],
                ['dark', p.themes.dark],
              ]}
              onChange={(theme) => updateSettings({ theme })}
            />
          </section>
        </div>

        <footer className="mt-auto border-t border-line px-5 pt-3 pb-4 text-center text-xs text-muted">
          {p.appName} <span dir="ltr">{browser.runtime.getManifest().version}</span> ·{' '}
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="text-accent">
            {p.openSource}
          </a>{' '}
          ·{' '}
          <a
            href={`${SITE_URL}${lang === 'en' ? '' : `/${lang}`}/privacy`}
            target="_blank"
            rel="noreferrer"
            className="text-accent"
          >
            {p.privacy}
          </a>
        </footer>
      </main>
    </div>
  )
}
