import { useEffect } from 'react'

import type { Page } from './site'

const META: Record<Page, { title: string; description: string; path: string }> = {
  home: {
    title: 'Rovaanta | Intelligent document processing and management',
    description: 'Rovaanta keeps invoices, contracts, claims and forms in one registry. Categorize documents, track processing, store extracted information and verify every record.',
    path: '/',
  },
  product: {
    title: 'Rova.Nex | Rovaanta',
    description: 'Rova.Nex',
    path: '/',
  },
  about: {
    title: 'About Rovaanta | Team, vision and partners',
    description: 'Meet the team behind Rovaanta, our vision, mission, milestones and partners.',
    path: '/about',
  },
  terms: {
    title: 'Terms & Conditions | Rovaanta',
    description: 'The terms for using the Rovaanta document processing platform.',
    path: '/terms',
  },
  privacy: {
    title: 'Privacy Policy | Rovaanta',
    description: 'How Rovaanta collects, uses and protects personal data under UK and EU GDPR.',
    path: '/privacy',
  },
}

const FAVICON = '/Favicon.png'

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector(selector) as HTMLElement | null
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

/** Title, description, canonical, Open Graph tags and favicon for each page. */
export function useMeta(page: Page) {
  useEffect(() => {
    const m = META[page]
    const url = `https://rovaanta.net${m.path}`
    document.title = m.title
    const meta = (name: string, prop = false) => () => {
      const el = document.createElement('meta')
      el.setAttribute(prop ? 'property' : 'name', name)
      return el
    }
    setTag('meta[name="description"]', meta('description'), 'content', m.description)
    setTag('meta[property="og:title"]', meta('og:title', true), 'content', m.title)
    setTag('meta[property="og:description"]', meta('og:description', true), 'content', m.description)
    setTag('meta[property="og:url"]', meta('og:url', true), 'content', url)
    setTag('meta[name="theme-color"]', meta('theme-color'), 'content', '#FF0038')
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url)
    setTag('link[rel="icon"]', () => Object.assign(document.createElement('link'), { rel: 'icon', type: 'image/png' }), 'href', FAVICON)
    setTag('link[rel="shortcut icon"]', () => Object.assign(document.createElement('link'), { rel: 'shortcut icon', type: 'image/png' }), 'href', FAVICON)
    setTag('link[rel="apple-touch-icon"]', () => Object.assign(document.createElement('link'), { rel: 'apple-touch-icon' }), 'href', FAVICON)
  }, [page])
}
