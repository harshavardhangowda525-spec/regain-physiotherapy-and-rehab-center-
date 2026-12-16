'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Site-wide micro-interactions, in one tiny client island:
 *  - scroll reveal for [data-reveal] (IntersectionObserver, no scroll listeners)
 *  - pointer spotlight on .svc (treatment cards) (CSS variables)
 *  - magnetic primary buttons on hover-capable devices
 * Content is fully visible without JS; everything respects prefers-reduced-motion.
 */
export function Interactions() {
  const pathname = usePathname()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'))
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  // Ambient loops (hero art, halo, ribbon) start once the page has loaded, so they never compete with first paint.
  useEffect(() => {
    const root = document.documentElement
    if (root.classList.contains('ready')) return
    let t = 0
    const go = () => { t = window.setTimeout(() => root.classList.add('ready'), 150) }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => { window.removeEventListener('load', go); window.clearTimeout(t) }
  }, [])

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      const t = e.target as Element
      const tile = t.closest?.('.svc') as HTMLElement | null
      const mag = t.closest?.('.magnetic') as HTMLElement | null
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (tile) {
          const r = tile.getBoundingClientRect()
          tile.style.setProperty('--px', `${e.clientX - r.left}px`)
          tile.style.setProperty('--py', `${e.clientY - r.top}px`)
        }
        if (mag) {
          const r = mag.getBoundingClientRect()
          mag.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 8}px`)
          mag.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 6}px`)
        }
      })
    }
    const onOut = (e: PointerEvent) => {
      const mag = (e.target as Element).closest?.('.magnetic') as HTMLElement | null
      if (mag && !mag.contains(e.relatedTarget as Node)) {
        mag.style.setProperty('--mx', '0px')
        mag.style.setProperty('--my', '0px')
      }
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerout', onOut, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
