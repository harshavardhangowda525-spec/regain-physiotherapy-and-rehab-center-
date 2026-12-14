import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Manrope } from 'next/font/google'
import './globals.css'
import { ALLOW_INDEXING, SITE_URL, clinic } from '@/lib/site'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-serif', display: 'swap' })

const description =
  'Visit Regain Physiotherapy & Rehab in Parappana Agrahara, Bangalore. Consult Dr. Anandharaj for personalised physiotherapy and rehabilitation care. Enquire today.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Physiotherapy in Parappana Agrahara | Regain Physiotherapy & Rehab', template: '%s' },
  description,
  applicationName: clinic.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: clinic.name,
    title: 'Physiotherapy in Parappana Agrahara | Regain Physiotherapy & Rehab',
    description,
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#00786c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS availability so scroll-reveal never hides content for no-JS visitors or crawlers. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* The hero texture is the largest paint on mobile: fetch it with the HTML, not after the CSS. */}
        <link rel="preload" href="/grain.svg" as="image" type="image/svg+xml" fetchPriority="high" />
        <link rel="preload" href="/flow.svg" as="image" type="image/svg+xml" fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  )
}
