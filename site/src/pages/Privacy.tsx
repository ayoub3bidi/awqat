import type { ReactNode } from 'react'
import { Footer, Header } from '../components/Layout'
import type { Lang } from '../i18n/types'
import { privacyCopy } from './privacy-copy'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h2 className="text-[24px] font-semibold">{title}</h2>
      {children}
    </section>
  )
}

const list = 'flex flex-col gap-1.5 ps-[22px]'

export function Privacy({ lang }: { lang: Lang }) {
  const c = privacyCopy[lang]
  return (
    <>
      <Header lang={lang} page="privacy" />
      <main className="mx-auto flex max-w-[768px] flex-col gap-9 px-6 pt-16 pb-24 text-base leading-[1.7]">
        <div className="flex flex-col gap-2">
          <h1
            className={`text-[36px] leading-[1.15] font-semibold sm:text-[44px] ${lang === 'ar' ? '' : 'tracking-[-0.02em]'}`}
          >
            {c.title}
          </h1>
          <span className="text-sm text-muted">{c.updated}</span>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl bg-next-bg px-7 py-6 text-next-text">
          <h2 className="text-[18px] font-semibold">{c.shortTitle}</h2>
          <p>{c.short}</p>
        </div>

        <Section title={c.storesTitle}>
          <p>{c.storesIntro}</p>
          <ul className={`${list} list-disc`}>
            {c.storesItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{c.storesSync}</p>
        </Section>

        <Section title={c.leavesTitle}>
          <ol className="flex list-decimal flex-col gap-2.5 ps-[22px]">
            <li>{c.leavesItems[0]}</li>
            <li>{c.leavesItems[1]}</li>
          </ol>
          <p>{c.leavesIp}</p>
        </Section>

        <Section title={c.neverTitle}>
          <ul className={`${list} list-disc`}>
            {c.neverItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title={c.permsTitle}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
            {(Object.entries(c.perms) as [string, string][]).map(([perm, why]) => (
              <div
                key={perm}
                className="flex flex-col gap-1 rounded-xl border border-line px-[18px] py-4"
              >
                <code dir="ltr" className="self-start text-[14px] font-semibold text-accent">
                  {perm}
                </code>
                <span className="text-sm leading-[1.6] text-muted">{why}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title={c.deleteTitle}>
          <p>{c.deleteBody}</p>
        </Section>

        <Section title={c.contactTitle}>
          <p>{c.contactBody}</p>
        </Section>
      </main>
      <Footer lang={lang} page="privacy" />
    </>
  )
}
