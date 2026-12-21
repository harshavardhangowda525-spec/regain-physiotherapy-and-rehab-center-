import Image from 'next/image'
import type { Service } from '@/lib/services'
import { ServiceArt } from './ServiceArt'

/** The client's photo for a service, or the brand line illustration until one is supplied. */
export function ServiceVisual({ service, sizes, priority = false }: { service: Service; sizes: string; priority?: boolean }) {
  if (!service.photo) return <ServiceArt art={service.art} />
  const p = service.photo
  return <Image className="svcPhoto" src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} quality={78} />
}
