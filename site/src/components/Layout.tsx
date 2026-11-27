import { AUTHOR_URL, CHROME_URL, href, messages, REPO_URL } from '../i18n'
import type { Lang, Page } from '../i18n/types'
import { ArchIcon, BRANDS, Brand, PATHS, Stroke } from './icons'

const LANG_NAMES: Record<Lang, string> = { en: 'EN', fr: 'FR', ar: 'ع' }
const LANG_TITLES: Record<Lang, string> = { en: 'English', fr: 'Français', ar: 'العربية' }

const iconBtn =
  'flex size-10 items-center justify-center rounded-[10px] text-muted hover:bg-field-bg hover:text-ink'

/** Native <details> dropdown: works without JS; the inline script in index.html closes it on outside click. */
function LangSwitch({ lang, page }: { lang: Lang; page: Page }) {
  return (
    <details data-menu className="relative">
      <summary
        aria-label={messages[lang].langLabel}
        className="flex h-10 cursor-pointer list-none items-center gap-1.5 rounded-[10px] px-2.5 text-[13px] font-semibold text-muted hover:bg-field-bg hover:text-ink [&::-webkit-details-marker]:hidden"
      >
        <Stroke d={PATHS.globe} size={18} width={1.8} />
        {LANG_NAMES[lang]}
        <Stroke d={PATHS.chevron} size={14} />
      </summary>
      <ul className="absolute end-0 top-full z-10 mt-1 flex min-w-36 flex-col rounded-xl border border-line bg-bg p-1 shadow-lg">
        {(['en', 'fr', 'ar'] as const).map((l) => (
          <li key={l}>
            <a
              href={href(l, page)}
              lang={l}
              hrefLang={l}
              aria-current={l === lang ? 'page' : undefined}
              className={`flex rounded-lg px-3 py-2 text-sm hover:bg-field-bg ${
                l === lang ? 'font-semibold text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {LANG_TITLES[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}

function ThemeToggle({ lang }: { lang: Lang }) {
  return (
    <button
      type="button"
      data-theme-toggle
      aria-label={messages[lang].themeLabel}
      className={`${iconBtn} cursor-pointer`}
    >
      <span className="theme-moon">
        <Stroke d={PATHS.theme} size={18} width={1.8} />
      </span>
      <span className="theme-sun">
        <Stroke d={PATHS.sun} size={18} width={1.8} />
      </span>
    </button>
  )
}

export function Header({ lang, page }: { lang: Lang; page: Page }) {
  const t = messages[lang]
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-[1168px] flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <a href={href(lang, 'home')} className="flex items-center gap-2.5 text-ink">
          <ArchIcon size={32} next={2} />
          <span
            className={
              lang === 'ar'
                ? 'text-xl font-semibold'
                : 'text-lg font-semibold tracking-[0.14em] uppercase'
            }
          >
            {t.wordmark}
          </span>
        </a>
        <div className="flex flex-wrap items-center gap-1 text-sm">
          {page === 'home' && (
            <a href={REPO_URL} aria-label="GitHub" title="GitHub" className={iconBtn}>
              <Brand d={BRANDS.github} size={18} />
            </a>
          )}
          <ThemeToggle lang={lang} />
          <LangSwitch lang={lang} page={page} />
          {page === 'home' && (
            <a
              href={CHROME_URL}
              className="ms-1.5 flex h-10 items-center gap-2 rounded-[10px] bg-hero px-4 font-medium text-white hover:brightness-110"
            >
              <Brand d={BRANDS.chrome} size={16} />
              {t.ctaChrome}
            </a>
          )}
        </div>
      </nav>
    </header>
  )
}

export function Footer({ lang, page }: { lang: Lang; page: Page }) {
  const t = messages[lang]
  const other: Page = page === 'home' ? 'privacy' : 'home'
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1168px] flex-wrap items-center justify-between gap-3 px-6 py-7 text-sm text-muted">
        <span>
          {t.footMade}{' '}
          <a href={AUTHOR_URL} className="text-accent underline" dir="ltr">
            @ayoub3bidi
          </a>
        </span>
        <span className="flex flex-wrap gap-5">
          <a href={href(lang, other)} className="underline hover:text-ink">
            {page === 'home' ? t.navPrivacy : t.navHome}
          </a>
          <a href={REPO_URL} className="underline hover:text-ink">
            GitHub
          </a>
          <span>{t.footCopy}</span>
        </span>
      </div>
    </footer>
  )
}
