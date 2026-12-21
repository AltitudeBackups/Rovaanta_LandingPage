import React from 'react'

/** Simple brand marks for the six social profiles. */
export function SocialIcon({ id, className = 'h-4 w-4' }: { id: string; className?: string }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12c0 1.6.2 3.2.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.3-1.6.5-3.2.5-4.8s-.2-3.2-.5-4.8zM9.75 15.1V8.9L15.5 12z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.87.25-1.46 1.5-1.46h1.6V4.36A21 21 0 0 0 14.3 4.2c-2.3 0-3.86 1.4-3.86 3.97v2.2H7.8v3h2.62V21z" />
        </svg>
      )
    case 'medium':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <ellipse cx="7" cy="12" rx="5.5" ry="5.6" />
          <ellipse cx="16.4" cy="12" rx="2.8" ry="5.3" />
          <ellipse cx="21.3" cy="12" rx="1.1" ry="4.8" />
        </svg>
      )
    case 'f6s':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="Figtree, sans-serif" fill="currentColor">
            F6S
          </text>
        </svg>
      )
    case 'crunchbase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M11 8.4a3.8 3.8 0 1 0 0 7.2" strokeLinecap="round" />
          <path d="M14 6v12M14 12.2a3 3 0 1 1 0 .1" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}
