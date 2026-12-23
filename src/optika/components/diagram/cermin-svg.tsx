import { useCallback, useRef, type PointerEvent as PE, type ReactNode, type RefObject } from 'react'
import { arahKe, titikArah } from '../../lib/cermin-datar.js'
import type { Titik } from '../../lib/sinar.js'

/**
 * Potongan SVG bersama untuk peraga dan diagram Unit 2 (cermin & sudut).
 * Token visual tunggal 06 §0.1 butir 8: sinar nyata = garis penuh
 * kuning-jingga; perpanjangan maya = putus-putus ungu (POLA garis ikut
 * membawa makna, bukan warna saja); normal = titik-strip abu.
 *
 * Panggung selalu gelap (seperti MejaOptik) di kedua tema: berkas cahaya
 * paling terbaca di latar gelap, dan kontrasnya tidak berubah antar tema.
 */
export const WARNA = {
  sinar: '#fbbf24',
  maya: '#c4b5fd',
  normal: '#94a3b8',
  cermin: '#e2e8f0',
  arsir: '#64748b',
  benar: '#34d399',
  meleset: '#fb923c',
  teks: '#e2e8f0',
  redup: '#94a3b8',
} as const

export type Jendela = readonly [number, number, number, number]

/** Peta dunia (cm, y ke atas) → SVG (y ke bawah). */
export function petaDunia(jendela: Jendela) {
  const [x0, y0, x1, y1] = jendela
  const ke = (p: Titik): Titik => ({ x: p.x - x0, y: y1 - p.y })
  const dari = (p: Titik): Titik => ({ x: p.x + x0, y: y1 - p.y })
  return { ke, dari, lebar: x1 - x0, tinggi: y1 - y0, viewBox: `0 0 ${x1 - x0} ${y1 - y0}` }
}

/**
 * Seret di SVG: mengubah posisi penunjuk menjadi koordinat dunia. Hanya
 * pegangan seret yang memakai `touch-action: none` (06 §0.1 butir 7);
 * kanvas lain tetap bisa digulir di HP.
 */
export function useSeretDunia(svgRef: RefObject<SVGSVGElement | null>, jendela: Jendela, onPindah: (p: Titik) => void, onLepas?: () => void) {
  const aktif = useRef(false)
  const peta = petaDunia(jendela)
  const keDunia = useCallback(
    (e: PE<Element>): Titik | null => {
      const svg = svgRef.current
      if (!svg) return null
      const ctm = svg.getScreenCTM()
      if (!ctm) return null
      const pt = svg.createSVGPoint()
      pt.x = e.clientX
      pt.y = e.clientY
      const q = pt.matrixTransform(ctm.inverse())
      return peta.dari({ x: q.x, y: q.y })
    },
    [svgRef, jendela[0], jendela[3]],
  )
  return {
    onPointerDown: (e: PE<Element>) => {
      aktif.current = true
      ;(e.currentTarget as Element).setPointerCapture?.(e.pointerId)
      const p = keDunia(e)
      if (p) onPindah(p)
    },
    onPointerMove: (e: PE<Element>) => {
      if (!aktif.current) return
      const p = keDunia(e)
      if (p) onPindah(p)
    },
    onPointerUp: () => {
      if (aktif.current) onLepas?.()
      aktif.current = false
    },
    onPointerCancel: () => {
      aktif.current = false
    },
  }
}

interface GarisProps {
  readonly a: Titik
  readonly b: Titik
  readonly ke: (p: Titik) => Titik
  readonly tebal: number
}

export function GarisNormal({ a, b, ke, tebal, ...rest }: GarisProps & { readonly 'data-normal'?: boolean }) {
  const p = ke(a)
  const q = ke(b)
  return <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={WARNA.normal} strokeWidth={tebal * 0.7} strokeDasharray={`${tebal * 6} ${tebal * 2.5} ${tebal * 1.2} ${tebal * 2.5}`} {...rest} />
}

/** Sinar nyata dengan panah arah di tengah ruas. */
export function SinarNyata({ a, b, ke, tebal, warna = WARNA.sinar, panah = true, redup = false }: GarisProps & { readonly warna?: string; readonly panah?: boolean; readonly redup?: boolean }) {
  const p = ke(a)
  const q = ke(b)
  const arah = Math.atan2(q.y - p.y, q.x - p.x)
  const m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }
  const u = tebal * 3.2
  const kepala = [
    { x: m.x + Math.cos(arah) * u, y: m.y + Math.sin(arah) * u },
    { x: m.x + Math.cos(arah + 2.5) * u, y: m.y + Math.sin(arah + 2.5) * u },
    { x: m.x + Math.cos(arah - 2.5) * u, y: m.y + Math.sin(arah - 2.5) * u },
  ]
  return (
    <g data-garis="nyata" opacity={redup ? 0.45 : 1}>
      <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={warna} strokeWidth={tebal * 1.2} strokeLinecap="round" />
      {panah && <polygon points={kepala.map((k) => `${k.x},${k.y}`).join(' ')} fill={warna} />}
    </g>
  )
}

export function SinarMaya({ a, b, ke, tebal, warna = WARNA.maya }: GarisProps & { readonly warna?: string }) {
  const p = ke(a)
  const q = ke(b)
  return <line data-garis="maya" x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={warna} strokeWidth={tebal * 1.1} strokeDasharray={`${tebal * 6} ${tebal * 4}`} strokeLinecap="round" />
}

/** Cermin datar: garis terang + arsir di sisi belakang (sisi `belakang` = arah derajat). */
export function CerminArsir({ a, b, ke, tebal, belakang, dataAttr }: GarisProps & { readonly belakang: number; readonly dataAttr?: string }) {
  const p = ke(a)
  const q = ke(b)
  const panjang = Math.hypot(q.x - p.x, q.y - p.y)
  const n = Math.max(3, Math.floor(panjang / (tebal * 7)))
  const arsir: ReactNode[] = []
  const arahCermin = arahKe(a, b)
  for (let k = 0; k <= n; k++) {
    const t = k / n
    const s = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    const lebarArsir = Math.hypot(b.x - a.x, b.y - a.y) / 300 * 9
    const e = titikArah(titikArah(s, belakang, lebarArsir), arahCermin + 180, lebarArsir * 0.8)
    const s2 = ke(s)
    const e2 = ke(e)
    arsir.push(<line key={k} x1={s2.x} y1={s2.y} x2={e2.x} y2={e2.y} stroke={WARNA.arsir} strokeWidth={tebal * 0.5} />)
  }
  return (
    <g data-elemen={dataAttr ?? 'cermin'}>
      {arsir}
      <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={WARNA.cermin} strokeWidth={tebal * 2.2} strokeLinecap="round" />
    </g>
  )
}

/** Busur sudut kecil di titik pusat dari arah a1 ke a2 (derajat, berlawanan jarum jam). */
export function BusurSudut({ pusat, dari, ke: sampai, r, peta, tebal, warna, label, labelR }: {
  readonly pusat: Titik
  readonly dari: number
  readonly ke: number
  readonly r: number
  readonly peta: (p: Titik) => Titik
  readonly tebal: number
  readonly warna: string
  readonly label?: string
  readonly labelR?: number
}) {
  let akhir = sampai
  while (akhir < dari) akhir += 360
  const titikBusur: string[] = []
  for (let d = dari; d <= akhir + 1e-9; d += Math.max(1, (akhir - dari) / 24)) {
    const t = peta(titikArah(pusat, d, r))
    titikBusur.push(`${t.x},${t.y}`)
  }
  const tengah = peta(titikArah(pusat, (dari + akhir) / 2, labelR ?? r * 1.45))
  return (
    <g>
      <polyline points={titikBusur.join(' ')} fill="none" stroke={warna} strokeWidth={tebal * 0.9} />
      {label && (
        <text x={tengah.x} y={tengah.y} fill={warna} fontSize={tebal * 11} fontWeight={700} textAnchor="middle" dominantBaseline="central">
          {label}
        </text>
      )}
    </g>
  )
}

/** Kelas tombol kenop bundar ≥44 px (target sentuh). */
export const KELAS_KENOP =
  'inline-flex h-11 min-w-11 items-center justify-center rounded-full border-2 border-indigo-300 bg-white px-3 text-sm font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'

export const KELAS_PILIH = (aktif: boolean) =>
  `inline-flex min-h-11 items-center justify-center rounded-full border-2 px-3 text-sm font-medium ${
    aktif
      ? 'border-indigo-600 bg-indigo-600 text-white'
      : 'border-indigo-300 bg-white text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
  }`

export const KELAS_UTAMA = 'inline-flex min-h-11 items-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50'
