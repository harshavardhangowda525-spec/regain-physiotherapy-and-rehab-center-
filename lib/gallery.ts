/**
 * Genuine clinic photographs supplied by the client.
 * Add optimised .webp/.avif files to /public/clinic/ and list them here — the gallery
 * section appears automatically once at least one photo exists. Never add stock images.
 */
export type GalleryCategory = 'Clinic exterior' | 'Reception' | 'Consultation room' | 'Treatment area' | 'Rehabilitation equipment' | 'Clinic interior'
export type GalleryPhoto = { src: string; alt: string; category: GalleryCategory; width: number; height: number }

export const gallery: GalleryPhoto[] = [
  // { src: '/clinic/exterior.webp', alt: 'Entrance of Regain Physiotherapy & Rehab on 1st Main Road, Sai Sree Layout', category: 'Clinic exterior', width: 1600, height: 1067 },
]
