import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { Logo } from './Logo'
import { NAV_ITEMS, go, type Navigate, type Page } from './site'
import { useMeta } from './useMeta'

type Props = {
  page: Page
  active: string
  onNavigate?: Navigate
}

/** Floating split navigation: logo tab, a dock of links with a travelling marker, and a demo button. */
export function SiteNav({ page, active, onNavigate }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMeta(page)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = (item: (typeof NAV_ITEMS)[number]) => {
    setOpen(false)
    if (item.page === 'about') go(page, onNavigate, 'about')
    else go(page, onNavigate, 'home', item.id)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3">
          <button
            onClick={() => go(page, onNavigate, 'home', 'home')}
            className={`pointer-events-auto flex items-center overflow-hidden rounded-2xl bg-white/90 backdrop-blur-md transition-[box-shadow] duration-200 ${
              scrolled ? 'shadow-[0_8px_30px_-12px_rgba(18,19,26,0.25)]' : ''
            }`}
            aria-label="Rovaanta home"
          >
            <Logo size={page === 'home' ? 60 : 72} />
          </button>

          <nav
            className={`pointer-events-auto hidden items-center gap-0.5 rounded-full border border-line bg-white/90 p-1.5 backdrop-blur-md transition-[box-shadow] duration-200 lg:flex ${
              scrolled ? 'shadow-[0_8px_30px_-12px_rgba(18,19,26,0.25)]' : ''
            }`}
            aria-label="Main"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors duration-150 ${
                    isActive ? 'text-white' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="rv-nav-marker"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {isActive && <span className="h-1.5 w-1.5 rounded-full" style={{ background: item.color === '#0000FF' ? '#7f7fff' : item.color }} />}
                    {item.label}
                  </span>
                </button>
              )
            })}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              onClick={() => go(page, onNavigate, 'product')}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-2xl bg-rv-red px-4 py-2.5 text-[0.9rem] font-semibold text-white transition-transform duration-150 ease-out active:scale-[0.97] sm:flex"
            >
              Rova.Nex <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-white/90 backdrop-blur-md lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-paper px-5 pb-8 pt-4 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo size={72} />
              <button onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-white" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-10 flex flex-1 flex-col gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => navigate(item)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className="flex items-center justify-between border-b border-line py-3.5 text-left"
                >
                  <span className={`font-display text-3xl font-semibold ${active === item.id ? 'text-ink' : 'text-ink-soft'}`}>{item.label}</span>
                  <span className="h-3 w-3 rounded-full" style={{ background: active === item.id ? item.color : 'transparent', border: `2px solid ${item.color}` }} />
                </motion.button>
              ))}
            </div>
            <button
              onClick={() => {
                setOpen(false)
                go(page, onNavigate, 'product')
              }}
              className="mt-6 rounded-2xl bg-rv-red py-4 text-base font-semibold text-white"
            >
              Rova.Nex
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
