import { useId } from 'react'

// MOVANTA logo: a moving truck with yellow wheels and motion lines.
export function LogoMark({ size = 40, className = '' }) {
  const id = 'mvg' + useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1557E0" />
          <stop offset="1" stopColor="#0B2350" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${id})`} />
      {/* motion lines */}
      <path d="M5 19h6M7 24h5M5 29h6" stroke="#F9C22E" strokeWidth="2.6" strokeLinecap="round" />
      {/* cargo box */}
      <rect x="14" y="14" width="18" height="16" rx="2.5" fill="#fff" />
      {/* cab */}
      <path d="M32 18.5h5.2c.7 0 1.3.3 1.7.9l3 4.3c.2.3.3.7.3 1.1V30H32z" fill="#fff" />
      <path d="M34 20.5h3l2.4 3.5H34z" fill="#1557E0" />
      {/* wheels */}
      <circle cx="20" cy="32" r="4" fill="#F9C22E" stroke="#0B2350" strokeWidth="2.2" />
      <circle cx="36" cy="32" r="4" fill="#F9C22E" stroke="#0B2350" strokeWidth="2.2" />
    </svg>
  )
}

export default function Logo({ light = false, size = 38, tagline = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="leading-none">
        <span className={`block text-[22px] font-extrabold tracking-[0.06em] ${light ? 'text-white' : 'text-navy'}`}>
          MOVANT<span className="text-sun">A</span>
        </span>
        {tagline && (
          <span className={`block text-[11px] font-medium mt-1 ${light ? 'text-white/70' : 'text-ink-500'}`}>Move smarter. Grow faster.</span>
        )}
      </span>
    </span>
  )
}