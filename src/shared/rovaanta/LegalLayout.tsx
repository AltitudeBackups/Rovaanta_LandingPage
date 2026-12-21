import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

import { SiteNav } from './SiteNav'
import { SiteFooter } from './SiteFooter'
import { CookieBanner, ScrollLines, ScrollProgress } from './SiteExtras'
import { COMPANY, go, scrollToSection, type Navigate, type Page } from './site'

export type LegalSection = { id: string; title: string; body: React.ReactNode }

type Props = {
  page: Page
  title: string
  intro: string
  version: string
  effective: string
  accent: string
  accentTint: string
  contactEmail: string
  sections: LegalSection[]
  section?: string
  onNavigate?: Navigate
}

/** Shared shell for the legal pages: record-style header, sticky contents with active marker, readable body. */
export function LegalLayout({ page, title, intro, version, effective, accent, accentTint, contactEmail, sections, section, onNavigate }: Props) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    if (!section) return
    const t = setTimeout(() => scrollToSection(section), 80)
    return () => clearTimeout(t)
  }, [section])

  useEffect(() => {
    const onScroll = () => {
      let current = sections[0]?.id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.3) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections])

  const other = page === 'terms' ? { page: 'privacy' as Page, label: 'Privacy Policy' } : { page: 'terms' as Page, label: 'Terms & Conditions' }

  return (
    <div id="top" className="relative overflow-x-clip bg-paper font-sans text-ink">
      <ScrollProgress />
      <ScrollLines />
      <SiteNav page={page} active="" onNavigate={onNavigate} />

      <main className="relative z-10">
        <header className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:pt-40">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}>
            <p className="font-mono text-sm" style={{ color: accent }}>Legal</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>
          </motion.div>
          <motion.dl
            className="rounded-[2rem] p-6 text-sm"
            style={{ background: accentTint }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            {[
              ['Effective', effective],
              ['Version', version],
              ['Entity', COMPANY.legal],
              ['Applies to', 'rovaanta.net and the Rovaanta app'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4 border-b border-ink/10 py-2.5 last:border-0">
                <dt className="w-24 shrink-0 font-mono text-xs leading-5 text-ink-soft">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </header>

        <div className="border-t border-line bg-white">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[260px_1fr] lg:gap-16 lg:py-20">
            <nav className="lg:sticky lg:top-28 lg:self-start" aria-label="Contents">
              <p className="font-mono text-xs text-ink-mute">On this page</p>
              <ul className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-0.5 lg:overflow-visible lg:pb-0">
                {sections.map((s, i) => {
                  const on = active === s.id
                  return (
                    <li key={s.id} className="shrink-0">
                      <button
                        onClick={() => scrollToSection(s.id)}
                        className={`relative flex w-full items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2 text-left text-sm transition-colors duration-150 lg:whitespace-normal ${
                          on ? 'font-semibold text-ink' : 'text-ink-soft hover:text-ink'
                        } max-lg:bg-mist`}
                      >
                        {on && <motion.span layoutId={`legal-marker-${page}`} className="absolute inset-0 rounded-xl" style={{ background: accentTint }} transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                        <span className="relative font-mono text-xs text-ink-mute">{String(i + 1).padStart(2, '0')}</span>
                        <span className="relative">{s.title}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <button onClick={() => go(page, onNavigate, other.page, 'top')} className="mt-6 hidden text-sm font-semibold lg:block" style={{ color: accent }}>
                Read our {other.label}
              </button>
            </nav>

            <article className="min-w-0 max-w-3xl">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-line pb-10 pt-2 last:border-0 [&:not(:first-child)]:pt-10">
                  <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold sm:text-3xl">
                    <span className="font-mono text-base font-medium" style={{ color: accent }}>{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-[1.05rem] leading-relaxed text-ink-soft [&_li]:pl-1 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">{s.body}</div>
                </section>
              ))}

              <div className="mt-10 flex flex-col gap-4 rounded-[2rem] p-7 sm:flex-row sm:items-center sm:justify-between" style={{ background: accentTint }}>
                <div>
                  <p className="font-display text-xl font-bold">Questions about this policy?</p>
                  <p className="mt-1 text-ink-soft">We answer within five business days.</p>
                </div>
                <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 self-start rounded-2xl bg-ink px-5 py-3 font-semibold text-white sm:self-auto">
                  <Mail className="h-4 w-4" /> {contactEmail}
                </a>
              </div>
            </article>
          </div>
        </div>
      </main>

      <SiteFooter page={page} onNavigate={onNavigate} />
      <CookieBanner page={page} onNavigate={onNavigate} />
    </div>
  )
}
