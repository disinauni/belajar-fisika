import type { ReactNode } from 'react'
import { titikArah } from '../../lib/cermin-datar.js'
import type { Titik } from '../../lib/sinar.js'

/**
 * Busur derajat virtual M11-23 dengan DUA skala seperti busur sungguhan:
 * deret luar 0 → 180 mulai dari arah `nol`, deret dalam kebalikannya.
 * Garis tiap 1°, garis sedang tiap 5°, angka tiap 10°. `sorot` menyalakan
 * satu deret dan meredupkan yang lain (jembatan geo.G03: baca deret yang
 * mulai dari nol di garis acuan). `redupDari` meredupkan bagian busur di
 * balik cermin (derajat busur ≥ nilai itu).
 */
export interface BusurDuaSkalaCerminProps {
  readonly pusat: Titik
  readonly nol: number
  /** +1 = deret luar naik berlawanan jarum jam, −1 = searah jarum jam. */
  readonly putar: 1 | -1
  readonly r: number
  readonly ke: (p: Titik) => Titik
  readonly t: number
  readonly sorot?: 'luar' | 'dalam' | null
  readonly redupDari?: number
}

export function BusurDuaSkalaCermin({ pusat, nol, putar, r, ke, t, sorot = null, redupDari = 181 }: BusurDuaSkalaCerminProps) {
  const arahDer = (d: number) => nol + putar * d
  const busur: string[] = []
  for (let d = 0; d <= 180; d += 3) {
    const q = ke(titikArah(pusat, arahDer(d), r))
    busur.push(`${q.x},${q.y}`)
  }
  const garis: ReactNode[] = []
  for (let d = 0; d <= 180; d++) {
    const panjang = d % 10 === 0 ? r * 0.12 : d % 5 === 0 ? r * 0.08 : r * 0.045
    const a = ke(titikArah(pusat, arahDer(d), r))
    const b = ke(titikArah(pusat, arahDer(d), r - panjang))
    const op = d >= redupDari ? 0.25 : 0.85
    garis.push(<line key={d} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#cbd5e1" strokeOpacity={op} strokeWidth={t * (d % 10 === 0 ? 0.6 : 0.35)} />)
  }
  const angka: ReactNode[] = []
  for (let d = 0; d <= 180; d += 10) {
    const op = d >= redupDari ? 0.25 : 1
    const luar = ke(titikArah(pusat, arahDer(d), r * 1.09))
    const dalam = ke(titikArah(pusat, arahDer(d), r * 0.76))
    angka.push(
      <g key={d} opacity={op}>
        <text x={luar.x} y={luar.y} fontSize={t * 9} textAnchor="middle" dominantBaseline="central" fill={sorot === 'dalam' ? '#64748b' : '#f8fafc'} fontWeight={sorot === 'luar' ? 700 : 400}>
          {d}
        </text>
        <text x={dalam.x} y={dalam.y} fontSize={t * 7.5} textAnchor="middle" dominantBaseline="central" fill={sorot === 'luar' ? '#64748b' : '#bae6fd'} fontWeight={sorot === 'dalam' ? 700 : 400}>
          {180 - d}
        </text>
      </g>,
    )
  }
  const p = ke(pusat)
  const n0 = ke(titikArah(pusat, nol, r))
  const n1 = ke(titikArah(pusat, nol + 180, r))
  return (
    <g data-busur-derajat aria-hidden="true">
      <polyline points={busur.join(' ')} fill="#0ea5e9" fillOpacity={0.08} stroke="#7dd3fc" strokeOpacity={0.7} strokeWidth={t * 0.6} />
      <line x1={n0.x} y1={n0.y} x2={n1.x} y2={n1.y} stroke="#7dd3fc" strokeOpacity={0.5} strokeWidth={t * 0.5} />
      {garis}
      {angka}
      <circle cx={p.x} cy={p.y} r={t * 1.2} fill="#7dd3fc" />
    </g>
  )
}
