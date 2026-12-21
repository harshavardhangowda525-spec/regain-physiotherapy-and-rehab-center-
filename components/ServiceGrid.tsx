'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Service } from '@/lib/services'
import { track } from '@/lib/analytics'
import { whatsappHref } from '@/lib/site'
import { ServiceVisual } from './ServiceVisual'
import { Arrow, Calendar, ChevronLeft, ChevronRight, Close, Plus, WhatsApp } from './Icons'

/**
 * Treatment cards in a bento grid. Selecting a card opens a lightweight, accessible <dialog>
 * (native focus trapping, Esc to close, focus restored on close). Every card also links
 * to its dedicated, indexable service page — the modal is never the only route to content.
 */
export function ServiceGrid({ services, cta }: { services: Service[]; cta?: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : services[index]

  const open = useCallback(
    (i: number, el: HTMLElement) => {
      opener.current = el
      setIndex(i)
      dialog.current?.showModal()
      track('service_view', { service: services[i].slug, view_type: 'modal' })
    },
    [services],
  )

  const close = () => dialog.current?.close()

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    const onClose = () => {
      setIndex(null)
      opener.current?.focus()
    }
    // Click on the backdrop closes the dialog.
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close()
    }
    d.addEventListener('close', onClose)
    d.addEventListener('click', onClick)
    return () => {
      d.removeEventListener('close', onClose)
      d.removeEventListener('click', onClick)
    }
  }, [])

  const step = (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + services.length) % services.length))

  return (
    <>
      <div className="bento">
        {services.map((s, i) => {
          // Bento rhythm for nine cards in four columns: three rows of [1 + 2 + 1], [1 + 1 + 2], [1 + 2 + 1].
          // Wide cards are the ones whose photos are large enough to fill them.
          const pos = i % 9
          const wide = pos === 1 || pos === 5 || pos === 7
          const dark = pos === 3 || pos === 8
          const last = i === services.length - 1 && services.length % 2 === 1
          const cls = `svc${wide ? ' wide' : ''}${dark ? ' dark' : ''}${last ? ' lastOdd' : ''}${s.photo ? ' hasPhoto' : ''}`
          return (
            <article className={cls} key={s.slug} data-reveal style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
              <button className="tileHit" aria-haspopup="dialog" aria-label={`Quick view: ${s.name}`} onClick={(e) => open(i, e.currentTarget)} />
              <span className={`art${s.photo ? ' photo' : ''}`}><ServiceVisual service={s} sizes={wide ? '(max-width: 760px) 92vw, (max-width: 1180px) 92vw, 600px' : '(max-width: 760px) 92vw, (max-width: 1180px) 46vw, 300px'} /></span>
              <span className="no" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <span className="acts">
                <span className="qv" aria-hidden>
                  <span className="plus"><Plus size={16} /></span> Quick view
                </span>
                <span style={{ display: 'flex', gap: 16 }}>
                  <Link className="dt" href={`/treatments/${s.slug}`}>
                    Details<span className="sr-only">: {s.name}</span>
                  </Link>
                  <Link className="bk" href={`/appointment?service=${s.slug}`} data-track="appointment_cta_click" data-loc="service_card" data-service={s.slug}>
                    Book<span className="sr-only"> {s.name}</span> <Arrow size={16} />
                  </Link>
                </span>
              </span>
            </article>
          )
        })}
        {cta}
      </div>

      <dialog ref={dialog} className="guideModal" aria-labelledby="guide-title">
        {current && (
          <div className="modalFrame">
            <button className="roundBtn dismiss" onClick={close} aria-label="Close">
              <Close />
            </button>
            <div className="modalBody">
              <div className={`modalArt${current.photo ? ' photo' : ''}`} aria-hidden>
                <ServiceVisual service={current} sizes="(max-width: 760px) 100vw, 420px" />
              </div>
              <div className="reading">
                <div className="kicker">Treatment overview</div>
                <h2 id="guide-title">{current.name}</h2>
                <p>{current.intro}</p>
                <h3>Commonly addressed</h3>
                <ul className="checkList">
                  {current.conditions.slice(0, 4).map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <p className="note" style={{ marginTop: 14 }}>
                  Every plan is personalised after assessment. Please confirm availability and suitability with the clinic.
                </p>
                <Link className="link" href={`/treatments/${current.slug}`} onClick={close} style={{ display: 'inline-flex', gap: 6, alignItems: 'center', marginTop: 14 }}>
                  Learn more about {current.name.toLowerCase()} <Arrow size={16} />
                </Link>
              </div>
            </div>
            <div className="modalBar">
              <div className="modalActions">
                <Link className="btn primary" href={`/appointment?service=${current.slug}`} data-track="appointment_cta_click" data-loc="service_modal" data-service={current.slug} onClick={close}>
                  <Calendar size={18} /> Book an Appointment
                </Link>
                <a className="btn glass" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="service_modal" data-service={current.slug}>
                  <WhatsApp size={18} /> WhatsApp
                </a>
              </div>
              <div className="pager">
                <button className="roundBtn" onClick={() => step(-1)} aria-label="Previous treatment">
                  <ChevronLeft />
                </button>
                <span aria-live="polite">
                  {index! + 1} / {services.length}
                </span>
                <button className="roundBtn" onClick={() => step(1)} aria-label="Next treatment">
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
