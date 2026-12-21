import React, { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Eye, Target } from 'lucide-react'

import { SiteNav } from '../shared/rovaanta/SiteNav'
import { SiteFooter } from '../shared/rovaanta/SiteFooter'
import { CookieBanner, Reveal, ScrollLines, ScrollProgress } from '../shared/rovaanta/SiteExtras'
import { IMAGES, go, scrollToSection, type Navigate } from '../shared/rovaanta/site'

type Props = Partial<typeof args> & { section?: string; onNavigate?: Navigate }

const EASE = [0.23, 1, 0.32, 1] as const

export default function AboutUs(props: Props) {
  const { headcount, customers, section, onNavigate } = { ...args, ...props }
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18])

  useEffect(() => {
    if (!section) return
    const t = setTimeout(() => scrollToSection(section), 80)
    return () => clearTimeout(t)
  }, [section])

  return (
    <div id="top" className="relative overflow-x-clip bg-paper font-sans text-ink">
      <ScrollProgress />
      <ScrollLines />
      <SiteNav page="about" active="about" onNavigate={onNavigate} />

      <main className="relative z-10">
        {/* HERO: statement left, facts right, full-bleed photo with parallax below */}
        <section ref={heroRef} className="pt-32 lg:pt-40">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <div>
              <p className="font-mono text-sm text-rv-orange">About Rovaanta</p>
              <h1 className="mt-4 font-display text-[2.9rem] font-bold leading-[0.95] tracking-[-0.03em] sm:text-7xl xl:text-[5.4rem]">
                {['Bringing Structure', 'and Clarity to', 'Business Documents'].map((l, i) => (
                  <span key={l} className="block overflow-hidden pb-[0.06em]">
                    <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: i * 0.08, duration: 0.7, ease: EASE }}>
                      {i === 2 ? (
                        <>
                          Business{' '}
                          <span className="relative inline-block">
                            <span className="absolute inset-x-[-0.06em] bottom-[0.06em] top-[0.2em] -z-10 bg-rv-yellow" />
                            Documents
                          </span>
                        </>
                      ) : (
                        l
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>
            <motion.dl className="space-y-4 border-l-2 border-rv-orange pl-6" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6, ease: EASE }}>
              {[
                ['Founded', '2023, London'],
                ['Offices', 'London and New York'],
                ['Team', `${headcount} people`],
                ['Customers', `${customers}+ organisations`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-xs text-ink-mute">{k}</dt>
                  <dd className="font-display text-xl font-semibold">{v}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
          <div className="mx-auto mt-14 max-w-[1320px] px-5 sm:px-8">
            <div className="relative h-[300px] overflow-hidden rounded-[2.25rem] sm:h-[460px] lg:h-[560px]">
              <motion.img style={{ y: imgY, scale: imgScale }} src={IMAGES.office} alt="The Rovaanta team working together in the London office" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.5fr_1fr]">
            <Reveal>
              <p className="font-mono text-sm text-ink-mute">Our story</p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="font-display text-3xl font-medium leading-snug tracking-tight sm:text-4xl">
                At Rovaanta, we believe managing business documents should be more organized, transparent, and efficient. Yet, many organizations still depend on manual processes to handle invoices, contracts, reports, forms, and other essential business records.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                We are building a centralized document intelligence platform that helps businesses bring their documents, information, and processing activities together in one organized environment.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                With Rovaanta, organizations can register documents, manage categories, maintain structured information, coordinate verification activities, and monitor processing workflows through a unified application.
              </p>
            </Reveal>
          </div>
        </section>

        {/* VISION & MISSION: two unequal colour blocks */}
        <section id="vision" className="scroll-mt-24 px-5 sm:px-8">
          <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal className="rounded-[2.25rem] bg-rv-blue p-8 text-white sm:p-12 lg:min-h-[420px]">
              <Eye className="h-8 w-8 text-rv-yellow" />
              <p className="mt-8 font-mono text-sm text-white/80">Our vision</p>
              <p className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">A world where no business decision waits on a lost document.</p>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col rounded-[2.25rem] bg-rv-orange p-8 text-white sm:p-12 lg:mt-16">
              <Target className="h-8 w-8" />
              <p className="mt-8 font-mono text-sm text-white/85">Our mission</p>
              <p className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">Give every team a clear, verified record of each document they handle, from upload to approval.</p>
            </Reveal>
          </div>
          <div className="mx-auto mt-16 grid max-w-[1320px] gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Clarity first', 'Plain words, clear status, no guessing.', '#FF0038'],
              ['Every check counts', 'Verification is a feature, not an afterthought.', '#FF5C00'],
              ['Earn trust daily', 'Security and audit trails come standard.', '#41ab5d'],
              ['Build with users', 'We ship what processing teams ask for.', '#0000FF'],
            ].map(([t, b, c], i) => (
              <Reveal key={t} delay={i * 0.05} className="border-t border-line pt-5">
                <div style={{ background: c }} className="mb-4 h-1 w-10 rounded-full" />
                <p className="font-display text-xl font-semibold">{t}</p>
                <p className="mt-1.5 text-ink-soft">{b}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className="mt-24 scroll-mt-24 bg-white py-24 lg:mt-32 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <Reveal>
                <p className="font-mono text-sm text-rv-red">Leadership team</p>
                <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">The people behind Rovaanta.</h2>
              </Reveal>
              <p className="max-w-sm text-lg text-ink-soft">Operators, engineers and compliance experts who have lived the document problem.</p>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {TEAM.slice(0, 2).map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08} className={i === 1 ? 'lg:mt-20' : ''}>
                  <article className="group">
                    <div className="relative overflow-hidden rounded-[2rem]" style={{ background: m.tint }}>
                      <img src={m.img} alt={`Portrait of ${m.name}`} className="aspect-[5/4] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-3xl font-bold">{m.name}</h3>
                        <p className="font-medium" style={{ color: m.color }}>{m.role}</p>
                      </div>
                    </div>
                    <p className="mt-3 max-w-lg text-ink-soft">{m.bio}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-20 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {TEAM.slice(2).map((m, i) => (
                <Reveal key={m.name} delay={i * 0.05}>
                  <article>
                    <div className="overflow-hidden rounded-[1.5rem]" style={{ background: m.tint }}>
                      <img src={m.img} alt={`Portrait of ${m.name}`} className="aspect-square w-full object-cover object-top" />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold sm:text-xl">{m.name}</h3>
                        <p className="text-sm font-medium" style={{ color: m.color }}>{m.role}</p>
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.bio}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* MILESTONES */}
        <Milestones />

        {/* PARTNERS */}
        <section id="partners" className="scroll-mt-24 bg-green-tint py-24 lg:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-sm text-rv-green">Partnerships</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">We work with good company.</h2>
              <p className="mt-4 text-lg text-ink-soft">Partners help us host, deliver and improve Rovaanta for customers around the world.</p>
              <button onClick={() => go('about', onNavigate, 'home', 'contact')} className="mt-6 flex items-center gap-2 rounded-2xl bg-ink px-5 py-3 font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
                Become a partner <ArrowRight className="h-4 w-4" />
              </button>
            </Reveal>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {PARTNERS.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.04}>
                  <div className="grid gap-2 py-6 sm:grid-cols-[200px_1fr] sm:gap-6">
                    <div>
                      <p className="font-display text-xl font-bold">{p.name}</p>
                      <p className="font-mono text-xs text-ink-mute">{p.type}</p>
                    </div>
                    <p className="text-ink-soft">{p.what}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="py-24 lg:py-28">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">Want to see Rovaanta with your own documents?</h2>
            </Reveal>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => go('about', onNavigate, 'home', 'contact')} className="flex items-center gap-2 rounded-2xl bg-rv-red px-6 py-4 font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
                Book a free demo <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => go('about', onNavigate, 'home', 'pricing')} className="rounded-2xl border border-line bg-white px-6 py-4 font-semibold transition-colors duration-150 hover:border-ink">
                See pricing
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter page="about" onNavigate={onNavigate} />
      <CookieBanner page="about" onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  headcount: 34,
  customers: 60,
}

export const argTypes = {
  headcount: { control: 'number' },
  customers: { control: 'number' },
}

function Milestones() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <section id="milestones" ref={ref} className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal className="text-left lg:text-center">
          <p className="font-mono text-sm text-rv-blue">Company milestones</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">How far we've come.</h2>
        </Reveal>
        <div className="relative mt-16">
          <div className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-line lg:left-1/2 lg:-translate-x-1/2" />
          <motion.div style={{ scaleY: line }} className="absolute bottom-0 left-[7px] top-0 w-0.5 origin-top bg-rv-blue lg:left-1/2 lg:-translate-x-1/2" />
          <ol className="space-y-12">
            {MILESTONES.map((m, i) => {
              const right = i % 2 === 1
              return (
                <li key={m.title} className="relative grid pl-10 lg:grid-cols-2 lg:pl-0">
                  <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full ring-4 ring-paper lg:left-1/2 lg:-translate-x-1/2" style={{ background: m.color }} />
                  <Reveal className={right ? 'lg:col-start-2 lg:pl-14' : 'lg:pr-14 lg:text-right'}>
                    <p className="font-mono text-sm font-semibold" style={{ color: m.color }}>{m.when}</p>
                    <p className="mt-1 font-display text-2xl font-bold">{m.title}</p>
                    <p className="mt-1.5 text-ink-soft">{m.body}</p>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

const TEAM = [
  { name: 'Ananya Mehra', role: 'Co-founder & CEO', img: IMAGES.p1, tint: '#ffe9ee', color: '#FF0038', linkedin: 'https://www.linkedin.com/in/ananya-mehra-rovaanta', bio: 'Led claims operations at a global insurer for 12 years. Started Rovaanta to fix the document chaos she managed every day.' },
  { name: 'Lukas Brandt', role: 'Co-founder & CTO', img: IMAGES.p2, tint: '#ececff', color: '#0000FF', linkedin: 'https://www.linkedin.com/in/lukas-brandt-rovaanta', bio: 'Built document platforms for banks in Frankfurt and London. Leads architecture, security and the product roadmap.' },
  { name: 'Nia Coleman', role: 'Head of Product', img: IMAGES.p3, tint: '#fff0e6', color: '#FF5C00', linkedin: 'https://www.linkedin.com/in/nia-coleman-rovaanta', bio: 'Designs workflows with processing teams, not just for them.' },
  { name: 'Kenji Watanabe', role: 'Lead Engineer', img: IMAGES.p4, tint: '#e9f6ed', color: '#41ab5d', linkedin: 'https://www.linkedin.com/in/kenji-watanabe-rovaanta', bio: 'Runs the Laravel platform, APIs and data model.' },
  { name: 'Isabel Moreno', role: 'Director, Customer Operations', img: IMAGES.p5, tint: '#fffed9', color: '#FF0038', linkedin: 'https://www.linkedin.com/in/isabel-moreno-rovaanta', bio: 'Gets every customer live in days, and keeps them happy.' },
  { name: 'Samir Aziz', role: 'Head of Security & Compliance', img: IMAGES.p6, tint: '#ececff', color: '#0000FF', linkedin: 'https://www.linkedin.com/in/samir-aziz-rovaanta', bio: 'Twenty years in banking compliance. Owns GDPR and audit readiness.' },
]

const MILESTONES = [
  { when: 'March 2023', title: 'Rovaanta is founded', body: 'Ananya and Lukas start the company in London with a pre-seed round.', color: '#FF0038' },
  { when: 'November 2023', title: 'First pilot goes live', body: 'A UK insurer runs 12,000 claim documents through Rovaanta in three months.', color: '#FF5C00' },
  { when: 'June 2024', title: 'Version 1 launches', body: 'Document registry, categories and processing records open to all customers.', color: '#41ab5d' },
  { when: 'February 2025', title: 'Los Angeles office opens', body: 'We open our North America office to support banking and legal customers.', color: '#0000FF' },
  { when: 'January 2026', title: 'Verification workflows', body: 'Field level review, approvals and full audit trails ship in version 2.', color: '#FF0038' },
  { when: 'Later in 2026', title: 'AI acceleration layer', body: 'On our roadmap: automatic reading and classification of documents.', color: '#FF5C00' },
]

const PARTNERS = [
  { name: 'Arclight Cloud', type: 'Hosting partner', what: 'Runs our UK, EU and US regions with ISO 27001 certified data centres.' },
  { name: 'Ledgerline Payments', type: 'Payments partner', what: 'Processes card, PayPal and bank payments securely for our subscriptions.' },
  { name: 'Vantage Consulting Group', type: 'Implementation partner', what: 'Helps large banks and insurers roll Rovaanta out across departments.' },
  { name: 'Oakridge Systems', type: 'Integration partner', what: 'Connects Rovaanta to ERP, CRM and core banking systems.' },
  { name: 'Northbridge Institute of Data', type: 'Research partner', what: 'Works with us on the research behind our planned AI layer.' },
]
