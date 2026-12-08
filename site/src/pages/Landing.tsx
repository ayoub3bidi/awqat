import { ArchIcon, BRANDS, Brand, PATHS, Stroke } from '../components/icons'
import { Footer, Header } from '../components/Layout'
import { PopupPreview } from '../components/PopupPreview'
import {
  CHROME_URL,
  FIREFOX_URL,
  href,
  messages,
  REPO_URL,
  SISTER_URL,
  SPONSOR_URL,
  VIDEO_URL,
} from '../i18n'
import type { Lang } from '../i18n/types'

const outlineBtn =
  'flex items-center gap-2 rounded-xl border border-field font-medium text-ink hover:bg-field-bg'

function BrowserFrame({ lang }: { lang: Lang }) {
  return (
    <div
      role="img"
      aria-label={messages[lang].heroImgLabel}
      className="min-w-0 flex-[0_1_460px] overflow-hidden rounded-2xl border border-line bg-field-bg"
    >
      <div dir="ltr" className="flex h-12 items-center gap-3 border-b border-line bg-chrome px-3.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-field" />
          <span className="size-2.5 rounded-full bg-field" />
          <span className="size-2.5 rounded-full bg-field" />
        </span>
        <span className="h-7 flex-1 rounded-[14px] bg-omni" />
        <ArchIcon size={24} next={2} raised />
      </div>
      <div className="flex justify-end px-4 pt-2.5 pb-6">
        <div className="min-w-0 overflow-hidden rounded-xl border border-line">
          <PopupPreview lang={lang} />
        </div>
      </div>
    </div>
  )
}

export function Landing({ lang }: { lang: Lang }) {
  const t = messages[lang]
  const ar = lang === 'ar'
  return (
    <>
      <Header lang={lang} page="home" />
      <main>
        <div className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="hero-pattern" />
          <section className="mx-auto flex max-w-[1168px] flex-wrap items-center gap-14 px-6 pt-18 pb-20">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
              <h1
                className={`text-[40px] leading-[1.08] font-semibold sm:text-[56px] ${ar ? '' : 'tracking-[-0.025em]'}`}
              >
                {t.heroTitle}
              </h1>
              <p className="max-w-[34em] text-[19px] leading-[1.6] text-muted">{t.heroSub}</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={CHROME_URL}
                  className="flex h-[52px] items-center gap-2.5 rounded-xl bg-hero px-[22px] text-base font-medium text-white hover:brightness-110"
                >
                  <Brand d={BRANDS.chrome} size={20} />
                  {t.ctaChrome}
                </a>
                <a
                  href={FIREFOX_URL}
                  className={`${outlineBtn} h-[52px] gap-2.5 px-[22px] text-base`}
                >
                  <Brand d={BRANDS.firefox} size={20} />
                  {t.ctaFirefox}
                </a>
              </div>
              <span className="text-sm text-muted">{t.heroMeta}</span>
            </div>
            <BrowserFrame lang={lang} />
          </section>
        </div>

        <section className="bg-band">
          <div className="mx-auto flex max-w-[1168px] flex-wrap items-center gap-14 px-6 py-20">
            <div className="flex size-[200px] flex-none items-center justify-center">
              <ArchIcon size={200} next={3} label={t.storyImgLabel} animate />
            </div>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
              <span
                className={`text-[13px] font-semibold text-accent ${ar ? '' : 'tracking-[0.08em] uppercase'}`}
              >
                {t.storyKicker}
              </span>
              <h2 className="text-[30px] leading-[1.2] font-semibold sm:text-4xl">
                {t.storyTitle}
              </h2>
              <p className="max-w-[36em] text-[17px] leading-[1.7] text-muted">{t.storyBody}</p>
              <ul className="mt-1.5 flex flex-wrap gap-2">
                {t.prayers.map((name, i) => (
                  <li
                    key={name}
                    style={{ '--i': i } as React.CSSProperties}
                    className={`prayer-chip flex h-8 items-center rounded-2xl px-3.5 text-sm ${
                      i === 3
                        ? 'bg-amber font-semibold text-on-amber'
                        : 'border border-field text-ink'
                    }`}
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1168px] px-6 py-22">
          <h2 className="mb-8 text-[30px] font-semibold sm:text-4xl">{t.featTitle}</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            {t.features.map((f) => (
              <div
                key={f.icon}
                className="flex flex-col gap-2.5 rounded-2xl border border-line p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-[10px] bg-next-bg text-next-text">
                  <Stroke d={PATHS[f.icon]} size={20} />
                </span>
                <h3 className="mt-1 text-lg font-semibold">{f.title}</h3>
                <p className="text-[15px] leading-[1.6] text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1168px] px-6 pb-22">
          <div className="flex flex-wrap items-start gap-8 rounded-[20px] bg-next-bg p-6 text-next-text sm:p-10">
            <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-3">
              <h2 className="text-[28px] font-semibold">{t.privTitle}</h2>
              <a href={href(lang, 'privacy')} className="text-[15px] font-medium underline">
                {t.privLink}
              </a>
            </div>
            <ol className="flex min-w-0 flex-[2_1_420px] flex-col gap-3.5">
              {t.privItems.map((text, i) => (
                <li key={text} className="flex gap-3 text-base leading-[1.6]">
                  <span className="flex size-[26px] flex-none items-center justify-center rounded-full bg-bg font-num text-[13px] font-semibold">
                    {i + 1}
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-[1168px] px-6 pb-22">
          <h2 className="mb-8 text-[30px] font-semibold sm:text-4xl">{t.videoTitle}</h2>
          {/* A link, not an embed: the site loads nothing from other origins. */}
          <a
            href={VIDEO_URL}
            aria-label={t.videoLabel}
            className="group relative block overflow-hidden rounded-2xl border border-line"
          >
            <img
              src="/video.jpg"
              alt=""
              width={1120}
              height={630}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
            <span className="absolute inset-0 m-auto flex size-18 items-center justify-center rounded-full bg-hero text-white transition group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                className="ms-1 size-8"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
        </section>

        <section className="mx-auto flex max-w-[1168px] flex-wrap items-center justify-between gap-6 px-6 pb-22">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5">
            <h2 className="text-[28px] font-semibold">{t.ossTitle}</h2>
            <p className="text-base leading-[1.6] text-muted">{t.ossBody}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={REPO_URL} className={`${outlineBtn} h-12 px-5 text-[15px]`}>
              <Stroke d={PATHS.code} size={18} />
              {t.ossCode}
            </a>
            <a href={SPONSOR_URL} className={`${outlineBtn} h-12 px-5 text-[15px]`}>
              <Stroke d={PATHS.heart} size={18} />
              {t.ossSponsor}
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-[1168px] px-6 pb-22">
          <a
            href={`${SISTER_URL}${lang === 'en' ? '/' : `/${lang}/`}`}
            className="group flex flex-wrap items-center gap-5 rounded-2xl border border-line bg-field-bg p-6 sm:p-8"
          >
            <img src="/seekless.svg" alt="" width={56} height={56} className="size-14 flex-none" />
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
              <span
                className={`text-[13px] font-semibold text-accent ${ar ? '' : 'tracking-[0.08em] uppercase'}`}
              >
                {t.sister.kicker}
              </span>
              <h2 className="text-2xl font-semibold">{t.sister.title}</h2>
              <p className="text-[15px] leading-[1.6] text-muted">{t.sister.body}</p>
            </div>
            <span className={`${outlineBtn} h-12 px-5 text-[15px] group-hover:bg-bg`}>
              {t.sister.cta}
              <span aria-hidden="true" className="rtl:-scale-x-100">
                →
              </span>
            </span>
          </a>
        </section>
      </main>
      <Footer lang={lang} page="home" />
    </>
  )
}
