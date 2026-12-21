import React, { useEffect, useState } from 'react'

import Landing from '../7sX5a3W1oifMc2hi8FX4YF.frame'
import AboutUs from '../3wXsCmjxpttB83c4zAwKc7.frame'
import Terms from '../fqFnrEzw4XRWMKqU5Xi4pq.frame'
import Privacy from '../sn2P22Vc2iTYFKgShbuTYm.frame'
import Product from '../product'
import type { Page } from '../shared/rovaanta/site'

const LANDING = '7sX5a3W1oifMc2hi8FX4YF'
const ABOUT = '3wXsCmjxpttB83c4zAwKc7'
const TERMS = 'fqFnrEzw4XRWMKqU5Xi4pq'
const PRIVACY = 'sn2P22Vc2iTYFKgShbuTYm'
const PRODUCT = 'product'

const PAGE_TO_FRAME: Record<Page, string> = { home: LANDING, product: PRODUCT, about: ABOUT, terms: TERMS, privacy: PRIVACY }

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const args = {
  billing: 'annual',
}

export const argTypes = {
  billing: { control: 'radio', options: ['monthly', 'annual'] },
}

type Props = Partial<typeof args> & { start?: string }

export default function Prototype(props: Props) {
  const { billing, start } = { ...args, ...props }
  const [frame, setFrame] = useState(() => start ?? LANDING)
  const [section, setSection] = useState<string | undefined>(undefined)
  const [nonce, setNonce] = useState(0)

  const onNavigate = (page: Page, target?: string) => {
    setFrame(PAGE_TO_FRAME[page])
    setSection(target && target !== 'top' ? target : undefined)
    setNonce((n) => n + 1)
  }

  useEffect(() => {
    if (!section) window.scrollTo({ top: 0 })
  }, [nonce, section])

  if (frame === ABOUT) return <AboutUs key={nonce} section={section} onNavigate={onNavigate} />
  if (frame === TERMS) return <Terms key={nonce} section={section} onNavigate={onNavigate} />
  if (frame === PRIVACY) return <Privacy key={nonce} section={section} onNavigate={onNavigate} />
  if (frame === PRODUCT) return <Product key={nonce} onNavigate={onNavigate} />
  return <Landing key={nonce} billing={billing} section={section} onNavigate={onNavigate} />
}
