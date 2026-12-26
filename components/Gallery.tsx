'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { GalleryPhoto } from '@/lib/gallery'
import { ChevronLeft, ChevronRight, Close } from './Icons'

/** Responsive clinic gallery with an accessible lightbox: keyboard arrows, swipe, tap-to-zoom. */
export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(false)
  const touchX = useRef<number | null>(null)
  const go = (d: number) => {
    setZoom(false)
    setI((x) => (x + d + photos.length) % photos.length)
  }

  useEffect(() => {
    const d = ref.current
    const onKey = (e: KeyboardEvent) => {
      if (!d?.open) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos.length])

  const p = photos[i]
  return (
    <>
      <div className="galleryGrid">
        {photos.map((ph, n) => (
          <button key={ph.src} onClick={() => { setI(n); setZoom(false); ref.current?.showModal() }} aria-label={`Open photo: ${ph.alt}`} data-reveal>
            <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 760px) 50vw, 33vw" style={{ objectFit: 'cover', objectPosition: ph.focus || '50% 50%' }} />
            <figcaption>{ph.category}</figcaption>
          </button>
        ))}
      </div>
      <dialog ref={ref} className="lightbox" aria-label="Clinic photo viewer" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        {p && (
          <figure
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
              touchX.current = null
            }}
          >
            <Image src={p.src} alt={p.alt} width={p.width} height={p.height} className={zoom ? 'zoomed' : ''} onClick={() => setZoom((z) => !z)} sizes="96vw" />
            <figcaption>{p.category} — {p.alt} ({i + 1}/{photos.length})</figcaption>
            <button className="roundBtn prev" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft /></button>
            <button className="roundBtn next" onClick={() => go(1)} aria-label="Next photo"><ChevronRight /></button>
            <button className="roundBtn dismiss" onClick={() => ref.current?.close()} aria-label="Close"><Close /></button>
          </figure>
        )}
      </dialog>
    </>
  )
}
