import type { Titik } from '../lib/sinar.js'

/**
 * Lilin di koordinat dunia (y ke atas), alas di sumbu, UJUNG NYALA tepat di
 * (x, tinggi) — titik sumber kipas sinar. `skala` negatif menggambar
 * bayangan terbalik (dipakai inset/bayangan nyata). Untuk lapisan MejaOptik.
 */
export interface BendaLilinProps {
  readonly ke: (p: Titik) => Titik
  readonly x: number
  readonly tinggi: number
  readonly skala?: number
  readonly opacity?: number
  readonly putus?: boolean
  readonly label?: string
  readonly ukuranHuruf?: number
}

export function BendaLilin({ ke, x, tinggi, skala = 1, opacity = 1, putus = false, label, ukuranHuruf = 1.2 }: BendaLilinProps) {
  const t = tinggi * skala
  const nyala = Math.min(Math.abs(t) * 0.33, 1.4) * Math.sign(t || 1)
  const lebar = Math.max(Math.abs(t) * 0.14, 0.25)
  const alas = ke({ x, y: 0 })
  const atasBadan = ke({ x, y: t - nyala })
  const ujung = ke({ x, y: t })
  const tengahNyala = ke({ x, y: t - nyala * 0.45 })
  const lebarNyala = lebar * 0.75
  const garis = putus ? { strokeDasharray: `${lebar * 0.6} ${lebar * 0.4}` } : {}
  return (
    <g opacity={opacity} data-lilin={skala === 1 ? 'benda' : 'bayangan'}>
      <rect
        x={alas.x - lebar / 2}
        y={Math.min(alas.y, atasBadan.y)}
        width={lebar}
        height={Math.abs(alas.y - atasBadan.y)}
        fill={putus ? 'none' : '#f8fafc'}
        stroke="#cbd5e1"
        strokeWidth={lebar * 0.12}
        {...garis}
      />
      <path
        d={`M ${ujung.x} ${ujung.y} Q ${tengahNyala.x + lebarNyala} ${tengahNyala.y} ${atasBadan.x} ${atasBadan.y} Q ${tengahNyala.x - lebarNyala} ${tengahNyala.y} ${ujung.x} ${ujung.y} Z`}
        fill={putus ? 'none' : '#fb923c'}
        stroke="#fbbf24"
        strokeWidth={lebar * 0.12}
        style={putus ? undefined : { filter: `drop-shadow(0 0 ${lebar * 0.8}px #f59e0b)` }}
        {...garis}
      />
      {label && (
        <text x={alas.x} y={alas.y + ukuranHuruf * 1.2} fontSize={ukuranHuruf} fill="#cbd5e1" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  )
}
