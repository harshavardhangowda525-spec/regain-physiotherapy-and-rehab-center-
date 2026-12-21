import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Regain Physiotherapy & Rehab — Expert physiotherapy in Parappana Agrahara, Bangalore'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OgImage() {
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), 'public/brand/regain-logo-192.png'))).toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(119deg, #f4fcf7 0%, #e2f7ef 55%, #aaebe1 100%)', color: '#0a3735', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <img src={logo} width={92} height={92} alt="" />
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
          <span>Free physiotherapy consultation</span>
          <span>·</span>
          <span>Dr. Anandharaj, BPT</span>
          <span>·</span>
          <span>8:00 AM – 10:00 PM</span>
        </div>
      </div>
    ),
    size,
  )
}
