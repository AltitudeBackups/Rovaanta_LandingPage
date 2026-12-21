import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileText,
  Loader2,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
} from 'lucide-react'

import { SiteNav } from '../shared/rovaanta/SiteNav'
import { SiteFooter } from '../shared/rovaanta/SiteFooter'
import { CookieBanner, Reveal, ScrollLines, ScrollProgress } from '../shared/rovaanta/SiteExtras'
import { COMPANY, IMAGES, scrollToSection, type Navigate } from '../shared/rovaanta/site'

type Props = Partial<typeof args> & {
  section?: string
  onNavigate?: Navigate
}

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      action: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    },
  ) => string
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const TURNSTILE_SITE_KEY = '0x4AAAAAAGR2O5YCJp-TCbgW'
let turnstileScriptPromise: Promise<void> | null = null

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve()
  if (!turnstileScriptPromise) {
    turnstileScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.onload = () => (window.turnstile ? resolve() : reject(new Error('Turnstile API unavailable')))
      script.onerror = () => reject(new Error('Turnstile script failed to load'))
      document.head.append(script)
    }).catch((error: unknown) => {
      turnstileScriptPromise = null
      throw error
    })
  }
  return turnstileScriptPromise
}

const EASE = [0.23, 1, 0.32, 1] as const

export default function Landing(props: Props) {
  const { billing, dashboardTab, section, onNavigate } = { ...args, ...props }
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (!section) return
    const t = setTimeout(() => scrollToSection(section), 80)
    return () => clearTimeout(t)
  }, [section])

  useEffect(() => {
    const onScroll = () => {
      const probe = window.innerHeight * 0.4
      let current = 'home'
      for (const id of Object.keys(SECTION_NAV)) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probe) current = SECTION_NAV[id]
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toContact = () => scrollToSection('contact')

  return (
    <div id="top" className="relative overflow-x-clip bg-paper font-sans text-ink">
      <ScrollProgress />
      <ScrollLines />
      <SiteNav page="home" active={active} onNavigate={onNavigate} />

      <main className="relative z-10">
        <Hero onGetStarted={() => onNavigate?.('product')} onExplore={() => scrollToSection('product')} />
        <Problems />
        <ProductOverview />
        <Capabilities />
        <HowItWorks />
        <Architecture />
        <Solutions />
        <DashboardPreview initialTab={dashboardTab} onDemo={toContact} />
        <Trust />
        <Pricing initialBilling={billing} onPick={toContact} />
        <Testimonials />
        <FAQ />
        <Contact />
        <FinalCTA onDemo={toContact} />
      </main>

      <SiteFooter page="home" onNavigate={onNavigate} />
      <CookieBanner page="home" onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  billing: 'annual',
  dashboardTab: 'registry',
}

export const argTypes = {
  billing: { control: 'radio', options: ['monthly', 'annual'] },
  dashboardTab: { control: 'select', options: ['registry', 'processing', 'verification', 'analytics'] },
}

const SECTION_NAV: Record<string, string> = {
  home: 'home',
  problems: 'home',
  product: 'product',
  capabilities: 'product',
  'how-it-works': 'how-it-works',
  architecture: 'how-it-works',
  solutions: 'solutions',
  dashboard: 'solutions',
  trust: 'solutions',
  pricing: 'pricing',
  testimonials: 'pricing',
  faq: 'pricing',
  contact: 'contact',
  cta: 'contact',
}

/* ───────────────────────────── HERO ───────────────────────────── */

function Hero({ onGetStarted, onExplore }: { onGetStarted: () => void; onExplore: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 180, damping: 24 })
  const rotateY = useSpring(0, { stiffness: 180, damping: 24 })

  const handleImagePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const pointerX = (event.clientX - bounds.left) / bounds.width - 0.5
    const pointerY = (event.clientY - bounds.top) / bounds.height - 0.5
    rotateX.set(-pointerY * 24)
    rotateY.set(pointerX * 24)
  }

  const resetImageTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const lines: React.ReactNode[] = [
    <>Your documents,</>,
    <>
      <span className="relative inline-block">
        <span className="absolute inset-x-[-0.08em] bottom-[0.08em] top-[0.18em] -z-10 bg-rv-yellow" />
        Organized
      </span>
      , Structured 
    </>,
    <>
      and{' '}
      <span className="relative inline-block text-rv-green">
        verified
        <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 14" fill="none" aria-hidden="true">
          <motion.path d="M2 10 C 50 2, 120 2, 198 8" stroke="#41ab5d" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.6, ease: EASE }} />
        </svg>
      </span>
      .
    </>,
  ]

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pb-5 pt-20 sm:pt-24 lg:pb-8">
      <WebGLField className="absolute inset-0 h-full w-full" />

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <h1 className="font-display text-[2.8rem] font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl xl:text-[5rem]">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.7, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
          >
            Rovaanta brings business documents and information management together in one workspace. Register invoices, contracts, claims, and forms, organize document records, maintain structured information, and track processing and verification activities from start to finish.
          </motion.p>
          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5, ease: EASE }}
          >
            <button onClick={onGetStarted} className="group flex items-center gap-2 rounded-2xl bg-ink px-6 py-4 text-base font-semibold text-white transition-transform duration-150 ease-out active:scale-[0.97]">
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button onClick={onExplore} className="flex items-center gap-3 rounded-2xl border border-line bg-white/80 py-2.5 pl-2.5 pr-5 text-base font-semibold backdrop-blur transition-colors duration-150 hover:border-ink">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rv-red text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
              Explore the Platform
            </button>
          </motion.div>
          <p className="mt-4 text-sm text-ink-mute">14 day free trial. No credit card required.</p>
        </motion.div>

        <motion.div
          className="flex h-[390px] items-center justify-center sm:h-[460px] lg:h-[520px] lg:-translate-y-10 lg:scale-[1.12]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7, ease: EASE }}
        >
          <motion.div
            className="h-full w-full"
            style={{ rotateX, rotateY, transformPerspective: 800 }}
            onPointerMove={handleImagePointerMove}
            onPointerLeave={resetImageTilt}
          >
            <img
              src="/Hero.png"
              alt="Rovaanta document processing and verification workflow"
              className="h-full w-full object-contain"
            />
          </motion.div>
        </motion.div>
      </div>

      <DocTicker />
    </section>
  )
}

function DocTicker() {
  const items = [
    ['Invoices', '#FF0038'],
    ['Contracts', '#0000FF'],
    ['Claim forms', '#FF5C00'],
    ['Bank statements', '#41ab5d'],
    ['Purchase orders', '#FF0038'],
    ['Policy documents', '#0000FF'],
    ['HR forms', '#FF5C00'],
    ['Audit reports', '#41ab5d'],
  ]
  const row = [...items, ...items]
  return (
    <div className="relative mt-14 overflow-hidden border-y border-line bg-white/70 py-4 backdrop-blur-sm">
      <motion.div className="flex w-max gap-10" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
        {row.map(([label, color], i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap font-display text-xl font-semibold text-ink-soft">
            <span className="h-3 w-3 rotate-45 rounded-[3px]" style={{ background: color }} />
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/** WebGL shader: five thin brand-coloured lines that flow slowly across the hero. */
function WebGLField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true })
    if (!gl) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const vs = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`
    const fs = `
      precision mediump float;
      uniform vec2 r; uniform float t;
      float ln(vec2 uv, float y0, float f, float ph, float amp){
        float y = y0 + amp * sin(uv.x * f + ph) + amp * 0.45 * sin(uv.x * f * 2.3 - ph * 1.4);
        float d = abs(uv.y - y);
        return smoothstep(0.0032, 0.0, d) + 0.18 * smoothstep(0.03, 0.0, d);
      }
      void main(){
        vec2 uv = gl_FragCoord.xy / r;
        float k = t * 0.18;
        float a1 = ln(uv, 0.20, 4.0, k, 0.06);
        float a2 = ln(uv, 0.26, 3.2, k * 1.3 + 1.0, 0.07);
        float a3 = ln(uv, 0.32, 5.0, -k + 2.0, 0.05);
        float a4 = ln(uv, 0.14, 2.6, k * 0.8 + 3.0, 0.08);
        float a5 = ln(uv, 0.38, 3.8, -k * 1.1 + 4.0, 0.04);
        vec3 col = vec3(1.0, 0.0, 0.22) * a1 + vec3(1.0, 0.36, 0.0) * a2 + vec3(0.25, 0.67, 0.36) * a3 + vec3(0.0, 0.0, 1.0) * a4 + vec3(0.85, 0.8, 0.0) * a5;
        float a = clamp(a1 + a2 + a3 + a4 + a5, 0.0, 1.0) * 0.55;
        gl_FragColor = vec4(col * 0.55, a);
      }`

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uR = gl.getUniformLocation(prog, 'r')
    const uT = gl.getUniformLocation(prog, 't')
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let raf = 0
    const start = performance.now()
    const frame = () => {
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uR, canvas.width, canvas.height)
      gl.uniform1f(uT, reduce ? 0 : (performance.now() - start) / 1000)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    frame()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}

/* ─────────────────────────── PROBLEMS ─────────────────────────── */

function Problems() {
  const notes = [
    { tag: 'manual_entry', title: 'Manual handling', body: 'Staff retype the same details from paper into systems.', bg: '#ffe9ee', rot: -4, pos: 'lg:left-[0%] lg:top-[3%]' },
    { tag: 'unstructured', title: 'Information is locked in files', body: 'Key facts sit inside PDFs, scans and email attachments.', bg: '#fffed9', rot: 3, pos: 'lg:left-[52%] lg:top-[0%]' },
    { tag: 'categories', title: 'Inconsistent categories', body: 'One team says invoice, another says bill. Files go missing.', bg: '#ececff', rot: -2, pos: 'lg:left-[18%] lg:top-[33%]' },
    { tag: 'stages', title: 'Stages nobody can see', body: 'Is it new, in review or done? Nobody is sure.', bg: '#fff0e6', rot: 5, pos: 'lg:left-[54%] lg:top-[38%]' },
    { tag: 'verification', title: 'Slow verification', body: 'Checks wait in inboxes for days before anyone approves.', bg: '#e9f6ed', rot: -5, pos: 'lg:left-[2%] lg:top-[68%]' },
    { tag: 'visibility', title: 'No clear view', body: 'Managers cannot see volumes, delays or bottlenecks.', bg: '#ffffff', rot: 2, pos: 'lg:left-[50%] lg:top-[74%]' },
  ]
  const boardRef = useRef<HTMLDivElement>(null)

  return (
    <section id="problems" className="fixed-photo relative py-24 lg:py-32" style={{ backgroundImage: `url(${IMAGES.desk})` }}>
      <div className="absolute inset-0 bg-white/55" />
      <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <Reveal className="self-start rounded-[2rem] bg-white p-7 shadow-[0_30px_80px_-40px_rgba(18,19,26,0.4)] sm:p-10 lg:sticky lg:top-28">
          <p className="font-mono text-sm text-rv-red">The problem</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">
            Paper piles up. Details get lost.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Banks, insurers and legal teams handle thousands of documents every week. Most of it is still sorted by hand, checked by email and tracked in spreadsheets.
          </p>
          <div className="mt-7 overflow-hidden rounded-2xl">
            <img src="/problem.jpg" alt="A desk covered in unsorted invoices, folders and sticky notes" className="h-48 w-full object-cover sm:h-56" />
          </div>
          <p className="mt-4 text-sm text-ink-mute">Tip: the notes on the right can be dragged around.</p>
        </Reveal>

        <div ref={boardRef} className="relative flex flex-col gap-5 lg:block lg:min-h-[720px]">
          {notes.map((n, i) => (
            <motion.div
              key={n.tag}
              drag
              dragConstraints={boardRef}
              dragElastic={0.2}
              dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
              whileDrag={{ scale: 1.04, rotate: 0, zIndex: 20 }}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: n.rot }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05, duration: 0.6, ease: EASE }}
              className={`w-full cursor-grab touch-none rounded-2xl border border-black/5 p-5 shadow-[0_18px_40px_-20px_rgba(18,19,26,0.35)] active:cursor-grabbing lg:absolute lg:w-[46%] ${n.pos}`}
              style={{ background: n.bg }}
            >
              <p className="font-mono text-xs text-ink-mute">#{n.tag}</p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug">{n.title}</p>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{n.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────────── PRODUCT OVERVIEW ──────────────────────── */

function ProductOverview() {
  const qa = [
    {
      q: 'What is it?',
      a: 'Rovaanta is a centralized document management platform that helps your team register, organize, and manage business documents. Each file comes with its own category, assigned owner, current status, and essential information, making it easier to find what you need and keep track of its progress.',
      offset: 'lg:ml-0',
    },
    {
      q: 'Why Rovaanta?',
      a: 'Rovaanta gives your team a clearer way to manage every document, follow its progress, and keep reviews and approvals organized. So instead of spending time figuring out where things stand, your team can focus on getting the work done.',
      offset: 'lg:ml-20',
    },
    {
      q: 'What does it do?',
      a: 'From the moment a document is registered to the point it is reviewed and approved, Rovaanta helps your team stay on top of every step.',
      offset: 'lg:ml-10',
    },
  ]
  const roles = ['Document Processing Specialists', 'Data Entry Operators', 'Document Controllers', 'Verification Officers', 'Operations Managers', 'System Administrators']

  return (
    <section id="product" className="relative -mt-10 overflow-hidden rounded-t-[2.5rem] bg-rv-blue py-24 text-white lg:py-32">
      <ParticleField />
      <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="font-mono text-sm text-rv-yellow">Product overview</p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              Meet
              <br />
              Rovaanta.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
              Managing business documents shouldn't mean searching through folders, chasing updates, or wondering which files still need attention. Rovaanta brings your documents, important details, and daily processing activities together in one organized workspace.
            </p>
          </Reveal>
        </div>

        <div className="space-y-4">
          {qa.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.06} className={item.offset}>
              <div className="rounded-3xl border border-white/20 bg-white/[0.07] p-7 backdrop-blur-sm sm:p-9">
                <p className="font-display text-2xl font-semibold text-rv-yellow sm:text-3xl">{item.q}</p>
                <p className="mt-3 text-lg leading-relaxed text-white/90">{item.a}</p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.2} className="pt-6">
            <p className="font-mono text-sm text-white/75">Built for</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {roles.map((r) => (
                <span key={r} className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium">
                  {r}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** Canvas particle system: drifting points that link up near each other and move away from the cursor. */
function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    const mouse = { x: -999, y: -999 }
    const pts = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.6 + 0.8 }))
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      pts.forEach((p) => {
        if (p.x <= 1) {
          p.x *= w
          p.y *= h
        }
      })
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    window.addEventListener('pointermove', onMove)
    let raf = 0
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d = Math.hypot(dx, dy)
        if (d < 120 && d > 0) {
          p.vx += (dx / d) * 0.08
          p.vy += (dy / d) * 0.08
        }
        p.vx *= 0.985
        p.vy *= 0.985
        p.vx += (Math.random() - 0.5) * 0.02
        p.vy += (Math.random() - 0.5) * 0.02
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        p.x = Math.max(0, Math.min(w, p.x))
        p.y = Math.max(0, Math.min(h, p.y))
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 130) {
            ctx.strokeStyle = `rgba(255,255,255,${0.18 * (1 - d / 130)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = 'rgba(255,255,255,0.75)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(tick)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}

/* ─────────────────────────── CAPABILITIES ─────────────────────────── */

const CAPABILITIES = [
  { key: 'registry', name: 'Document registry', color: '#FF0038', desc: 'Upload and register every document with a title, owner, description and category.', points: ['Unique ID for each file', 'Owner and department on record', 'File type, size and upload date kept'] },
  { key: 'categories', name: 'Category management', color: '#FF5C00', desc: 'Create the categories your team uses, like invoices, contracts, forms and reports.', points: ['Custom categories and sub-types', 'Required fields per category', 'Consistent naming across teams'] },
  { key: 'processing', name: 'Processing records', color: '#41ab5d', desc: 'Open a processing record for each document and move it through clear stages.', points: ['Pending, active, completed, rejected', 'Assigned processing officer', 'Notes on every stage change'] },
  { key: 'extracted', name: 'Extracted information', color: '#0000FF', desc: 'Keep the key details from each document as structured fields you can search and export.', points: ['Names, dates, amounts, IDs', 'Field level edit history', 'Export to CSV or via API'] },
  { key: 'verification', name: 'Verification', color: '#FF0038', desc: 'Assign records to reviewers who correct or approve each field before it is final.', points: ['Approve, correct or reject', 'Reviewer and time stamped', 'Full correction trail'] },
  { key: 'workflow', name: 'Workflow tracking', color: '#FF5C00', desc: 'See every document in motion: what is waiting, what is active and what is stuck.', points: ['Live board by status', 'Overdue alerts', 'Hand-offs between roles'] },
  { key: 'analytics', name: 'Analytics dashboard', color: '#41ab5d', desc: 'Track volumes, category mix, processing status and verification results at a glance.', points: ['Daily and monthly volumes', 'Category distribution', 'Verification pass rates'] },
  { key: 'search', name: 'Search & history', color: '#0000FF', desc: 'Find any document in seconds and see everything that happened to it.', points: ['Filter by any field', 'Saved searches', 'Complete activity log'] },
]

function Capabilities() {
  const [sel, setSel] = useState(0)
  const cap = CAPABILITIES[sel]
  return (
    <section id="capabilities" className="fixed-photo relative py-24 lg:py-32" style={{ backgroundImage: `url(${IMAGES.desk})` }}>
      <div className="absolute inset-0 bg-ink/25" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[2.25rem] bg-white/95 p-6 backdrop-blur-md sm:p-10 lg:p-14">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">
                Eight tools. One clear record for every file.
              </h2>
              <p className="max-w-sm text-ink-soft">Pick a capability to see what it does.</p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
              <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0" role="tablist">
                {CAPABILITIES.map((c, i) => {
                  const on = i === sel
                  return (
                    <li key={c.key} className="shrink-0 lg:border-b lg:border-line">
                      <button
                        role="tab"
                        aria-selected={on}
                        onClick={() => setSel(i)}
                        className={`relative flex w-full items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-left transition-colors duration-150 lg:rounded-none lg:px-1 lg:py-4 ${
                          on ? 'bg-ink text-white lg:bg-transparent lg:text-ink' : 'bg-mist text-ink-soft hover:text-ink lg:bg-transparent'
                        }`}
                      >
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c.color }} />
                        <span className={`font-display text-base font-semibold lg:text-2xl ${on ? '' : 'lg:font-medium'}`}>{c.name}</span>
                        {on && (
                          <motion.span layoutId="cap-arrow" className="ml-auto hidden lg:block" transition={{ type: 'spring', stiffness: 500, damping: 40 }}>
                            <ArrowRight className="h-5 w-5" />
                          </motion.span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>

              <AnimatePresence mode="wait">
                <motion.div
                  key={cap.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="rounded-3xl p-6 sm:p-8"
                  style={{ background: tintOf(cap.color) }}
                >
                  <h3 className="font-display text-3xl font-bold">{cap.name}</h3>
                  <p className="mt-3 max-w-lg text-lg leading-relaxed text-ink-soft">{cap.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {cap.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-ink">
                        <Check className="h-4 w-4 shrink-0" style={{ color: cap.color }} /> {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 rounded-2xl border border-black/5 bg-white p-4">
                    <MiniMock kind={cap.key} color={cap.color} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function tintOf(color: string) {
  return ({ '#FF0038': '#ffe9ee', '#FF5C00': '#fff0e6', '#41ab5d': '#e9f6ed', '#0000FF': '#ececff' } as Record<string, string>)[color] ?? '#f1f2ec'
}

function MiniMock({ kind, color }: { kind: string; color: string }) {
  if (kind === 'categories')
    return (
      <div className="flex flex-wrap gap-2">
        {[['Invoices', 1284], ['Contracts', 412], ['Claim forms', 903], ['Reports', 221], ['KYC files', 356]].map(([n, c]) => (
          <span key={n} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
            {n} <span className="font-mono text-xs text-ink-mute">{c}</span>
          </span>
        ))}
      </div>
    )
  if (kind === 'processing' || kind === 'workflow')
    return (
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[['Pending', 48, '#FF5C00'], ['Active', 31, '#0000FF'], ['Completed', 212, '#41ab5d'], ['Rejected', 6, '#FF0038']].map(([n, c, col]) => (
          <div key={n as string} className="rounded-xl bg-mist p-3">
            <p className="flex items-center gap-1.5 text-xs text-ink-soft"><span className="h-2 w-2 rounded-full" style={{ background: col as string }} />{n}</p>
            <p className="mt-1 font-display text-2xl font-bold">{c}</p>
          </div>
        ))}
      </div>
    )
  if (kind === 'extracted')
    return (
      <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        {[['policy_no', 'PL-55-90812'], ['claimant', 'Hannah Brooks'], ['incident_date', '02 Mar 2026'], ['amount', '$4,250.00']].map(([k, v]) => (
          <div key={k} className="flex justify-between border-b border-line py-1.5">
            <dt className="font-mono text-xs text-ink-mute">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    )
  if (kind === 'verification')
    return (
      <div className="space-y-2 text-sm">
        {[['Vendor name', 'Approved', '#41ab5d'], ['Total amount', 'Corrected', '#FF5C00'], ['Due date', 'Awaiting review', '#0000FF']].map(([f, s, c]) => (
          <div key={f} className="flex items-center justify-between rounded-lg bg-mist px-3 py-2">
            <span>{f}</span>
            <span className="rounded-md px-2 py-0.5 text-xs font-semibold text-white" style={{ background: c }}>{s}</span>
          </div>
        ))}
      </div>
    )
  if (kind === 'analytics')
    return (
      <div className="flex h-24 items-end gap-2">
        {[40, 62, 48, 80, 66, 92, 74, 88, 58, 96].map((v, i) => (
          <motion.span key={i} className="flex-1 rounded-t-md" style={{ background: i === 9 ? color : '#e3e4dd' }} initial={{ height: 0 }} animate={{ height: `${v}%` }} transition={{ delay: i * 0.03, duration: 0.4, ease: EASE }} />
        ))}
      </div>
    )
  if (kind === 'search')
    return (
      <div className="space-y-2 text-sm">
        <div className="rounded-lg border border-line px-3 py-2 font-mono text-xs text-ink-soft">category:invoice vendor:"Northwind" status:verified</div>
        {['09:14  Uploaded by M. Ortiz', '09:20  Category set to Invoice', '10:02  Approved by K. Haddad'].map((l) => (
          <p key={l} className="font-mono text-xs text-ink-soft">{l}</p>
        ))}
      </div>
    )
  return (
    <div className="space-y-1.5 text-sm">
      {[['DOC-10482', 'Supplier invoice, March', 'Finance'], ['DOC-10483', 'Lease renewal, Unit 4', 'Legal'], ['DOC-10484', 'Claim form 4B', 'Claims']].map(([id, t, o]) => (
        <div key={id} className="flex items-center gap-3 rounded-lg bg-mist px-3 py-2">
          <span className="font-mono text-xs" style={{ color }}>{id}</span>
          <span className="min-w-0 flex-1 truncate">{t}</span>
          <span className="text-xs text-ink-mute">{o}</span>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────── HOW IT WORKS ─────────────────────────── */

const STEPS = [
  { n: '1', title: 'Upload & register', body: 'Drop in a file. Add a title, owner and short description. It gets its own ID.', color: '#FF0038', status: 'Registered' },
  { n: '2', title: 'Categorize', body: 'Choose a category like Invoice, Contract, Form or Report. Each category asks for the right fields.', color: '#FF5C00', status: 'Invoice' },
  { n: '3', title: 'Process', body: 'Open a processing record and move it from Pending to Active to Completed.', color: '#41ab5d', status: 'Active' },
  { n: '4', title: 'Record the details', body: 'Save the key facts as fields: names, dates, amounts and reference numbers.', color: '#0000FF', status: '4 fields' },
  { n: '5', title: 'Verify & approve', body: 'A reviewer corrects or approves each field. Every action is logged with a name and time.', color: '#12131a', status: 'Approved' },
]

function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const measure = () => {
      const t = trackRef.current
      if (!t) return
      setDistance(Math.max(0, t.scrollWidth - t.clientWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section id="how-it-works" ref={sectionRef} className="relative bg-orange-tint lg:h-[340vh]">
      <div className="flex flex-col justify-center overflow-hidden py-24 lg:sticky lg:top-0 lg:h-screen lg:py-0">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">How it works</h2>
            <p className="max-w-md text-lg text-ink-soft">From upload to approval in five steps. Keep scrolling to move along.</p>
          </div>
          <div className="mt-6 hidden h-1 overflow-hidden rounded-full bg-white lg:block">
            <motion.div className="h-full rounded-full bg-rv-orange" style={{ width: bar }} />
          </div>
        </div>

        <div ref={trackRef} className="mt-10 overflow-visible lg:overflow-hidden">
          <motion.div style={{ x }} className="flex flex-col gap-5 px-5 sm:px-8 lg:w-max lg:flex-row lg:gap-6 lg:pl-[max(2rem,calc((100vw_-_1320px)/2_+_2rem))] lg:pr-[30vw]">
            {STEPS.map((s, i) => (
              <div key={s.n} className="relative flex flex-col rounded-[2rem] bg-white p-7 sm:p-9 lg:h-[440px] lg:w-[420px]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-7xl font-extrabold leading-none" style={{ color: s.color }}>{s.n}</span>
                  {i < STEPS.length - 1 && <ArrowRight className="hidden h-6 w-6 text-ink-mute lg:block" />}
                </div>
                <h3 className="mt-6 font-display text-3xl font-bold">{s.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-soft">{s.body}</p>
                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-mist p-3 lg:mt-auto">
                  <span className="flex h-10 w-8 items-center justify-center rounded-md border border-line bg-white">
                    <FileText className="h-4 w-4 text-ink-mute" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">DOC-10482 · Supplier invoice</p>
                    <p className="font-mono text-xs text-ink-mute">step {s.n} of 5</p>
                  </div>
                  <span className="rounded-lg px-2.5 py-1 text-xs font-semibold text-white" style={{ background: s.color }}>{s.status}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────── ARCHITECTURE & DATA LINEAGE ─────────────────── */

const ARCH_TABS = [
  { key: 'flow', label: 'Data flow' },
  { key: 'lineage', label: 'Data lineage' },
  { key: 'deploy', label: 'Deployment & integrations' },
  { key: 'stack', label: 'Tech stack' },
]

function Architecture() {
  const [tab, setTab] = useState('flow')
  return (
    <section id="architecture" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <p className="font-mono text-sm text-rv-blue">Architecture and data lineage</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
              See how a document moves through Rovaanta.
            </h2>
          </Reveal>
          <div className="flex flex-wrap gap-1.5 rounded-2xl bg-mist p-1.5" role="tablist">
            {ARCH_TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`relative whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${tab === t.key ? 'text-white' : 'text-ink-soft hover:text-ink'}`}
              >
                {tab === t.key && <motion.span layoutId="arch-tab" className="absolute inset-0 rounded-xl bg-rv-blue" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease: EASE }}>
              {tab === 'flow' && <FlowDiagram />}
              {tab === 'lineage' && <Lineage />}
              {tab === 'deploy' && <Deployment />}
              {tab === 'stack' && <TechStack />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function FlowDiagram() {
  const node = (x: number, y: number, w: number, label: string, sub: string, color: string, dark = false) => (
    <g key={label}>
      <rect x={x} y={y} width={w} height={64} rx={16} fill={dark ? color : '#ffffff'} stroke={dark ? color : '#e3e4dd'} strokeWidth={1.5} />
      <rect x={x + 14} y={y + 16} width={8} height={8} rx={2} fill={dark ? '#ffffff' : color} />
      <text x={x + 30} y={y + 26} fontFamily="Figtree, sans-serif" fontSize={15} fontWeight={700} fill={dark ? '#ffffff' : '#12131a'}>{label}</text>
      <text x={x + 14} y={y + 48} fontFamily="JetBrains Mono, monospace" fontSize={11} fill={dark ? 'rgba(255,255,255,0.8)' : '#6c6e78'}>{sub}</text>
    </g>
  )
  const paths = [
    'M170 52 C 210 52, 210 178, 250 178',
    'M170 132 C 210 132, 210 178, 250 178',
    'M170 212 C 210 212, 210 178, 250 178',
    'M170 292 C 210 292, 210 178, 250 178',
    'M430 178 L 480 178',
    'M660 178 C 700 178, 700 92, 740 92',
    'M660 178 C 700 178, 700 268, 740 268',
    'M920 92 C 950 92, 950 178, 970 178',
    'M920 268 C 950 268, 950 178, 970 178',
  ]
  const colors = ['#FF0038', '#FF5C00', '#41ab5d', '#0000FF', '#12131a', '#41ab5d', '#0000FF', '#FF5C00', '#FF0038']
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
      <div className="hidden overflow-hidden rounded-[2rem] border border-line bg-paper p-6 md:block">
        <svg viewBox="0 0 1140 350" className="w-full" role="img" aria-label="Rovaanta data flow diagram">
          {paths.map((d, i) => (
            <g key={i}>
              <motion.path d={d} fill="none" stroke={colors[i]} strokeOpacity={0.5} strokeWidth={2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: EASE }} />
              <circle r={4} fill={colors[i]}>
                <animateMotion dur={`${2.2 + (i % 3) * 0.4}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          ))}
          {node(10, 20, 160, 'Upload', 'web / drag & drop', '#FF0038')}
          {node(10, 100, 160, 'Email inbox', 'docs@ forward', '#FF5C00')}
          {node(10, 180, 160, 'Scanner', 'batch import', '#41ab5d')}
          {node(10, 260, 160, 'REST API', 'POST /documents', '#0000FF')}
          {node(250, 146, 180, 'Intake', 'validate + metadata', '#FF5C00')}
          {node(480, 146, 180, 'Registry', 'SQL · documents', '#12131a', true)}
          {node(740, 60, 180, 'Processing', 'records + stages', '#41ab5d')}
          {node(740, 236, 180, 'Extracted fields', 'structured data', '#0000FF')}
          {node(970, 146, 160, 'Verification', 'approve / correct', '#FF0038', true)}
        </svg>
      </div>
      <ol className="space-y-3 md:hidden">
        {['Upload, email, scanner or API brings files in', 'Intake checks the file and saves its metadata', 'The registry stores it in the SQL database', 'Processing records and extracted fields are attached', 'Reviewers verify, then results reach analytics'].map((t, i) => (
          <li key={t} className="flex gap-3 rounded-2xl bg-paper p-4">
            <span className="font-display text-xl font-bold text-rv-blue">{i + 1}</span>
            <span className="text-ink-soft">{t}</span>
          </li>
        ))}
      </ol>
      <div className="flex flex-col justify-center gap-6">
        {[
          ['One source of truth', 'Every document lives once in the registry. Everything else links to it.'],
          ['Status at every step', 'Each hop writes a record, so you always know where a file is.'],
          ['Ready for analytics', 'Approved fields flow straight to dashboards and exports.'],
        ].map(([t, b]) => (
          <div key={t} className="border-l-2 border-rv-blue pl-4">
            <p className="font-display text-xl font-semibold">{t}</p>
            <p className="mt-1 text-ink-soft">{b}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Lineage() {
  const events = [
    ['09:14', 'Maria Ortiz', 'Processing Officer', 'Uploaded INV-2291.pdf and registered it as DOC-10482', '#FF0038'],
    ['09:20', 'System', 'Rule', 'Category set to Invoice. Required fields added.', '#FF5C00'],
    ['09:41', 'Maria Ortiz', 'Processing Officer', 'Processing record opened. Stage: Active', '#41ab5d'],
    ['09:58', 'Maria Ortiz', 'Processing Officer', 'Saved 4 fields: vendor, invoice_no, total, due_date', '#0000FF'],
    ['10:02', 'Karim Haddad', 'Reviewer', 'Corrected total from $12,840.00 to $12,480.00', '#FF5C00'],
    ['10:05', 'Karim Haddad', 'Reviewer', 'Approved all fields. Stage: Completed', '#41ab5d'],
  ]
  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h3 className="font-display text-3xl font-bold">The full story of one invoice.</h3>
        <p className="mt-3 text-lg leading-relaxed text-ink-soft">
          Rovaanta keeps a lineage trail for every document. You can see who touched it, what changed and when. Auditors love it.
        </p>
        <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-mist px-4 py-3">
          <FileText className="h-5 w-5 text-rv-red" />
          <span className="font-mono text-sm">DOC-10482 · INV-2291.pdf</span>
        </div>
      </div>
      <ol className="relative">
        <motion.span className="absolute bottom-2 left-[5px] top-2 w-0.5 origin-top bg-line" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.8, ease: EASE }} />
        {events.map(([time, who, role, what, color], i) => (
          <motion.li key={i} className="relative flex gap-5 pb-6 pl-8 last:pb-0" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05, duration: 0.35, ease: EASE }}>
            <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full ring-4 ring-white" style={{ background: color }} />
            <span className="w-12 shrink-0 font-mono text-sm text-ink-mute">{time}</span>
            <div className="min-w-0">
              <p className="font-medium text-ink">{what}</p>
              <p className="mt-0.5 text-sm text-ink-mute">{who} · {role}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function Deployment() {
  const models = [
    { name: 'Cloud', who: 'Teams that want to start today', body: 'Fully managed by Rovaanta. Updates and backups included.', color: '#41ab5d' },
    { name: 'Private cloud', who: 'Regulated departments', body: 'A dedicated instance in your chosen region, isolated from other customers.', color: '#0000FF' },
    { name: 'On-premise', who: 'Enterprises with strict data rules', body: 'Install Rovaanta in your own data centre, with our team guiding setup.', color: '#FF0038' },
  ]
  const integrations = ['REST API', 'Webhooks', 'Email inbox import', 'SFTP batch import', 'CSV / Excel export', 'ERP export', 'Single sign-on (SAML)', 'Cloud storage connectors']
  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="divide-y divide-line rounded-[2rem] border border-line">
        {models.map((m) => (
          <div key={m.name} className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
            <span className="h-12 w-1.5 shrink-0 rounded-full max-sm:hidden" style={{ background: m.color }} />
            <div className="sm:w-48 sm:shrink-0">
              <p className="font-display text-2xl font-bold">{m.name}</p>
              <p className="text-sm text-ink-mute">{m.who}</p>
            </div>
            <p className="text-ink-soft">{m.body}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="font-display text-2xl font-bold">Connects to what you already use</h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {integrations.map((i) => (
            <span key={i} className="rounded-xl border border-line bg-paper px-3.5 py-2 text-sm font-medium">{i}</span>
          ))}
        </div>
        <p className="mt-6 font-mono text-sm text-ink-mute">GET /api/v1/documents?status=pending</p>
      </div>
    </div>
  )
}

function TechStack() {
  const core = [
    ['Application', 'PHP / Laravel web application'],
    ['Database', 'SQL with full relationships'],
    ['Access', 'Role based login: Administrator, Processing Officer, Document Controller, Reviewer'],
    ['Files', 'Metadata and file management'],
    ['APIs', 'Document workflow REST APIs'],
    ['Interface', 'Responsive on desktop, tablet and phone'],
  ]
  const ai = ['Retrieval and extraction framework', 'Model customization', 'Containerized model deployment', 'Inference serving', 'Accelerated data processing', 'GPU computing']
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <dl className="divide-y divide-line">
        {core.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-4 sm:grid-cols-[160px_1fr]">
            <dt className="font-mono text-sm text-ink-mute">{k}</dt>
            <dd className="text-lg text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="rounded-[2rem] bg-ink p-7 text-white sm:p-9">
        <p className="font-mono text-sm text-rv-yellow">On the roadmap</p>
        <h3 className="mt-2 font-display text-3xl font-bold">Proposed AI acceleration layer</h3>
        <p className="mt-3 text-white/80">We plan to add automatic reading and classification on a GPU accelerated stack.</p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {ai.map((a, i) => (
            <li key={a} className="flex items-center gap-2.5 rounded-xl bg-white/[0.08] px-3 py-2.5 text-sm">
              <span className="h-2 w-2 rounded-full" style={{ background: ['#FF0038', '#FF5C00', '#FFFF00', '#41ab5d', '#7f7fff', '#FF0038'][i] }} />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ───────────────────── SOLUTIONS & USE CASES ───────────────────── */

const SOLUTIONS = [
  { key: 'finance', name: 'Financial institutions', bg: '#FF0038', fg: '#ffffff', headline: 'Loan files and KYC, checked and on record.', docs: ['Loan applications', 'KYC documents', 'Bank statements', 'Payment orders'], users: 'Operations teams, compliance officers', change: 'Every customer file has an owner, a status and a verified set of details.' },
  { key: 'insurance', name: 'Insurance', bg: '#FF5C00', fg: '#ffffff', headline: 'Claims that move without the chasing.', docs: ['Claim forms', 'Policy documents', 'Medical reports', 'Repair estimates'], users: 'Claims handlers, verification officers', change: 'Adjusters see which claims are stuck and who must act next.' },
  { key: 'legal', name: 'Legal', bg: '#0000FF', fg: '#ffffff', headline: 'Contracts sorted, key terms at hand.', docs: ['Contracts', 'NDAs', 'Court filings', 'Engagement letters'], users: 'Paralegals, document controllers', change: 'Parties, dates and renewal terms are fields you can search.' },
  { key: 'bpo', name: 'BPO companies', bg: '#41ab5d', fg: '#ffffff', headline: 'High volume work with clear quality checks.', docs: ['Client batches', 'Forms', 'Invoices', 'Surveys'], users: 'Data entry operators, team leads', change: 'Leads track output per operator and every correction made.' },
  { key: 'admin', name: 'Enterprise admin', bg: '#FFFF00', fg: '#12131a', headline: 'One home for the paperwork every office has.', docs: ['Purchase orders', 'HR forms', 'Supplier invoices', 'Internal reports'], users: 'Admin departments, operations managers', change: 'Departments stop emailing files and start tracking them.' },
]

function Solutions() {
  const [open, setOpen] = useState(0)
  return (
    <section id="solutions" className="relative bg-green-tint py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">Built for teams buried in documents.</h2>
          <p className="max-w-md text-lg text-ink-soft lg:justify-self-end">Solutions and use cases by industry. Open a panel to see the documents it handles.</p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-3 lg:h-[500px] lg:flex-row">
          {SOLUTIONS.map((s, i) => {
            const on = i === open
            return (
              <div
                key={s.key}
                className="relative overflow-hidden rounded-[1.75rem] transition-[flex-grow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] lg:min-w-0"
                style={{ background: s.bg, color: s.fg, flexGrow: on ? 5 : 1, flexBasis: 0 }}
              >
                <button
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-3 p-6 text-left lg:h-full lg:flex-col lg:items-start lg:justify-end"
                >
                  {!on && (
                    <span className="font-display text-2xl font-bold lg:origin-bottom-left lg:-rotate-90 lg:translate-x-8 lg:whitespace-nowrap">{s.name}</span>
                  )}
                  {on && <span className="font-mono text-sm opacity-80 lg:hidden">{s.name}</span>}
                </button>
                {on && (
                  <motion.div
                    key={s.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12, duration: 0.3, ease: EASE }}
                    className="px-6 pb-7 lg:absolute lg:inset-0 lg:flex lg:flex-col lg:p-9"
                  >
                    <p className="hidden font-mono text-sm opacity-80 lg:block">{s.name}</p>
                    <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:mt-3 lg:max-w-xl">{s.headline}</h3>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-auto">
                      <div>
                        <p className="text-sm font-semibold opacity-80">Documents handled</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {s.docs.map((d) => (
                            <span key={d} className="rounded-lg px-2.5 py-1 text-sm font-medium" style={{ background: s.fg === '#ffffff' ? 'rgba(255,255,255,0.18)' : 'rgba(18,19,26,0.08)' }}>{d}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold opacity-80">Used by</p>
                        <p className="mt-2">{s.users}</p>
                        <p className="mt-3 text-sm font-semibold opacity-80">What changes</p>
                        <p className="mt-1">{s.change}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ──────────────────── PRODUCT DASHBOARD PREVIEW ──────────────────── */

const DASH_TABS = [
  { key: 'registry', label: 'Registry' },
  { key: 'processing', label: 'Processing' },
  { key: 'verification', label: 'Verification' },
  { key: 'analytics', label: 'Analytics' },
]

function DashboardPreview({ initialTab, onDemo }: { initialTab: string; onDemo: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const [tab, setTab] = useState(initialTab)
  useEffect(() => setTab(initialTab), [initialTab])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [32, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  const y = useTransform(scrollYProgress, [0, 1], [80, 0])

  return (
    <section id="dashboard" ref={ref} className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-sm text-rv-green">Product dashboard preview</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">This is what your team sees every morning.</h2>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            <button onClick={onDemo} className="flex items-center gap-2 rounded-2xl bg-ink px-5 py-3 font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
              Try it live <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-14" style={{ perspective: 1600 }}>
          <motion.div style={{ rotateX, scale, y, transformOrigin: 'center top' }} className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_60px_120px_-50px_rgba(18,19,26,0.45)]">
            <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rv-red" />
                <span className="h-3 w-3 rounded-full bg-rv-yellow" />
                <span className="h-3 w-3 rounded-full bg-rv-green" />
              </div>
              <div className="mx-auto hidden rounded-lg bg-white px-4 py-1 font-mono text-xs text-ink-mute sm:block">app.rovaanta.net/{tab}</div>
            </div>
            <div className="flex min-h-[520px]">
              <aside className="hidden w-52 shrink-0 border-r border-line bg-paper p-3 md:block">
                {DASH_TABS.map((t) => (
                  <button key={t.key} onClick={() => setTab(t.key)} className={`mb-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${tab === t.key ? 'bg-ink text-white' : 'text-ink-soft hover:bg-mist'}`}>
                    {t.label}
                  </button>
                ))}
                <div className="mt-6 rounded-xl bg-yellow-tint p-3 text-xs text-ink-soft">
                  <p className="font-semibold text-ink">Signed in as</p>
                  Karim Haddad, Reviewer
                </div>
              </aside>
              <div className="min-w-0 flex-1 p-4 sm:p-6">
                <div className="mb-4 flex gap-1.5 overflow-x-auto md:hidden">
                  {DASH_TABS.map((t) => (
                    <button key={t.key} onClick={() => setTab(t.key)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ${tab === t.key ? 'bg-ink text-white' : 'bg-mist text-ink-soft'}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
                {tab === 'registry' && <DashRegistry />}
                {tab === 'processing' && <DashProcessing />}
                {tab === 'verification' && <DashVerification />}
                {tab === 'analytics' && <DashAnalytics />}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const DOCS = [
  { id: 'DOC-10482', title: 'Supplier invoice, Northwind', cat: 'Invoice', owner: 'M. Ortiz', status: 'Verified', color: '#41ab5d' },
  { id: 'DOC-10483', title: 'Lease renewal, Unit 4', cat: 'Contract', owner: 'J. Lin', status: 'In review', color: '#0000FF' },
  { id: 'DOC-10484', title: 'Claim form 4B, H. Brooks', cat: 'Form', owner: 'A. Mensah', status: 'Pending', color: '#FF5C00' },
  { id: 'DOC-10485', title: 'Q1 audit report', cat: 'Report', owner: 'R. Patel', status: 'Verified', color: '#41ab5d' },
  { id: 'DOC-10486', title: 'KYC pack, Delmar Ltd', cat: 'KYC', owner: 'M. Ortiz', status: 'Rejected', color: '#FF0038' },
  { id: 'DOC-10487', title: 'Purchase order 7781', cat: 'Invoice', owner: 'J. Lin', status: 'In review', color: '#0000FF' },
]

function DashRegistry() {
  const [q, setQ] = useState('')
  const rows = DOCS.filter((d) => `${d.id} ${d.title} ${d.cat} ${d.owner}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-display text-2xl font-bold">Document registry</h3>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search documents" className="w-full rounded-xl border border-line bg-paper px-3.5 py-2 text-sm outline-none focus:border-ink sm:w-64" />
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-line font-mono text-xs text-ink-mute">
              <th className="py-2.5 font-medium">ID</th>
              <th className="py-2.5 font-medium">Title</th>
              <th className="py-2.5 font-medium">Category</th>
              <th className="py-2.5 font-medium">Owner</th>
              <th className="py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.id} className="border-b border-line">
                <td className="py-3 font-mono text-xs">{d.id}</td>
                <td className="py-3 font-medium">{d.title}</td>
                <td className="py-3 text-ink-soft">{d.cat}</td>
                <td className="py-3 text-ink-soft">{d.owner}</td>
                <td className="py-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <span className="h-2 w-2 rounded-full" style={{ background: d.color }} /> {d.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-ink-mute">No documents match “{q}”.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function DashProcessing() {
  const cols = [
    { name: 'Pending', color: '#FF5C00', items: ['Claim form 4B', 'HR form, onboarding'] },
    { name: 'Active', color: '#0000FF', items: ['Lease renewal, Unit 4', 'Purchase order 7781', 'Bank statement, May'] },
    { name: 'Completed', color: '#41ab5d', items: ['Supplier invoice, Northwind', 'Q1 audit report'] },
    { name: 'Rejected', color: '#FF0038', items: ['KYC pack, Delmar Ltd'] },
  ]
  return (
    <div>
      <h3 className="font-display text-2xl font-bold">Processing workflow</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cols.map((c) => (
          <div key={c.name} className="rounded-2xl bg-paper p-3">
            <p className="flex items-center justify-between text-sm font-semibold">
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}</span>
              <span className="font-mono text-xs text-ink-mute">{c.items.length}</span>
            </p>
            <div className="mt-3 space-y-2">
              {c.items.map((it) => (
                <div key={it} className="rounded-xl border border-line bg-white p-3 text-sm">{it}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashVerification() {
  const [items, setItems] = useState([
    { f: 'vendor', v: 'Northwind Supply', s: 'waiting' },
    { f: 'invoice_no', v: 'INV-2291', s: 'waiting' },
    { f: 'total', v: '$12,480.00', s: 'waiting' },
    { f: 'due_date', v: '14 Jul 2026', s: 'waiting' },
  ])
  const set = (i: number, s: string) => setItems((all) => all.map((it, j) => (j === i ? { ...it, s } : it)))
  const done = items.filter((i) => i.s !== 'waiting').length
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold">Verify DOC-10482</h3>
        <span className="font-mono text-sm text-ink-mute">{done} of {items.length} reviewed</span>
      </div>
      <div className="mt-4 space-y-2">
        {items.map((it, i) => (
          <div key={it.f} className="flex flex-col gap-3 rounded-2xl border border-line p-3.5 sm:flex-row sm:items-center">
            <span className="w-28 font-mono text-xs text-ink-mute">{it.f}</span>
            <span className="flex-1 font-medium">{it.v}</span>
            {it.s === 'waiting' ? (
              <div className="flex gap-2">
                <button onClick={() => set(i, 'approved')} className="rounded-lg bg-rv-green px-3 py-1.5 text-sm font-semibold text-white">Approve</button>
                <button onClick={() => set(i, 'flagged')} className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold">Flag</button>
              </div>
            ) : (
              <button onClick={() => set(i, 'waiting')} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${it.s === 'approved' ? 'bg-green-tint text-ink' : 'bg-red-tint text-ink'}`}>
                {it.s === 'approved' ? 'Approved, undo' : 'Flagged, undo'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function DashAnalytics() {
  const weeks = [320, 410, 380, 460, 520, 480, 610, 590, 640, 720, 690, 810]
  const max = Math.max(...weeks)
  const cats = [
    ['Invoices', 42, '#FF0038'],
    ['Forms', 27, '#FF5C00'],
    ['Contracts', 18, '#0000FF'],
    ['Reports', 13, '#41ab5d'],
  ] as const
  let offset = 0
  return (
    <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="text-sm text-ink-soft">Documents processed, last 12 weeks</p>
        <p className="font-display text-5xl font-bold">6,620</p>
        <p className="text-sm font-semibold text-rv-green">+18% vs previous period</p>
        <div className="mt-6 flex h-48 items-end gap-1.5 sm:gap-2">
          {weeks.map((v, i) => (
            <motion.div key={i} className="flex-1 rounded-t-lg" style={{ background: i === weeks.length - 1 ? '#0000FF' : '#dcdcff' }} initial={{ height: 0 }} animate={{ height: `${(v / max) * 100}%` }} transition={{ delay: i * 0.03, duration: 0.45, ease: EASE }} />
          ))}
        </div>
      </div>
      <div className="space-y-5">
        <div className="flex items-center gap-5">
          <svg viewBox="0 0 42 42" className="h-28 w-28 shrink-0 -rotate-90">
            {cats.map(([n, v, c]) => {
              const el = <circle key={n} cx="21" cy="21" r="15.9" fill="none" stroke={c} strokeWidth="6" strokeDasharray={`${v} ${100 - v}`} strokeDashoffset={-offset} />
              offset += v
              return el
            })}
          </svg>
          <ul className="space-y-1.5 text-sm">
            {cats.map(([n, v, c]) => (
              <li key={n} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} />{n} <span className="font-mono text-xs text-ink-mute">{v}%</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-paper p-4 text-sm">
          <p className="flex justify-between"><span className="text-ink-soft">Verification pass rate</span><b>94.2%</b></p>
          <p className="mt-2 flex justify-between"><span className="text-ink-soft">Avg. time to approve</span><b>3.4 h</b></p>
          <p className="mt-2 flex justify-between"><span className="text-ink-soft">Overdue items</span><b className="text-rv-red">7</b></p>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────── TRUST & ENTERPRISE READINESS ─────────────────── */

function Trust() {
  const governance = [
    ['Document ownership', 'Every file has a named owner and department.'],
    ['Processing history', 'Each stage change is stored with a name and time.'],
    ['Verification history', 'See every correction and approval, field by field.'],
    ['Approval tracking', 'Know who signed off, and when, for any record.'],
    ['Encryption', 'Data is encrypted in transit (TLS 1.3) and at rest (AES-256).'],
    ['Data residency', 'Choose UK, EU or US hosting for your workspace.'],
  ]
  const roles = ['Administrator', 'Processing Officer', 'Document Controller', 'Reviewer']
  const perms: [string, boolean[]][] = [
    ['Upload & register', [true, true, true, false]],
    ['Manage categories', [true, false, true, false]],
    ['Edit extracted fields', [true, true, false, false]],
    ['Approve or reject', [true, false, false, true]],
    ['Manage users', [true, false, false, false]],
    ['View analytics', [true, true, true, true]],
  ]
  return (
    <section id="trust" className="relative bg-yellow-tint py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="font-mono text-sm text-ink-soft">Trust and enterprise readiness</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">Every action has a name on it.</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">Rovaanta is built for audits. Clear roles, full history and secure storage come standard.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {['GDPR ready', 'ISO 27001 aligned', 'SOC 2 in progress', '99.9% uptime target'].map((b) => (
                <span key={b} className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-rv-green" /> {b}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {governance.map(([t, b], i) => (
              <Reveal key={t} delay={(i % 2) * 0.05} className="border-t border-ink/15 py-6">
                <p className="font-display text-xl font-semibold">{t}</p>
                <p className="mt-1.5 text-ink-soft">{b}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="overflow-hidden rounded-[1.75rem] bg-white">
              <p className="px-6 pt-6 font-display text-xl font-semibold">Role based access</p>
              <div className="overflow-x-auto p-2 sm:p-4">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="px-3 py-3 font-medium text-ink-mute">Permission</th>
                      {roles.map((r) => (
                        <th key={r} className="px-3 py-3 text-center font-semibold">{r}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {perms.map(([p, v]) => (
                      <tr key={p} className="border-b border-line last:border-0">
                        <td className="px-3 py-3">{p}</td>
                        {v.map((ok, i) => (
                          <td key={i} className="px-3 py-3 text-center">
                            {ok ? <Check className="mx-auto h-4 w-4 text-rv-green" /> : <span className="text-ink-mute">–</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── PRICING ─────────────────────────── */

const PLANS = [
  {
    key: 'team',
    name: 'Team',
    who: 'For small teams getting organised',
    monthly: 59,
    annual: 49,
    cta: 'Start free trial',
    topic: 'Team plan trial',
    features: ['Up to 5 users', '2,000 documents a month', 'Document registry & categories', 'Processing records', 'Basic analytics', 'Email support'],
  },
  {
    key: 'department',
    name: 'Department',
    who: 'For departments with daily volume',
    monthly: 149,
    annual: 124,
    cta: 'Start free trial',
    topic: 'Department plan trial',
    featured: true,
    features: ['Up to 25 users', '20,000 documents a month', 'Everything in Team', 'Extracted information fields', 'Verification workflows', 'Role based access', 'REST API & webhooks', 'Priority support'],
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    who: 'For organisations at scale',
    monthly: null,
    annual: null,
    cta: 'Talk to sales',
    topic: 'Enterprise sales',
    features: ['Unlimited users', 'Volume based pricing', 'Private cloud or on-premise', 'Single sign-on (SAML)', '99.9% uptime SLA', 'Dedicated success manager'],
  },
]

const STRIPE_CHECKOUT_LINKS: Record<string, Record<'monthly' | 'annual', string>> = {
  team: {
    monthly: 'https://buy.stripe.com/test_7sY00j6oS3PnesI52W4wM00',
    annual: 'https://buy.stripe.com/test_9B600jdRkclT70geDw4wM02',
  },
  department: {
    monthly: 'https://buy.stripe.com/test_9B64gzcNgbhP0BS3YS4wM01',
    annual: 'https://buy.stripe.com/test_9B6dR98x05XvdoEfHA4wM03',
  },
}

const COMPARE: [string, (string | boolean)[]][] = [
  ['Users', ['5', '25', 'Unlimited']],
  ['Documents per month', ['2,000', '20,000', 'Custom']],
  ['Custom categories', ['10', 'Unlimited', 'Unlimited']],
  ['Extracted information', [false, true, true]],
  ['Verification workflows', [false, true, true]],
  ['Activity history', ['90 days', '2 years', 'Custom']],
  ['API access', [false, true, true]],
  ['SSO', [false, false, true]],
  ['Deployment', ['Cloud', 'Cloud', 'Cloud, private, on-prem']],
]

function Pricing({ initialBilling, onPick }: { initialBilling: string; onPick: () => void }) {
  const [billing, setBilling] = useState(initialBilling)
  const [compare, setCompare] = useState(false)
  useEffect(() => setBilling(initialBilling), [initialBilling])

  return (
    <section id="pricing" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-sm text-rv-red">Pricing</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">Simple plans that grow with you.</h2>
            <p className="mt-4 text-lg text-ink-soft">Every plan starts with a 14 day free trial. No credit card required.</p>
          </Reveal>
          <div className="flex items-center gap-1 self-start rounded-2xl bg-mist p-1.5 lg:self-end">
            {(['monthly', 'annual'] as const).map((b) => (
              <button key={b} onClick={() => setBilling(b)} className={`relative rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors duration-150 ${billing === b ? 'text-white' : 'text-ink-soft'}`}>
                {billing === b && <motion.span layoutId="bill" className="absolute inset-0 rounded-xl bg-ink" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className="relative">{b === 'monthly' ? 'Monthly' : 'Annual, save 17%'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[1fr_1.2fr_1fr]">
          {PLANS.map((p, i) => {
            const price = billing === 'annual' ? p.annual : p.monthly
            const dark = !!p.featured
            return (
              <Reveal key={p.key} delay={i * 0.06} className={`flex ${dark ? 'lg:-my-6' : ''}`}>
                <div className={`flex w-full flex-col rounded-[2rem] p-7 sm:p-9 ${dark ? 'bg-rv-blue text-white' : 'border border-line bg-paper'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-3xl font-bold">{p.name}</h3>
                    {dark && <span className="rounded-full bg-rv-yellow px-3 py-1 text-xs font-bold text-ink">Most chosen</span>}
                  </div>
                  <p className={`mt-1 ${dark ? 'text-white/80' : 'text-ink-soft'}`}>{p.who}</p>
                  <div className="mt-7 flex items-end gap-1.5">
                    {price === null ? (
                      <span className="font-display text-5xl font-bold">Custom</span>
                    ) : (
                      <>
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span key={price} className="font-display text-6xl font-bold leading-none" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2, ease: EASE }}>
                            ${price}
                          </motion.span>
                        </AnimatePresence>
                        <span className={`pb-1 text-sm ${dark ? 'text-white/80' : 'text-ink-mute'}`}>per month{billing === 'annual' ? ', billed yearly' : ''}</span>
                      </>
                    )}
                  </div>
                  <ul className="mb-10 mt-8 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? 'text-rv-yellow' : 'text-rv-green'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => {
                      const checkoutUrl = STRIPE_CHECKOUT_LINKS[p.key]?.[billing === 'annual' ? 'annual' : 'monthly']
                      if (checkoutUrl) {
                        window.open(checkoutUrl, '_blank', 'noopener,noreferrer')
                      } else {
                        onPick()
                      }
                    }}
                    className={`mt-auto w-full rounded-2xl py-4 font-semibold transition-transform duration-150 active:scale-[0.98] ${dark ? 'bg-white text-ink' : 'bg-ink text-white'}`}
                  >
                    {p.cta}
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 flex items-center gap-1.5 text-sm font-semibold"><ShieldCheck className="h-4 w-4 text-rv-green" /> Secure payment by</span>
            <PayMark label="VISA" className="font-extrabold italic text-[#1a1f71]" />
            <PayMark label="mastercard" circles />
            <PayMark label="AMEX" className="font-extrabold text-[#2e77bc]" />
            <PayMark label="PayPal" className="font-bold italic text-[#003087]" />
            <PayMark label="Bank transfer" className="font-semibold text-ink" />
            <PayMark label="Invoice" className="font-semibold text-ink" />
          </div>
          <button onClick={() => setCompare((c) => !c)} className="flex items-center gap-2 self-start rounded-xl px-1 font-semibold text-rv-blue">
            {compare ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />} {compare ? 'Hide' : 'Compare all'} features
          </button>
        </div>

        <AnimatePresence initial={false}>
          {compare && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: EASE }} className="overflow-hidden">
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[620px] text-left">
                  <thead>
                    <tr className="border-b-2 border-ink">
                      <th className="py-3 font-medium text-ink-mute">Feature</th>
                      {PLANS.map((p) => <th key={p.key} className="py-3 font-display text-lg font-bold">{p.name}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE.map(([f, vals]) => (
                      <tr key={f} className="border-b border-line">
                        <td className="py-3 text-ink-soft">{f}</td>
                        {vals.map((v, i) => (
                          <td key={i} className="py-3 font-medium">
                            {v === true ? <Check className="h-5 w-5 text-rv-green" /> : v === false ? <span className="text-ink-mute">–</span> : v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

function PayMark({ label, className = '', circles = false }: { label: string; className?: string; circles?: boolean }) {
  return (
    <span className="flex h-10 items-center gap-1 rounded-lg border border-line bg-white px-3 text-sm">
      {circles ? (
        <>
          <span className="flex">
            <span className="h-4 w-4 rounded-full bg-[#eb001b]" />
            <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#f79e1b] mix-blend-multiply" />
          </span>
          <span className="ml-1 text-xs font-semibold text-ink">{label}</span>
        </>
      ) : (
        <span className={className}>{label}</span>
      )}
    </span>
  )
}

/* ─────────────────────────── TESTIMONIALS ─────────────────────────── */

const QUOTES = [
  { q: 'We used to track claims in three spreadsheets. Now every claim has one record and one status. Our handlers stopped asking where things are.', name: 'Priya Raman', role: 'Head of Claims Operations', org: 'Meridian Mutual', metric: '41% faster claim intake', color: '#FF5C00' },
  { q: 'The verification trail is the part our auditors liked most. They can see every correction and who approved it.', name: 'Daniel Okafor', role: 'Compliance Lead', org: 'Halvorsen Bank', metric: 'Audit prep cut from 9 days to 2', color: '#FF0038' },
  { q: 'Our paralegals find contract terms in seconds instead of opening twenty PDFs.', name: 'Sophie Lane', role: 'Practice Manager', org: 'Okafor & Lane LLP', metric: '6 hours saved per paralegal weekly', color: '#0000FF' },
  { q: 'We run 40 operators on client batches. Rovaanta shows output and quality per person, so coaching is based on facts.', name: 'Marco Ruiz', role: 'Delivery Director', org: 'Northgate BPO', metric: '99.1% field accuracy', color: '#41ab5d' },
  { q: 'Purchase orders, HR forms, supplier invoices. One place for all of it, and finance finally trusts the numbers.', name: 'Aiko Tanaka', role: 'Operations Manager', org: 'Castell Group', metric: '3 tools replaced', color: '#FF0038' },
]

function Testimonials() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const nudge = (dir: number) => {
    const w = wrapRef.current
    const t = trackRef.current
    if (!w || !t) return
    const min = Math.min(0, w.clientWidth - t.scrollWidth)
    const next = Math.max(min, Math.min(0, x.get() - dir * 400))
    animate(x, next, { type: 'spring', stiffness: 260, damping: 32 })
  }
  return (
    <section id="testimonials" className="relative overflow-hidden bg-blue-tint py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="font-mono text-sm text-rv-blue">Customer stories</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">Teams that stopped chasing paper.</h2>
          </Reveal>
          <div className="flex gap-2">
            <button onClick={() => nudge(-1)} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/15 bg-white" aria-label="Previous story"><ArrowLeft className="h-5 w-5" /></button>
            <button onClick={() => nudge(1)} className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white" aria-label="Next story"><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div ref={wrapRef} className="mt-12">
          <motion.div ref={trackRef} drag="x" dragConstraints={wrapRef} dragElastic={0.12} style={{ x }} className="flex w-max cursor-grab gap-5 active:cursor-grabbing">
            {QUOTES.map((t, i) => (
              <figure key={t.name} className={`flex w-[85vw] max-w-[440px] select-none flex-col rounded-[2rem] bg-white p-7 sm:p-9 ${i % 2 ? 'sm:mt-10' : ''}`}>
                <p className="font-display text-sm font-bold" style={{ color: t.color }}>{t.metric}</p>
                <blockquote className="mb-8 mt-4 font-display text-2xl font-medium leading-snug">“{t.q}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full font-semibold text-white" style={{ background: t.color }}>{t.name.split(' ').map((p) => p[0]).join('')}</span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-ink-mute">{t.role}, {t.org}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-12 gap-y-4 border-t border-ink/10 pt-8">
          <span className="text-sm text-ink-mute">Trusted by operations teams at</span>
          {['Halvorsen Bank', 'Meridian Mutual', 'Okafor & Lane', 'Northgate BPO', 'Castell Group'].map((n) => (
            <span key={n} className="font-display text-xl font-bold text-ink/60">{n}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── FAQ ─────────────────────────── */

const FAQS = [
  ['What kinds of documents can I manage?', 'Invoices, contracts, claim forms, reports, KYC files, HR forms and any other business document. You create the categories you need.'],
  ['Does Rovaanta read documents automatically?', 'Today, your team records the key details in structured fields, with full tracking and verification. Automatic reading is on our roadmap.'],
  ['How long does setup take?', 'Most teams are live in one day. We import your categories and users, and walk you through the first documents.'],
  ['Who can see and change a document?', 'Access is based on roles: Administrator, Processing Officer, Document Controller and Reviewer. Each role sees only what it needs.'],
  ['Where is my data stored?', 'In the UK, EU or US region you choose. Enterprise customers can also run Rovaanta in a private cloud or on-premise.'],
  ['Can I connect it to other systems?', 'Yes. Use our REST API and webhooks, import from email or SFTP, and export to CSV, Excel or your ERP.'],
  ['What happens after the free trial?', 'You choose a plan and add payment. If you do nothing, your workspace pauses and your data is kept for 30 days.'],
  ['How do I pay?', 'By card (Visa, Mastercard, Amex), PayPal, bank transfer or invoice for annual plans.'],
]

function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">Questions, answered.</h2>
          <p className="mt-4 text-lg text-ink-soft">Can't find what you need? Our team replies within one business day.</p>
        </div>
        <div className="divide-y divide-line border-y border-line bg-white/60 backdrop-blur-sm">
          {FAQS.map(([q, a], i) => {
            const on = open === i
            return (
              <div key={q}>
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 px-1 py-6 text-left">
                  <span className="font-display text-xl font-semibold sm:text-2xl">{q}</span>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-150 ${on ? 'bg-rv-red text-white' : 'bg-mist'}`}>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.2, ease: EASE }}><Plus className="h-4 w-4" /></motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease: EASE }} className="overflow-hidden">
                      <p className="max-w-2xl px-1 pb-6 text-lg leading-relaxed text-ink-soft">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── CONTACT ─────────────────────────── */

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [submitError, setSubmitError] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileError, setTurnstileError] = useState('')
  const turnstileContainer = useRef<HTMLDivElement>(null)
  const turnstileWidgetId = useRef<string | null>(null)

  useEffect(() => {
    let active = true
    loadTurnstileScript()
      .then(() => {
        const container = turnstileContainer.current
        if (!active || !container || !window.turnstile) return
        turnstileWidgetId.current = window.turnstile.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          action: 'contact',
          callback: (token) => {
            setTurnstileToken(token)
            setTurnstileError('')
          },
          'expired-callback': () => setTurnstileToken(''),
          'error-callback': () => {
            setTurnstileToken('')
            setTurnstileError('Verification could not be completed. Please try again.')
          },
        })
      })
      .catch(() => {
        if (active) setTurnstileError('Verification could not be loaded. Please refresh and try again.')
      })
    return () => {
      active = false
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId.current)
        turnstileWidgetId.current = null
      }
    }
  }, [])

  const resetTurnstile = () => {
    setTurnstileToken('')
    if (turnstileWidgetId.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetId.current)
    }
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError('')
    const err: Record<string, string> = {}
    if (!form.name.trim()) err.name = 'Please add your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please add a valid work email.'
    if (!form.company.trim()) err.company = 'Please add your company.'
    setErrors(err)
    if (Object.keys(err).length) return
    if (!turnstileToken) {
      setSubmitError('Please complete the verification before sending your request.')
      return
    }
    const submission = new FormData(e.currentTarget)
    submission.set('cf-turnstile-response', turnstileToken)
    setStatus('sending')
    try {
      const response = await fetch('https://formspree.io/f/mqpqwobk', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: submission,
      })
      if (!response.ok) {
        setSubmitError('We couldn’t send your request. Please try again.')
        setStatus('idle')
        resetTurnstile()
        return
      }
      setStatus('sent')
    } catch {
      setSubmitError('A network error prevented your request from being sent. Please try again.')
      setStatus('idle')
      resetTurnstile()
    }
  }

  const field = (k: keyof typeof form, label: string, type = 'text') => (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input
        name={k}
        type={type}
        value={form[k]}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        className={`mt-1.5 w-full rounded-xl border bg-paper px-4 py-3 outline-none transition-colors duration-150 focus:border-ink ${errors[k] ? 'border-rv-red' : 'border-line'}`}
      />
      {errors[k] && <span className="mt-1 block text-sm text-rv-red">{errors[k]}</span>}
    </label>
  )

  return (
    <section id="contact" className="fixed-photo relative py-24 lg:py-32" style={{ backgroundImage: `url(${IMAGES.desk})` }}>
      <div className="absolute inset-0 bg-white/50" />
      <div className="relative mx-auto grid max-w-[1320px] gap-6 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <Reveal className="rounded-[2.25rem] bg-white p-7 shadow-[0_40px_90px_-50px_rgba(18,19,26,0.5)] sm:p-10">
          {status === 'sent' ? (
            <div className="flex min-h-[520px] flex-col items-start justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rv-green text-white"><Check className="h-7 w-7" /></span>
              <h2 className="mt-6 font-display text-4xl font-bold">Thanks, {form.name.split(' ')[0]}.</h2>
              <p className="mt-3 max-w-md text-lg text-ink-soft">We got your request. A specialist will email {form.email} within one business day.</p>
              <p className="mt-4 font-mono text-sm text-ink-mute">Reference RV-{(form.name.length * 7919 + form.email.length * 104729).toString().slice(0, 6)}</p>
              <button onClick={() => { setStatus('idle'); setForm({ name: '', email: '', company: '', message: '' }); resetTurnstile() }} className="mt-8 rounded-2xl border border-line px-5 py-3 font-semibold">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="font-mono text-sm text-rv-green">Let's Make Document Management Work Smarter</p>
              <h2 className="mt-2 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Have a project in mind? Let's start a conversation.</h2>
              <h3 className="mt-6 font-display text-2xl font-bold">Get in Touch</h3>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {field('name', 'Full name')}
                {field('email', 'Work email', 'email')}
              </div>
              <div className="mt-4">{field('company', 'Company')}</div>
              <label className="mt-4 block">
                <span className="text-sm font-semibold">How can we help? <span className="font-normal text-ink-mute">(optional)</span></span>
                <textarea name="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 w-full resize-none rounded-xl border border-line bg-paper px-4 py-3 outline-none focus:border-ink" placeholder="We process about 5,000 invoices a month..." />
              </label>

              <div className="mt-5">
                <div ref={turnstileContainer} />
                {turnstileError && <p role="alert" className="mt-2 text-sm text-rv-red">{turnstileError}</p>}
              </div>
              {submitError && <p role="alert" className="mt-4 text-sm text-rv-red">{submitError}</p>}
              <button disabled={status === 'sending'} className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-rv-red py-4 text-base font-semibold text-white transition-transform duration-150 active:scale-[0.99] disabled:opacity-80 sm:w-auto sm:px-10">
                {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>Send request <ArrowRight className="h-4 w-4" /></>}
              </button>
            </form>
          )}
        </Reveal>

        <div className="flex flex-col gap-6">
          {[COMPANY.hq, COMPANY.regional].map((loc, i) => (
            <Reveal key={loc.title} delay={0.08 * (i + 1)} className="overflow-hidden rounded-[2rem] bg-white">
              <iframe
                src={i === 0
                  ? 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1839.2444099062404!2d-0.10618272459296128!3d51.522477209603046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b51b1929611%3A0xd7e7312cef6a17f9!2sFloor%203%2C%20Kings%20of%20Clerkenwell%2C%2041%20Clerkenwell%20Rd%2C%20London%20EC1M%204RS%2C%20UK!5e1!3m2!1sen!2slk!4v1795587264649!5m2!1sen!2slk'
                  : 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2239.7758029235138!2d-73.99116432537902!3d40.73767163604598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a189d93c29%3A0x4abf0f9400d79818!2s228%20Park%20Ave%20S%20%234b%2C%20New%20York%2C%20NY%2010003%2C%20USA!5e1!3m2!1sen!2slk!4v1795587347528!5m2!1sen!2slk'}
                title={`Map showing the ${i === 0 ? 'UK' : 'US'} office`}
                className="h-40 w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <div className="p-6">
                <p className="font-mono text-xs text-ink-mute">{loc.title}</p>
                <p className="mt-1 font-display text-xl font-bold">{loc.lines[0]}</p>
                <p className="mt-2 flex gap-2 text-ink-soft"><MapPin className="mt-1 h-4 w-4 shrink-0" />{loc.lines.slice(1).join(', ')}</p>
                <a href={`tel:${loc.phone.replace(/[^+\d]/g, '')}`} className="mt-2 flex items-center gap-2 font-medium hover:underline"><Phone className="h-4 w-4" />{loc.phone}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── FINAL CTA ─────────────────────────── */

function FinalCTA({ onDemo }: { onDemo: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const chips = [
    ['Invoice', '#FFFF00', '#12131a', '6%', '10%', -8],
    ['Contract', '#ffffff', '#12131a', '62%', '4%', 6],
    ['Claim form', '#12131a', '#ffffff', '30%', '44%', -4],
    ['Report', '#41ab5d', '#ffffff', '74%', '52%', 10],
    ['KYC file', '#0000FF', '#ffffff', '12%', '70%', 5],
    ['Purchase order', '#FF5C00', '#ffffff', '48%', '76%', -6],
  ] as const
  return (
    <section id="cta" className="relative overflow-hidden bg-rv-red py-24 text-white lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">Stop chasing paper. Start tracking it.</h2>
          <p className="mt-6 max-w-lg text-lg text-white/90">Set up your first workspace in a day. 14 day free trial, no credit card required, real people on support.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={onDemo} className="flex items-center gap-2 rounded-2xl bg-white px-6 py-4 font-semibold text-ink transition-transform duration-150 active:scale-[0.97]">Book a free demo <ArrowRight className="h-4 w-4" /></button>
            <button onClick={() => scrollToSection('pricing')} className="rounded-2xl border-2 border-white/60 px-6 py-4 font-semibold transition-colors duration-150 hover:border-white">See pricing</button>
          </div>
        </Reveal>
        <div ref={boxRef} className="relative h-[340px] rounded-[2rem] border-2 border-dashed border-white/40 sm:h-[400px]">
          <p className="absolute bottom-4 right-5 text-sm text-white/80">Drag and toss the documents</p>
          {chips.map(([label, bg, fg, left, top, rot], i) => (
            <motion.div
              key={label}
              drag
              dragConstraints={boxRef}
              dragElastic={0.3}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 12, power: 0.4 }}
              whileDrag={{ scale: 1.08, rotate: 0 }}
              initial={{ y: -260, opacity: 0, rotate: 0 }}
              whileInView={{ y: 0, opacity: 1, rotate: rot }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, damping: 14, delay: i * 0.06 }}
              className="absolute flex cursor-grab touch-none items-center gap-2 rounded-2xl px-5 py-3.5 font-display text-lg font-bold shadow-[0_18px_30px_-14px_rgba(0,0,0,0.45)] active:cursor-grabbing"
              style={{ left, top, background: bg, color: fg }}
            >
              <FileText className="h-5 w-5" /> {label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

