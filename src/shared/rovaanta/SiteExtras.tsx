import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Cookie } from 'lucide-react'

import { go, type Navigate, type Page } from './site'

const EASE = [0.23, 1, 0.32, 1] as const

/** Thin brand-coloured lines fixed behind the page that draw and drift as you scroll. */
export function ScrollLines() {
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })
  const draw = useTransform(p, [0, 1], [0.08, 1])
  const shiftA = useTransform(p, [0, 1], [0, -260])
  const shiftB = useTransform(p, [0, 1], [0, 180])
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.svg style={{ y: shiftA }} className="absolute -left-20 top-0 h-[140%] w-[60%]" viewBox="0 0 600 1400" fill="none" preserveAspectRatio="none">
        <motion.path d="M20 0 C 220 220, -80 520, 260 760 S 420 1180, 120 1400" stroke="#FF0038" strokeOpacity="0.22" strokeWidth="1.5" style={{ pathLength: draw }} />
        <motion.path d="M80 0 C 300 260, 0 560, 340 800 S 520 1200, 220 1400" stroke="#FF5C00" strokeOpacity="0.18" strokeWidth="1.2" style={{ pathLength: draw }} />
      </motion.svg>
      <motion.svg style={{ y: shiftB }} className="absolute -right-10 -top-40 h-[140%] w-[55%]" viewBox="0 0 600 1400" fill="none" preserveAspectRatio="none">
        <motion.path d="M580 0 C 360 300, 640 600, 300 860 S 120 1200, 480 1400" stroke="#0000FF" strokeOpacity="0.16" strokeWidth="1.3" style={{ pathLength: draw }} />
        <motion.path d="M520 0 C 300 320, 600 640, 240 900 S 80 1220, 420 1400" stroke="#41ab5d" strokeOpacity="0.2" strokeWidth="1.2" style={{ pathLength: draw }} />
      </motion.svg>
    </div>
  )
}

/** Reading progress bar along the very top edge. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return <motion.div className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-rv-red" style={{ scaleX: x }} />
}

/** Fades and lifts children in once, when they enter view. */
export function Reveal({ children, delay = 0, y = 24, className = '' }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** GDPR consent banner with granular preferences. Re-opened from the footer. */
export function CookieBanner({ page, onNavigate }: { page: Page; onNavigate?: Navigate }) {
  const [open, setOpen] = useState(false)
  const [prefs, setPrefs] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    let decided = false
    try {
      decided = !!window.localStorage.getItem('rv-consent')
    } catch {}
    const t = setTimeout(() => !decided && setOpen(true), 900)
    const reopen = () => {
      setOpen(true)
      setPrefs(true)
    }
    window.addEventListener('rv-open-cookies', reopen)
    return () => {
      clearTimeout(t)
      window.removeEventListener('rv-open-cookies', reopen)
    }
  }, [])

  const decide = (value: string) => {
    try {
      window.localStorage.setItem('rv-consent', value)
    } catch {}
    setOpen(false)
    setPrefs(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-[80] max-w-md rounded-3xl border border-line bg-white p-5 shadow-[0_24px_60px_-20px_rgba(18,19,26,0.35)] sm:right-auto"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-tint">
              <Cookie className="h-5 w-5 text-rv-orange" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold">We use a few cookies</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Essential cookies keep the site working. With your OK, we also measure visits to improve it. Read our{' '}
                <button onClick={() => go(page, onNavigate, 'privacy', 'cookies')} className="font-medium text-ink underline">
                  privacy policy
                </button>
                .
              </p>
            </div>
          </div>

          {prefs && (
            <div className="mt-4 space-y-2 rounded-2xl bg-mist p-3">
              {[
                { label: 'Essential', desc: 'Needed for the site to work', on: true, set: undefined },
                { label: 'Analytics', desc: 'Anonymous visit statistics', on: analytics, set: setAnalytics },
                { label: 'Marketing', desc: 'Measure campaign results', on: marketing, set: setMarketing },
              ].map((c) => (
                <label key={c.label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5">
                  <span>
                    <span className="block text-sm font-semibold">{c.label}</span>
                    <span className="block text-xs text-ink-mute">{c.desc}</span>
                  </span>
                  <button
                    type="button"
                    disabled={!c.set}
                    onClick={() => c.set?.(!c.on)}
                    aria-pressed={c.on}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-150 ${c.on ? 'bg-rv-green' : 'bg-line'} disabled:opacity-60`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform duration-150 ${c.on ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                  </button>
                </label>
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => decide('all')} className="rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white">
              Accept all
            </button>
            <button onClick={() => decide('essential')} className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold">
              Reject optional
            </button>
            {prefs ? (
              <button onClick={() => decide(`custom:${analytics ? 'a' : ''}${marketing ? 'm' : ''}`)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-rv-blue">
                Save choices
              </button>
            ) : (
              <button onClick={() => setPrefs(true)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-rv-blue">
                Preferences
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

