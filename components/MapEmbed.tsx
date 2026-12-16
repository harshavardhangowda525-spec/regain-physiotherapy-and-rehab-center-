'use client'

import { useState } from 'react'
import { clinic, maps } from '@/lib/site'
import { MapPin, Navigation } from './Icons'

/**
 * Map card. Until the visitor asks for the live Google Map, it shows a stylised illustration
 * (not a real street layout, and no guessed coordinates) — so no third-party request is made
 * on page load. "Show live map" loads Google's embed by clinic name and address.
 */
export function MapEmbed() {
  const [show, setShow] = useState(false)
  return (
    <div className="mapCard">
      {show ? (
        <iframe title={`Map showing ${clinic.name}, ${clinic.locality}`} src={maps.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <>
          <svg className="mapArt" viewBox="0 0 700 460" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <rect width="700" height="460" fill="#e8f4ef" />
            <g fill="#d6ece4">
              <rect x="40" y="40" width="150" height="110" rx="14" /><rect x="230" y="30" width="200" height="90" rx="14" /><rect x="470" y="50" width="190" height="130" rx="14" />
              <rect x="30" y="210" width="170" height="150" rx="14" /><rect x="480" y="240" width="180" height="170" rx="14" /><rect x="240" y="300" width="190" height="120" rx="14" />
            </g>
            <g fill="#c7ebdc"><circle cx="370" cy="200" r="34" /><rect x="250" y="150" width="70" height="60" rx="12" /></g>
            <g stroke="#fff" strokeLinecap="round" fill="none">
              <path d="M0 185H700" strokeWidth="18" /><path d="M215 0V460" strokeWidth="14" /><path d="M455 0V460" strokeWidth="14" /><path d="M0 270C200 260 300 290 700 230" strokeWidth="10" />
            </g>
            <path className="mapRoute" d="M120 460C180 360 260 300 350 212" stroke="#00786c" strokeWidth="4" strokeDasharray="10 9" fill="none" />
          </svg>
          <span className="mapLabel">Illustration · tap “Show live map” for Google Maps</span>
          <div className="mapPin" aria-hidden><i className="r" /><span className="p"><MapPin size={26} /></span></div>
        </>
      )}
      <div className="mapInfo">
        <div>
          <b>{clinic.name}</b>
          <span>1st Main Road, Sai Sree Layout, {clinic.locality}</span>
        </div>
        <div className="btns">
          {!show && (
            <button className="btn glass sm" type="button" onClick={() => setShow(true)}>
              <MapPin size={17} /> Show live map
            </button>
          )}
          <a className="btn primary sm" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="map">
            <Navigation size={17} /> Get Directions
          </a>
        </div>
      </div>
    </div>
  )
}
