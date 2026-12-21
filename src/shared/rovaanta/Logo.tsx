import React from 'react'

/** Rovaanta mark: a folded page whose lines are the five brand colours, sorted. */
export function Logo({ size = 34, withWord = true, light = false }: { size?: number; withWord?: boolean; light?: boolean }) {
  if (!withWord) {
    return <img src="/Favicon.png" alt="" width={size} height={size} className="block object-contain" />
  }

  return (
    <img
      src="/Logo.png"
      alt="Rovaanta"
      height={size}
      className={`block w-auto object-contain ${light ? 'brightness-0 invert' : ''}`}
      style={{ height: size, maxWidth: `${size * 5.2}px` }}
    />
  )
}
