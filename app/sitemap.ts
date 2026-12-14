import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { services } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })
  return [
    page('/', 1, 'weekly'),
    page('/appointment', 0.9),
    page('/treatments', 0.9),
    ...services.map((s) => page(`/treatments/${s.slug}`, 0.8)),
    page('/dr-anandharaj', 0.7),
    page('/about', 0.6),
    page('/contact', 0.8),
    page('/faqs', 0.5),
    page('/first-visit', 0.4),
    page('/privacy', 0.2, 'yearly'),
  ]
}
