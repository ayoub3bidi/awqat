import { LANG_NAMES, type Lang, messages } from '../../lib/i18n'
import { updateSettings } from '../../lib/settings'
import { LocationPicker } from './LocationPicker'
import { ArchIcon } from './ui'

/** First run, no location yet. Saving one switches App to the main screen. */
export function Onboarding({ lang }: { lang: Lang }) {
  const p = messages[lang].popup
  return (
    <main className="flex h-full flex-col overflow-y-auto px-5 pt-7 pb-4">
      <div className="flex flex-col items-center gap-2.5 text-center">
        <ArchIcon size={56} next={3} />
        <h1 className="mt-1.5 text-xl font-semibold tracking-[-0.01em]">{p.onboardTitle}</h1>
        <p className="text-sm leading-normal text-muted">{p.onboardBody}</p>
      </div>
      <div className="mt-[22px]">
        <LocationPicker lang={lang} primary />
      </div>
      <div className="mt-auto flex items-center justify-center gap-1.5 pt-4 text-xs text-muted">
        <label htmlFor="lang">{p.language}</label>
        <select
          id="lang"
          value={lang}
          onChange={(e) => updateSettings({ lang: e.target.value as Lang })}
          className="h-8 rounded-lg border border-field bg-field-bg px-2 text-xs text-ink"
        >
          {(Object.keys(LANG_NAMES) as Lang[]).map((l) => (
            <option key={l} value={l}>
              {LANG_NAMES[l]}
            </option>
          ))}
        </select>
      </div>
    </main>
  )
}
