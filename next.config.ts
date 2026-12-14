import type { NextConfig } from 'next'

const csp = [
  "default-src 'self'",
  // Next.js emits small inline bootstrap scripts for static pages; GA4 loads from Google Tag Manager.
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  // Google Maps embed (loaded only when the visitor taps "Show map").
  'frame-src https://www.google.com https://maps.google.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    const headers: { source: string; headers: { key: string; value: string }[] }[] = [
      { source: '/:path*', headers: securityHeaders },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }, { key: 'Cache-Control', value: 'no-store' }] },
    ]
    if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'true') {
      headers.push({ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] })
    }
    return headers
  },
  async redirects() {
    return [
      // Old .html URLs from the previous static build → clean URLs.
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(about|appointment|contact|faqs|first-visit|privacy|treatments).html', destination: '/:page', permanent: true },
      { source: '/treatments/:slug.html', destination: '/treatments/:slug', permanent: true },
    ]
  },
}

export default nextConfig
