'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Service } from '@/lib/services'
import { track } from '@/lib/analytics'
import { whatsappHref } from '@/lib/site'
import { ServiceArt } from './ServiceArt'
import { Activity, Arrow, Calendar, ChevronLeft, ChevronRight, Close, Plus, WhatsApp } from './Icons'

/**
 * Premium service cards. Selecting a card opens a lightweight, accessible <dialog>
 * (native focus trapping, Esc to close, focus restored on close). Every card also links
 * to its dedicated, indexable service page — the modal is never the only route to content.
 */
export function ServiceGrid({ services }: { services: Service[] }) {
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
      <div className="tileGrid">
        {services.map((s, i) => (
          <article className="tile" key={s.slug} data-reveal style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
            <button className="tileHit" aria-haspopup="dialog" aria-label={`Quick view: ${s.name}`} onClick={(e) => open(i, e.currentTarget)} />
            <span className="tileArt">
              <ServiceArt art={s.art} />
              <span className="disc"><Activity size={20} /></span>
              <span className="tileNum" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
            </span>
            <h3 className="tileTitle">{s.name}</h3>
            <span className="tileCopy">{s.summary}</span>
            <span className="tileFoot">
              <span className="readMore" aria-hidden>
                Quick view <span className="plus"><Plus size={18} /></span>
              </span>
              <Link className="tileLink" href={`/treatments/${s.slug}`}>
                Full guide<span className="sr-only">: {s.name}</span>
              </Link>
            </span>
          </article>
        ))}
      </div>

      <dialog ref={dialog} className="guideModal" aria-labelledby="guide-title">
        {current && (
          <div className="modalFrame">
            <button className="roundBtn dismiss" onClick={close} aria-label="Close">
              <Close />
            </button>
            <div className="modalBody">
              <div className="modalArt" aria-hidden>
                <ServiceArt art={current.art} />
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
                <a className="btn secondary" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="service_modal" data-service={current.slug}>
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
