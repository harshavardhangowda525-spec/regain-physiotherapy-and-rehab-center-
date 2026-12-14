import Link from 'next/link'
import type { Metadata } from 'next'
import { ContactButtons } from '@/components/Sections'
import SiteLayout from './(site)/layout'

export const metadata: Metadata = { title: 'Page not found | Regain Physiotherapy & Rehab', robots: { index: false } }

export default function NotFound() {
  return (
    <SiteLayout>
    <section className="notFound blockpad textured flowLines">
      <div className="wrap">
        <div className="bigNum" aria-hidden>404</div>
        <h1 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)' }}>We couldn’t find that page</h1>
        <p className="lead" style={{ marginInline: 'auto' }}>The link may be outdated. You can return to the <Link className="link" href="/">homepage</Link>, browse <Link className="link" href="/treatments">treatments</Link> or contact the clinic.</p>
        <div style={{ display: 'flex', justifyContent: 'center' }}><ContactButtons loc="404" /></div>
      </div>
    </section>
    </SiteLayout>
  )
}
