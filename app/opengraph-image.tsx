import { ImageResponse } from 'next/og'

export const alt = 'Regain Physiotherapy & Rehab — Expert physiotherapy in Parappana Agrahara, Bangalore'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(119deg, #f4fcf7 0%, #e2f7ef 55%, #aaebe1 100%)', color: '#0a3735', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="76" height="78" viewBox="0 0 54 54" fill="#00786c">
            <circle cx="29" cy="8" r="6" />
            <path d="M1 13Q19 13 27 24Q39 13 53 12C33 25 29 36 22 53Q23 25 1 13Z" />
            <path fill="#52c3a5" d="M2 23Q21 27 19 47Q14 33 2 23M30 48Q32 28 52 22Q39 33 30 48" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 52, fontWeight: 800, color: '#00786c', letterSpacing: -2 }}>Regain</span>
            <span style={{ fontSize: 22, fontWeight: 700 }}>Physiotherapy &amp; Rehab</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>Expert Physiotherapy in</span>
          <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, color: '#00786c' }}>Parappana Agrahara, Bangalore</span>
        </div>
        <div style={{ display: 'flex', gap: 28, fontSize: 28, fontWeight: 600, color: '#24524d' }}>
          <span>Dr. Anandharaj, BPT</span>
          <span>·</span>
          <span>8:00 AM – 10:00 PM</span>
          <span>·</span>
          <span>+91 97896 01588</span>
        </div>
      </div>
    ),
    size,
  )
}
