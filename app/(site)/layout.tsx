import { clinicSchema, websiteSchema } from '@/lib/schema'
import { Header } from '@/components/Header'
import { TopBar } from '@/components/Live'
import { Footer } from '@/components/Footer'
import { ActionBar } from '@/components/ActionBar'
import { Consent } from '@/components/Consent'
import { Interactions } from '@/components/Interactions'
import { JsonLd } from '@/components/JsonLd'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={clinicSchema()} />
      <JsonLd data={websiteSchema()} />
      <a className="skip" href="#main">Skip to main content</a>
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <ActionBar />
      <Consent />
      <Interactions />
    </>
  )
}
