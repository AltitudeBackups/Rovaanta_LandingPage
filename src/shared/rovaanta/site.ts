export type Page = 'home' | 'product' | 'about' | 'terms' | 'privacy'

export type Navigate = (page: Page, section?: string) => void

export const NAV_ITEMS: { id: string; label: string; page: Page; color: string }[] = [
  { id: 'home', label: 'Home', page: 'home', color: '#FF0038' },
  { id: 'product', label: 'Product', page: 'home', color: '#FF5C00' },
  { id: 'how-it-works', label: 'How it works', page: 'home', color: '#41ab5d' },
  { id: 'solutions', label: 'Solutions', page: 'home', color: '#0000FF' },
  { id: 'pricing', label: 'Pricing', page: 'home', color: '#FF0038' },
  { id: 'about', label: 'About', page: 'about', color: '#FF5C00' },
  { id: 'contact', label: 'Contact', page: 'home', color: '#41ab5d' },
]

export const COMPANY = {
  name: 'Rovaanta',
  legal: 'Rovaanta Technologies Ltd.',
  domain: 'rovaanta.net',
  email: 'hello@rovaanta.net',
  support: 'support@rovaanta.net',
  privacy: 'privacy@rovaanta.net',
  phone: '+44 20 3807 4419',
  phone2: '+1 (646) 555 0192',
  hq: {
    title: 'Head office',
    lines: ['Rovaanta Technologies Ltd.', '41 Clerkenwell Road, Floor 3', 'London EC1M 5RN, United Kingdom'],
    phone: '+44 20 3807 4419',
  },
  regional: {
    title: 'North America office',
    lines: ['Rovaanta Inc.', '11740 Innovation Ridge Avenue, Suite 240', 'Los Angeles, CA 90025, United States'],
    phone: '+1 (646) 555 0192',
  },
  reg: 'Registered in England and Wales, company no. 14820377',
  vat: 'VAT GB 402 1187 63',
}

export const SOCIALS: { id: string; label: string; href: string }[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/rovaanta-digital-labs/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@Rovaanta' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/Rovaanta.offi/' },
  { id: 'medium', label: 'Medium', href: 'https://medium.com/@Rovaanta.offi' },
  { id: 'f6s', label: 'F6S', href: 'https://www.f6s.com/rovaanta' },
  { id: 'crunchbase', label: 'Crunchbase', href: 'https://www.crunchbase.com/organization/rovaanta-digital-labs' },
]

export const IMAGES = {
  desk: 'https://cdn.magicpatterns.com/patterns/generated-images/f7e712d6-f7f9-4266-9971-7049758cf66a.jpg',
  office: 'https://cdn.magicpatterns.com/patterns/generated-images/aa82d9c9-996b-4125-9192-0679c1cd6f45.jpg',
  messy: 'https://cdn.magicpatterns.com/patterns/generated-images/b9489eb0-27d1-4853-ac8f-bb3fe61f9ddc.jpg',
  p1: 'https://cdn.magicpatterns.com/patterns/generated-images/faa2806d-c6a6-4a09-85f0-50c710af807c.jpg',
  p2: 'https://cdn.magicpatterns.com/patterns/generated-images/fac7739f-a999-4a61-a864-3c63ee79f2a3.jpg',
  p3: 'https://cdn.magicpatterns.com/patterns/generated-images/032dcbe9-c430-425f-9807-9fa4f12e914d.jpg',
  p4: 'https://cdn.magicpatterns.com/patterns/generated-images/6293a6d3-342d-4276-add8-7d19726f345e.jpg',
  p5: 'https://cdn.magicpatterns.com/patterns/generated-images/752a7b0a-5f9e-4d5b-bef0-93d521ad7437.jpg',
  p6: 'https://cdn.magicpatterns.com/patterns/generated-images/e4e178d9-d4db-4a1b-8523-558bac357f3e.jpg',
}

/** Scroll to an in-page section, offset for the floating nav. */
export function scrollToSection(id: string) {
  if (typeof document === 'undefined') return
  if (id === 'home' || id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 24
  window.scrollTo({ top, behavior: 'smooth' })
}

/** Navigate inside the site: same page scrolls, other pages go through the prototype. */
export function go(current: Page, onNavigate: Navigate | undefined, page: Page, section?: string) {
  if (page === current) {
    scrollToSection(section ?? 'top')
    return
  }
  onNavigate?.(page, section)
}
