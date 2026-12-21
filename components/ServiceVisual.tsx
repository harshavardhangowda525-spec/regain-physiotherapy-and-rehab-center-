import Image from 'next/image'
import type { Service } from '@/lib/services'
import { ServiceArt } from './ServiceArt'

/**
 * The client's photo for a service, or the brand line illustration until one is supplied.
 * Every frame is the same 3:2 shape; each photo carries its own focus point so faces and the
 * treated area stay in view, and charts use `contain` so nothing is cut off.
 */
export function ServiceVisual({ service, sizes, priority = false }: { service: Service; sizes: string; priority?: boolean }) {
  if (!service.photo) return <ServiceArt art={service.art} />
  const p = service.photo
  return (
    <Image
      className={`svcPhoto${p.fit === 'contain' ? ' contain' : ''}`}
      src={p.src}
      alt={p.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={80}
      style={{ objectFit: p.fit || 'cover', objectPosition: p.focus || '50% 50%' }}
    />
  )
}
