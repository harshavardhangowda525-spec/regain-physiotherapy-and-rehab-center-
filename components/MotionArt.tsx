/**
 * Hero motion composition — an articulated joint moving through its range of motion,
 * set inside a goniometer-style dial. Pure SVG + CSS keyframes (transform / stroke-dashoffset
 * only), so it is GPU-friendly, has no JS cost and stops entirely under reduced motion.
 */
const ticks = Array.from({ length: 36 }, (_, i) => i * 10)

export function MotionArt() {
  return (
    <svg className="motionArt" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden focusable={false}>
      <defs>
        <linearGradient id="ma-thigh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d8a7b" />
          <stop offset="1" stopColor="#0a3735" />
        </linearGradient>
        <linearGradient id="ma-shank" gradientUnits="userSpaceOnUse" x1="300" y1="300" x2="300" y2="470">
          <stop offset="0" stopColor="#17a690" />
          <stop offset="1" stopColor="#00695f" />
        </linearGradient>
        <linearGradient id="ma-arc" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".2" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <radialGradient id="ma-glow">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".6" stopColor="#fff" stopOpacity=".25" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="300" cy="300" r="250" fill="url(#ma-glow)" />

      {/* Flowing contour lines */}
      <g fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth="1.4">
        <path className="ma-flow" d="M-20 470 C 120 520, 220 430, 330 470 S 520 560, 640 470" />
        <path className="ma-flow" d="M-20 500 C 140 560, 240 460, 350 500 S 520 590, 640 500" style={{ animationDuration: '18s' }} />
        <path className="ma-flow" d="M-20 120 C 120 60, 260 150, 380 100 S 560 40, 640 90" strokeOpacity=".35" style={{ animationDuration: '22s' }} />
      </g>

      {/* Outer orbit */}
      <g className="ma-orbit rev">
        <circle cx="300" cy="300" r="238" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="1.5" strokeDasharray="2 10" />
        <circle cx="300" cy="62" r="6" fill="#fff" />
        <circle cx="538" cy="300" r="4" fill="#fff" fillOpacity=".8" />
      </g>

      {/* Goniometer dial */}
      <g className="ma-orbit">
        <circle cx="300" cy="300" r="190" fill="none" stroke="#0a5f55" strokeOpacity=".18" strokeWidth="1.2" />
        {ticks.map((a) => {
          const major = a % 30 === 0
          const r1 = major ? 172 : 180
          const rad = (a * Math.PI) / 180
          return (
            <line
              key={a}
              x1={300 + r1 * Math.cos(rad)}
              y1={300 + r1 * Math.sin(rad)}
              x2={300 + 190 * Math.cos(rad)}
              y2={300 + 190 * Math.sin(rad)}
              stroke="#0a5f55"
              strokeOpacity={major ? 0.45 : 0.22}
              strokeWidth={major ? 2 : 1.2}
              strokeLinecap="round"
            />
          )
        })}
      </g>
      <circle cx="300" cy="300" r="122" fill="#ffffff" fillOpacity=".35" stroke="#ffffff" strokeOpacity=".9" />

      {/* Range-of-motion: ghost range + live trail */}
      <path d="M300 450 A150 150 0 0 0 439.08 356.19" fill="none" stroke="#ffffff" strokeOpacity=".5" strokeWidth="10" strokeLinecap="round" strokeDasharray="1 14" />
      <path className="ma-trail" pathLength={100} d="M300 450 A150 150 0 0 0 439.08 356.19" fill="none" stroke="url(#ma-arc)" strokeWidth="10" strokeLinecap="round" />

      {/* Ghost of the extended limb position */}
      <g transform="rotate(-68 300 300)" opacity=".35">
        <line x1="300" y1="300" x2="300" y2="468" stroke="#ffffff" strokeWidth="28" strokeLinecap="round" strokeDasharray="2 9" />
      </g>

      {/* Thigh (fixed) */}
      <line x1="118" y1="232" x2="300" y2="300" stroke="url(#ma-thigh)" strokeWidth="36" strokeLinecap="round" />
      <circle cx="118" cy="232" r="15" fill="#fff" stroke="#0a5f55" strokeWidth="4" />

      {/* Shank (moves through the range) */}
      <g className="ma-limb">
        <line x1="300" y1="300" x2="300" y2="468" stroke="url(#ma-shank)" strokeWidth="30" strokeLinecap="round" />
        <path d="M300 468 L350 478" stroke="#00695f" strokeWidth="22" strokeLinecap="round" />
      </g>

      {/* Joint + pulse */}
      <circle className="ma-pulse" cx="300" cy="300" r="26" fill="none" stroke="#08a48f" strokeWidth="2" />
      <circle className="ma-pulse d2" cx="300" cy="300" r="26" fill="none" stroke="#08a48f" strokeWidth="2" />
      <circle cx="300" cy="300" r="27" fill="#fff" stroke="#00786c" strokeWidth="6" />
      <circle cx="300" cy="300" r="8" fill="#00786c" />

      {/* Floating care marks */}
      <g fill="#ffffff" fillOpacity=".85">
        <path className="ma-float" d="M118 108h8v-8h6v8h8v6h-8v8h-6v-8h-8z" />
        <path className="ma-float d2" d="M486 150h6v-6h5v6h6v5h-6v6h-5v-6h-6z" />
        <path className="ma-float d3" d="M470 520h8v-8h6v8h8v6h-8v8h-6v-8h-8z" fillOpacity=".6" />
      </g>
    </svg>
  )
}
