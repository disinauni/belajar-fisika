import { titikArah } from '../../lib/cermin-datar.js'
import { BusurDuaSkalaCermin } from './BusurDuaSkalaCermin.js'
import { CerminArsir, GarisNormal, petaDunia, SinarNyata, WARNA, type Jendela } from './cermin-svg.js'

/**
 * Gambar statis #9 L3: busur Rina dipasang dengan garis nol di PERMUKAAN
 * cermin (bukan di normal). Sinar datang dari kiri atas, 62° dari
 * permukaan kiri: deret yang mulai 0 di kiri terbaca 62, deret lain 118.
 */
const JENDELA: Jendela = [-24, -4, 24, 22]

export function GambarBusurRina({ judul }: { readonly judul: string }) {
  const { ke, viewBox, lebar } = petaDunia(JENDELA)
  const t = lebar / 300
  const P = { x: 0, y: 0 }
  return (
    <svg role="img" aria-label={judul} viewBox={viewBox} className="mb-2 h-auto w-full max-w-md rounded-md bg-slate-900" data-busur-rina>
      <BusurDuaSkalaCermin pusat={P} nol={0} putar={1} r={15} ke={ke} t={t * 0.85} />
      <CerminArsir a={{ x: -22, y: 0 }} b={{ x: 22, y: 0 }} ke={ke} tebal={t} belakang={270} />
      <GarisNormal a={P} b={{ x: 0, y: 20 }} ke={ke} tebal={t} />
      <SinarNyata a={titikArah(P, 118, 22)} b={P} ke={ke} tebal={t} />
      <circle cx={ke(titikArah(P, 118, 15)).x} cy={ke(titikArah(P, 118, 15)).y} r={t * 2} fill={WARNA.sinar} />
    </svg>
  )
}
