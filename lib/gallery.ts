/**
 * Genuine clinic photographs supplied by the client (26 Dec 2026). Files live in /public/clinic/
 * (resized .webp, EXIF/GPS stripped). The gallery section appears whenever this list is not empty.
 * Never add stock or AI images. One copy of each photo only: the client sent the treatment room twice.
 */
export type GalleryCategory = 'Clinic exterior' | 'Reception' | 'Consultation room' | 'Treatment room' | 'Exercise area' | 'Clinic interior'
export type GalleryPhoto = { src: string; alt: string; category: GalleryCategory; width: number; height: number; focus?: string }

export const gallery: GalleryPhoto[] = [
  { src: '/clinic/clinic-interior.webp', alt: 'Exercise area with an exercise ball and weights, and Dr. Anandharaj at his desk in the consultation room', category: 'Clinic interior', width: 1600, height: 1200, focus: '50% 55%' },
  { src: '/clinic/treatment-room.webp', alt: 'Treatment room with a treatment table and electrotherapy equipment', category: 'Treatment room', width: 1600, height: 1200, focus: '50% 70%' },
  { src: '/clinic/consultation-room.webp', alt: 'Dr. Anandharaj working at his desk in the consultation room, with a spine model on the table', category: 'Consultation room', width: 1200, height: 1600, focus: '50% 52%' },
  { src: '/clinic/exercise-area-entrance.webp', alt: 'Exercise area with artificial turf, resistance bands, an exercise ball and waiting chairs by the entrance', category: 'Exercise area', width: 1600, height: 1200, focus: '50% 60%' },
  { src: '/clinic/exercise-area.webp', alt: 'Exercise area with a wall mirror, finger ladder, weights and exercise mats', category: 'Exercise area', width: 1200, height: 1600, focus: '50% 62%' },
  { src: '/clinic/clinic-signboard.webp', alt: 'Regain Physiotherapy & Rehab signboard listing the clinic’s physiotherapy services', category: 'Clinic exterior', width: 1080, height: 744, focus: '50% 50%' },
]
