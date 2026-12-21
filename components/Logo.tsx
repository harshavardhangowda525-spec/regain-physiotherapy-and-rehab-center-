import Image from 'next/image'
import Link from 'next/link'

/** The client's runner mark (transparent PNG with a white plate, see public/brand). */
export function LogoMark({ size = 50, priority = true }: { size?: number; priority?: boolean }) {
  return <Image className="logoMark" src="/brand/regain-logo-192.png" alt="" width={size} height={size} priority={priority} aria-hidden />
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
