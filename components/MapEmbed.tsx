'use client'

import { useState } from 'react'
import { clinic, maps } from '@/lib/site'
import { MapPin, Navigation } from './Icons'

/** Click-to-load Google Map: no third-party request until the visitor asks for it. */
export function MapEmbed() {
  const [show, setShow] = useState(false)
  return (
    <div className="mapBox">
      {show ? (
        <iframe title={`Map showing ${clinic.name}, ${clinic.locality}`} src={maps.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="mapPlaceholder">
          <div>
            <div className="mapPin"><MapPin size={30} /></div>
            <p style={{ fontWeight: 700, color: 'var(--ink)' }}>{clinic.name}</p>
            <p style={{ maxWidth: 360, margin: '4px auto 16px' }}>{clinic.fullAddress}</p>
            <div className="btnRow" style={{ justifyContent: 'center', marginTop: 0 }}>
              <button className="btn secondary sm" onClick={() => setShow(true)}>
                <MapPin size={17} /> Show map
              </button>
              <a className="btn primary sm" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="map">
                <Navigation size={17} /> Get Directions
              </a>
            </div>
            <p className="note" style={{ marginTop: 12 }}>Loading the map connects to Google.</p>
          </div>
        </div>
      )}
    </div>
  )
}
