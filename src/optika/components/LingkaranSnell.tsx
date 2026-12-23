import { radian } from '../lib/sinar.js'
import { ruasSnell } from '../lib/lingkaran-snell.js'

/**
 * Overlay lingkaran Snell (F2) di atas batas udara (atas) / bahan (bawah).
 * Laser dari kiri atas ke titik datang; ruas a (atas) dan b (bawah) dari
 * titik potong ke normal. Angka disembunyikan sampai `tampilAngka`.
 * `R` dalam satuan dunia (cm layar); `skala` = px viewBox per cm.
 */
export interface LingkaranSnellProps {
  readonly theta1: number
  readonly n: number
  readonly R: number
  readonly skala?: number
  readonly tampilAngka: boolean
  readonly judul: string
  readonly labelA: string
  readonly labelB: string
  readonly labelAtas: string
  readonly labelBawah: string
  readonly labelNormal: string
  /** Format angka panjang (mis. "6,4 cm" atau "0,643"). */
  readonly fmtRuas: (x: number) => string
  /** Format sudut; tanpa ini busur derajat tidak diberi angka. */
  readonly fmtSudut?: (x: number) => string
}

export function LingkaranSnell({ theta1, n, R, skala = 1.6, tampilAngka, judul, labelA, labelB, labelAtas, labelBawah, labelNormal, fmtRuas, fmtSudut }: LingkaranSnellProps) {
  const W = 100
  const H = 84
  const P = { x: 50, y: 42 }
  const { a, b, theta2 } = ruasSnell(theta1, n, R)
  const r = R * skala
  const s1 = Math.sin(radian(theta1))
  const c1 = Math.cos(radian(theta1))
  const s2 = Math.sin(radian(theta2))
  const c2 = Math.cos(radian(theta2))
  const L = 70
  const datang = { x: P.x - L * s1, y: P.y - L * c1 }
  const bias = { x: P.x + L * s2, y: P.y + L * c2 }
  const tA = { x: P.x - r * s1, y: P.y - r * c1 }
  const tB = { x: P.x + r * s2, y: P.y + r * c2 }
  const busur = (rr: number, dari: number, ke: number, bawah: boolean) => {
    // Busur dari normal (sudut 0) sampai θ, di sisi kiri atas atau kanan bawah.
    const p0 = bawah ? { x: P.x, y: P.y + rr } : { x: P.x, y: P.y - rr }
    const t = radian(ke - dari)
    const p1 = bawah ? { x: P.x + rr * Math.sin(t), y: P.y + rr * Math.cos(t) } : { x: P.x - rr * Math.sin(t), y: P.y - rr * Math.cos(t) }
    return `M ${p0.x} ${p0.y} A ${rr} ${rr} 0 0 ${bawah ? 0 : 0} ${p1.x} ${p1.y}`
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={judul} className="h-auto w-full rounded-md bg-slate-900" data-lingkaran-snell data-theta1={theta1}>
      <defs>
        <clipPath id="klip-snell">
          <rect x={0} y={0} width={W} height={H} />
        </clipPath>
        <filter id="asap-snell" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={0.6} />
        </filter>
      </defs>
      <rect x={0} y={P.y} width={W} height={H - P.y} fill="#38bdf8" fillOpacity={0.22} />
      <line x1={0} y1={P.y} x2={W} y2={P.y} stroke="#7dd3fc" strokeOpacity={0.6} strokeWidth={0.3} />
      <text x={2} y={5} fontSize={3} fill="#e2e8f0">
        {labelAtas}
      </text>
      <text x={2} y={H - 2} fontSize={3} fill="#e0f2fe">
        {labelBawah}
      </text>
      <line x1={P.x} y1={2} x2={P.x} y2={H - 2} stroke="#e2e8f0" strokeOpacity={0.7} strokeWidth={0.3} strokeDasharray="1.4 1" />
      <text x={P.x + 1} y={5} fontSize={2.6} fill="#e2e8f0">
        {labelNormal}
      </text>
      <circle cx={P.x} cy={P.y} r={r} fill="none" stroke="#a78bfa" strokeWidth={0.4} data-jari={R} />
      <g clipPath="url(#klip-snell)">
        <line x1={datang.x} y1={datang.y} x2={P.x} y2={P.y} stroke="#fbbf24" strokeOpacity={0.45} strokeWidth={2} filter="url(#asap-snell)" />
        <line x1={P.x} y1={P.y} x2={bias.x} y2={bias.y} stroke="#fbbf24" strokeOpacity={0.45} strokeWidth={2} filter="url(#asap-snell)" />
        <line x1={datang.x} y1={datang.y} x2={P.x} y2={P.y} stroke="#fbbf24" strokeWidth={0.5} />
        <line x1={P.x} y1={P.y} x2={bias.x} y2={bias.y} stroke="#fbbf24" strokeWidth={0.5} />
      </g>
      {fmtSudut && theta1 > 0 && (
        <g>
          <path d={busur(7, 0, theta1, false)} fill="none" stroke="#fde68a" strokeWidth={0.3} />
          <path d={busur(7, 0, theta2, true)} fill="none" stroke="#fde68a" strokeWidth={0.3} />
          <text x={P.x - 3} y={P.y - 9} fontSize={2.6} fill="#fde68a" textAnchor="end" data-busur-1>
            {fmtSudut(theta1)}
          </text>
          {tampilAngka && (
            <text x={P.x + 3} y={P.y + 11} fontSize={2.6} fill="#fde68a" data-busur-2>
              {fmtSudut(theta2)}
            </text>
          )}
        </g>
      )}
      {/* ruas a dan b */}
      <line x1={tA.x} y1={tA.y} x2={P.x} y2={tA.y} stroke="#f472b6" strokeWidth={0.8} data-ruas="a" />
      <line x1={tB.x} y1={tB.y} x2={P.x} y2={tB.y} stroke="#34d399" strokeWidth={0.8} data-ruas="b" />
      <circle cx={tA.x} cy={tA.y} r={0.8} fill="#f472b6" />
      <circle cx={tB.x} cy={tB.y} r={0.8} fill="#34d399" />
      <text x={(tA.x + P.x) / 2} y={tA.y - 1.6} fontSize={3.6} textAnchor="middle" fill="#f9a8d4">
        {tampilAngka ? `${labelA} = ${fmtRuas(a)}` : labelA}
      </text>
      <text x={(tB.x + P.x) / 2} y={tB.y + 4.2} fontSize={3.6} textAnchor="middle" fill="#6ee7b7">
        {tampilAngka ? `${labelB} = ${fmtRuas(b)}` : labelB}
      </text>
    </svg>
  )
}
