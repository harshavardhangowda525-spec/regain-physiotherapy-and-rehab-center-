/** Bespoke line illustrations — used for a service until the clinic supplies a photo. Draw-in on reveal, move on hover. */
import type { Service } from '@/lib/services'

const o = (x: number, y: number) => ({ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box' as const })

function Spine() {
  const offsets = [-12, -5, 4, 11, 7, -2, -9]
  return (
    <g className="sa-spine">
      <line className="sa-dash" x1="160" y1="16" x2="160" y2="186" />
      <path className="sa-soft sa-draw" pathLength={100} d="M148 20 C 130 60, 186 90, 170 120 S 140 170, 150 190" />
      {offsets.map((x, i) => (
        <g key={i} className="v sa-move" style={{ transform: `translateX(${x}px)` }}>
          <rect className="sa-fill" x="136" y={22 + i * 23} width="48" height="15" rx="7" />
          <circle className="sa-accent" cx="160" cy={29.5 + i * 23} r="2.6" />
        </g>
      ))}
    </g>
  )
}

function Sprint() {
  return (
    <g>
      <path className="sa-dash" d="M20 176 C 100 176, 150 150, 300 150" />
      <path className="sa-dash" d="M20 190 C 110 190, 170 168, 300 168" />
      <path className="sa-stroke sa-draw" pathLength={100} d="M30 150 C 90 150, 130 86, 190 92 S 270 58, 300 38" />
      <g className="sa-runner sa-move">
        <line className="sa-soft" x1="130" y1="86" x2="158" y2="86" />
        <line className="sa-soft" x1="122" y1="98" x2="156" y2="98" />
        <line className="sa-soft" x1="134" y1="110" x2="160" y2="110" />
        <circle cx="180" cy="96" r="14" className="sa-fill" />
        <circle cx="180" cy="96" r="5" className="sa-accent" />
      </g>
    </g>
  )
}

function Shoulder() {
  return (
    <g>
      <path className="sa-dash" d="M140 100 L 220 60" />
      <path className="sa-stroke sa-draw" pathLength={100} d="M140 168 A68 68 0 0 0 203.9 123.3" />
      <path className="sa-stroke" d="M104 78 A40 40 0 0 1 172 72" />
      <g className="sa-arm sa-move" style={o(140, 100)}>
        <line x1="140" y1="100" x2="140" y2="176" stroke="#0a5f55" strokeWidth="16" strokeLinecap="round" />
      </g>
      <circle className="sa-fill" cx="140" cy="100" r="20" />
      <circle className="sa-accent" cx="140" cy="100" r="6" />
    </g>
  )
}

function Knee() {
  return (
    <g>
      <path className="sa-stroke sa-draw" pathLength={100} d="M170 176 A66 66 0 0 0 229.8 137.9" />
      <line x1="70" y1="62" x2="170" y2="110" stroke="#0a5f55" strokeWidth="18" strokeLinecap="round" />
      <g className="sa-limb sa-move" style={o(170, 110)}>
        <line x1="170" y1="110" x2="170" y2="184" stroke="#00786c" strokeWidth="16" strokeLinecap="round" />
      </g>
      <rect x="150" y="92" width="40" height="36" rx="12" fill="#ffffffb3" stroke="#00786c" strokeWidth="2.5" strokeDasharray="4 4" />
      <circle className="sa-fill" cx="170" cy="110" r="11" />
    </g>
  )
}

function Strength() {
  return (
    <g>
      <line className="sa-dash" x1="40" y1="176" x2="290" y2="176" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} className="sa-soft sa-draw" pathLength={100} x1={70 + i * 28} y1="176" x2={70 + i * 28} y2={150 - i * 18} strokeWidth="9" />
      ))}
      <g className="sa-lift sa-move">
        <line x1="170" y1="84" x2="290" y2="84" stroke="#0a5f55" strokeWidth="6" strokeLinecap="round" />
        <rect className="sa-fill" x="176" y="60" width="16" height="48" rx="5" />
        <rect className="sa-fill" x="268" y="60" width="16" height="48" rx="5" />
        <rect x="196" y="68" width="10" height="32" rx="4" fill="#00786c" />
        <rect x="254" y="68" width="10" height="32" rx="4" fill="#00786c" />
      </g>
    </g>
  )
}

function Stairs() {
  return (
    <g>
      <path className="sa-dash" d="M60 118 L 270 30" />
      <path className="sa-stroke sa-draw" pathLength={100} d="M30 176 H90 V146 H140 V116 H190 V86 H240 V56 H296" />
      <g className="sa-climber sa-move">
        <circle className="sa-fill" cx="62" cy="160" r="12" />
        <circle className="sa-accent" cx="62" cy="160" r="4.5" />
      </g>
    </g>
  )
}

function Home() {
  return (
    <g>
      <line className="sa-dash" x1="40" y1="176" x2="290" y2="176" />
      <path className="sa-stroke sa-draw" pathLength={100} d="M104 176 V102 L160 56 L216 102 V176" />
      <rect className="sa-fill" x="146" y="132" width="28" height="44" rx="6" />
      <g className="sa-lift sa-move">
        <path className="sa-accent" d="M160 92c-6-9-20-4-17 6 2 6 9 11 17 17 8-6 15-11 17-17 3-10-11-15-17-6z" />
      </g>
    </g>
  )
}

const ART = { spine: Spine, sprint: Sprint, shoulder: Shoulder, knee: Knee, strength: Strength, stairs: Stairs, home: Home }

export function ServiceArt({ art }: { art: Service['art'] }) {
  const Art = ART[art]
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden focusable={false}>
      <g opacity=".5">
        <circle cx="270" cy="40" r="60" fill="#fff" fillOpacity=".35" />
        <circle cx="40" cy="190" r="70" fill="#fff" fillOpacity=".25" />
      </g>
      <Art />
    </svg>
  )
}
