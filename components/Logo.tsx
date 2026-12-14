import Link from 'next/link'

export function LogoMark({ size = 50 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.04} viewBox="0 0 54 54" fill="currentColor" aria-hidden focusable={false}>
      <circle cx="29" cy="8" r="6" />
      <path d="M1 13Q19 13 27 24Q39 13 53 12C33 25 29 36 22 53Q23 25 1 13Z" />
      <path fill="#52c3a5" d="M2 23Q21 27 19 47Q14 33 2 23M30 48Q32 28 52 22Q39 33 30 48" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Regain Physiotherapy & Rehab — home">
      <LogoMark />
      <span>
        Regain<small>Physiotherapy &amp; Rehab</small>
      </span>
    </Link>
  )
}
