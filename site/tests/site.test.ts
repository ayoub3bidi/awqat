// Checks the prerendered output in dist/. Run `pnpm build` first.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const dist = join(import.meta.dirname, '..', 'dist')
const SITE = 'https://awqat.ayoub3bidi.me'
// Editing the inline script in index.html changes its hash: update the CSP in public/_headers.
const headers = readFileSync(join(dist, '_headers'), 'utf8')

const pages = [
  { file: 'index.html', lang: 'en', dir: 'ltr', url: '/' },
  { file: 'privacy.html', lang: 'en', dir: 'ltr', url: '/privacy' },
  { file: 'fr/index.html', lang: 'fr', dir: 'ltr', url: '/fr/' },
  { file: 'fr/privacy.html', lang: 'fr', dir: 'ltr', url: '/fr/privacy' },
  { file: 'ar/index.html', lang: 'ar', dir: 'rtl', url: '/ar/' },
  { file: 'ar/privacy.html', lang: 'ar', dir: 'rtl', url: '/ar/privacy' },
]

// Links visitors can follow. Nothing on these pages may be *loaded* from another origin.
const ALLOWED_LINKS = [
  'https://seekless.ayoub3bidi.me/',
  'https://github.com/ayoub3bidi',
  'https://github.com/sponsors/ayoub3bidi',
  'https://www.bigdatacloud.com',
  'https://open-meteo.com',
  'https://chromewebstore.google.com/detail/odhdbaelkeelbdfneobllbekmmpaihpd',
  'https://addons.mozilla.org/firefox/addon/awqat/',
  'https://www.youtube.com/watch?v=nHUHVwobUac',
]

describe.each(pages)('$file', ({ file, lang, dir, url }) => {
  const html = readFileSync(join(dist, file), 'utf8')

  it('sets lang and dir', () => {
    expect(html).toContain(`<html lang="${lang}" dir="${dir}">`)
  })

  it('has a canonical URL and hreflang links to all three languages', () => {
    expect(html).toContain(`<link rel="canonical" href="${SITE}${url}"/>`)
    for (const l of ['en', 'fr', 'ar', 'x-default']) {
      expect(html).toMatch(new RegExp(`rel="alternate" hrefLang="${l}"`))
    }
  })

  it('ships only the inline theme script', () => {
    const scripts = html.match(/<script[^>]*>/g) ?? []
    expect(scripts).toEqual(['<script>'])
  })

  it('has its inline script allowed by the CSP hash in _headers', () => {
    const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? ''
    const hash = createHash('sha256').update(script).digest('base64')
    expect(headers).toContain(`'sha256-${hash}'`)
  })

  it('does not name the author’s town', () => {
    expect(html).not.toMatch(/Sakiet|ساقية/)
  })

  it('loads nothing from other origins', () => {
    // canonical/alternate are references, not loads; og:image is fetched by link previews only.
    const tags = (html.match(/<(?:link|img|source)[^>]*>/g) ?? []).filter(
      (tag) => !/rel="(canonical|alternate)"/.test(tag),
    )
    expect(tags.length).toBeGreaterThan(0)
    for (const tag of tags) expect(tag.match(/(?:href|src)="([^"]+)"/)?.[1], tag).toMatch(/^\//)
  })

  it('only links out to known places', () => {
    const links = [...html.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)].map((m) => m[1])
    for (const link of links) {
      expect(
        ALLOWED_LINKS.some((ok) => link.startsWith(ok)),
        link,
      ).toBe(true)
    }
  })

  it('has no unfilled placeholders', () => {
    expect(html).not.toMatch(/\[(DATE|YOUR EMAIL)\]/)
  })
})

describe('privacy pages', () => {
  it.each(pages.filter((p) => p.file.endsWith('privacy.html')))(
    '$file names every permission and the contact address',
    ({ file }) => {
      const html = readFileSync(join(dist, file), 'utf8')
      for (const perm of ['storage', 'alarms', 'geolocation', 'notifications', 'scripting'])
        expect(html).toContain(perm)
      expect(html).toContain('contact@ayoub3bidi.me')
    },
  )
})
