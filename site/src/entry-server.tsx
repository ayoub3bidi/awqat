import { renderToStaticMarkup } from 'react-dom/server'
import { dir, href, langs, messages, SITE_URL } from './i18n'
import type { Lang, Page } from './i18n/types'
import { Landing } from './pages/Landing'
import { Privacy } from './pages/Privacy'

const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_AR' }

function Head({ lang, page }: { lang: Lang; page: Page }) {
  const m = messages[lang].meta
  const title = page === 'home' ? m.homeTitle : m.privacyTitle
  const desc = page === 'home' ? m.homeDesc : m.privacyDesc
  const url = SITE_URL + href(lang, page)
  const image = `${SITE_URL}/og-${lang}.png`
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {langs.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={SITE_URL + href(l, page)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={SITE_URL + href('en', page)} />
      <meta name="theme-color" content="#0F6E56" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={messages[lang].brand} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={OG_LOCALE[lang]} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}

export type Route = { lang: Lang; page: Page; file: string }

export const routes: Route[] = langs.flatMap((lang) => {
  const base = lang === 'en' ? '' : `${lang}/`
  return [
    { lang, page: 'home' as const, file: `${base}index.html` },
    { lang, page: 'privacy' as const, file: `${base}privacy.html` },
  ]
})

export function render({ lang, page }: Route) {
  return {
    lang,
    dir: dir(lang),
    head: renderToStaticMarkup(<Head lang={lang} page={page} />),
    html: renderToStaticMarkup(page === 'home' ? <Landing lang={lang} /> : <Privacy lang={lang} />),
  }
}
