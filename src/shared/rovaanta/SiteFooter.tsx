import React, { useState } from 'react'
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react'

import { Logo } from './Logo'
import { SocialIcon } from './SocialIcon'
import { COMPANY, SOCIALS, go, type Navigate, type Page } from './site'

type Props = { page: Page; onNavigate?: Navigate }

/** Footer laid out as a processed document record: fields on the left, metadata on the right. */
export function SiteFooter({ page, onNavigate }: Props) {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [error, setError] = useState('')

  const to = (p: Page, section?: string) => go(page, onNavigate, p, section)

  const columns: { title: string; color: string; links: { label: string; run: () => void }[] }[] = [
    {
      title: 'Product',
      color: '#FF0038',
      links: [
        { label: 'Overview', run: () => to('home', 'product') },
        { label: 'Capabilities', run: () => to('home', 'capabilities') },
        { label: 'How it works', run: () => to('home', 'how-it-works') },
        { label: 'Dashboard preview', run: () => to('home', 'dashboard') },
        { label: 'Pricing', run: () => to('home', 'pricing') },
      ],
    },
    {
      title: 'Solutions',
      color: '#FF5C00',
      links: [
        { label: 'Financial services', run: () => to('home', 'solutions') },
        { label: 'Insurance claims', run: () => to('home', 'solutions') },
        { label: 'Legal teams', run: () => to('home', 'solutions') },
        { label: 'BPO operations', run: () => to('home', 'solutions') },
        { label: 'Admin departments', run: () => to('home', 'solutions') },
      ],
    },
    {
      title: 'Resources',
      color: '#41ab5d',
      links: [
        { label: 'Architecture docs', run: () => to('home', 'architecture') },
        { label: 'Security & trust', run: () => to('home', 'trust') },
        { label: 'Customer stories', run: () => to('home', 'testimonials') },
        { label: 'FAQ', run: () => to('home', 'faq') },
        { label: 'Contact support', run: () => to('home', 'contact') },
      ],
    },
    {
      title: 'Company',
      color: '#0000FF',
      links: [
        { label: 'About Rovaanta', run: () => to('about', 'top') },
        { label: 'Team', run: () => to('about', 'team') },
        { label: 'Vision & mission', run: () => to('about', 'vision') },
        { label: 'Partners', run: () => to('about', 'partners') },
        { label: 'Milestones', run: () => to('about', 'milestones') },
      ],
    },
  ]

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid work email.')
      return
    }
    setError('')
    setJoined(true)
  }

  return (
    <footer className="relative overflow-hidden bg-mist text-ink">
      {/* five-colour sort bar */}
      <div className="flex h-2">
        <span className="flex-[3] bg-rv-red" />
        <span className="flex-[2] bg-rv-orange" />
        <span className="flex-[4] bg-rv-yellow" />
        <span className="flex-[2] bg-rv-green" />
        <span className="flex-[3] bg-rv-blue" />
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-16 sm:px-8 lg:pt-20">
        {/* top band: statement + newsletter */}
        <div className="flex flex-col gap-10 border-b border-line pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Logo size={80} />
            <p className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Every business document, in one place, with a clear status.
            </p>
          </div>
          <form onSubmit={subscribe} className="w-full max-w-md">
            <label htmlFor="rv-news" className="font-mono text-xs font-medium text-ink-mute">
              product_updates.subscribe
            </label>
            {joined ? (
              <p className="mt-3 flex items-center gap-2 rounded-2xl bg-green-tint px-4 py-3.5 text-sm font-medium text-ink">
                <Check className="h-4 w-4 text-rv-green" /> You are on the list. Monthly updates only.
              </p>
            ) : (
              <div className="mt-3 flex gap-2 rounded-2xl border border-line bg-white p-1.5">
                <input
                  id="rv-news"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-ink-mute"
                />
                <button className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
                  Subscribe <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
            {error && <p className="mt-2 text-sm text-rv-red">{error}</p>}
          </form>
        </div>

        {/* record body: link fields + entity metadata */}
        <div className="grid gap-12 py-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-ink">
                  <span className="h-2 w-2 rounded-sm" style={{ background: col.color }} />
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <button onClick={l.run} className="text-left text-[0.95rem] text-ink-soft transition-colors duration-150 hover:text-ink">
                        {l.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-line bg-white p-6">
            <p className="font-mono text-xs font-semibold text-ink-mute">entity_record</p>
            <dl className="mt-4 divide-y divide-line text-sm">
              {[
                ['Legal name', COMPANY.legal],
                ['Registration', COMPANY.reg],
                ['VAT', COMPANY.vat],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 py-2.5">
                  <dt className="w-28 shrink-0 font-mono text-xs leading-5 text-ink-mute">{k}</dt>
                  <dd className="min-w-0 text-ink">{v}</dd>
                </div>
              ))}
              <div className="flex gap-4 py-2.5">
                <dt className="w-28 shrink-0 font-mono text-xs leading-5 text-ink-mute">Head office</dt>
                <dd className="flex min-w-0 gap-1.5 text-ink">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rv-red" />
                  {COMPANY.hq.lines.slice(1).join(', ')}
                </dd>
              </div>
              <div className="flex gap-4 py-2.5">
                <dt className="w-28 shrink-0 font-mono text-xs leading-5 text-ink-mute">Reach us</dt>
                <dd className="min-w-0 space-y-1 text-ink">
                  <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:underline">
                    <Mail className="h-4 w-4 text-rv-orange" /> {COMPANY.email}
                  </a>
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:underline">
                    <Phone className="h-4 w-4 text-rv-green" /> {COMPANY.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* socials */}
        <div className="flex flex-col gap-5 border-t border-line py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-xs font-semibold text-ink-mute">find_us_on</p>
          <ul className="flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink"
                  aria-label={`Rovaanta on ${s.label}`}
                >
                  <SocialIcon id={s.id} className="h-4 w-4" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* legal strip */}
      <div className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-5 text-sm text-ink-mute sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>
            {COMPANY.legal}, 2026. Built for teams that process documents every day.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <button onClick={() => to('terms', 'top')} className="hover:text-ink">Terms & Conditions</button>
            <button onClick={() => to('privacy', 'top')} className="hover:text-ink">Privacy Policy</button>
            <button onClick={() => window.dispatchEvent(new Event('rv-open-cookies'))} className="hover:text-ink">Cookie settings</button>
            <button onClick={() => to(page, 'top')} className="hover:text-ink">Back to top</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
