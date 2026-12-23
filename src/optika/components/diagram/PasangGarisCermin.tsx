import { useRef, useState, type KeyboardEvent } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { arahKe, norm360, selisihArah, titikArah } from '../../lib/cermin-datar.js'
import { periksaPasangGaris, type SpekPasangGaris, type VonisDiag } from '../../lib/diag-cermin.js'
import type { Titik } from '../../lib/sinar.js'
import { CerminArsir, GarisNormal, KELAS_KENOP, KELAS_UTAMA, petaDunia, SinarNyata, useSeretDunia, WARNA, type Jendela } from './cermin-svg.js'
import { VonisDiagCermin } from './VonisDiagCermin.js'

/**
 * Diagram M12-04 `pasang-garis`: pelajar memutar SATU garis di titik kena
 * (snap 15° untuk normal, 5° untuk sinar pantul), lalu memeriksa. Kunci =
 * arah eksak; arah meleset yang dikenal menamai miskonsepsinya. Putaran
 * lewat seret, tombol ⟲/⟳, atau panah papan ketik (M12-08).
 *
 * Bacaan busur (sudut garis terhadap acuan) baru tampil sesudah percobaan
 * pertama yang meleset: kalau tampil sejak awal, "putar sampai 90°" tidak
 * lagi menguji apakah pelajar tahu acuannya.
 */
export type PermukaanDiag =
  | { readonly jenis: 'datar'; readonly sudut: number }
  | { readonly jenis: 'cekung'; readonly jari: number; readonly sudutTitik: number }

export interface TeksPasangGaris {
  readonly prompt: string
  readonly judulSvg: string
  readonly putarKiri: string
  readonly putarKanan: string
  readonly periksa: string
  readonly tepat: string
  readonly petunjuk: string
  readonly labelGaris: string
  readonly labelCahaya: string
}

export interface PasangGarisCerminProps {
  readonly id: string
  readonly spek: SpekPasangGaris
  readonly permukaan: PermukaanDiag
  readonly jenisGaris: 'normal' | 'sinar'
  readonly arahAwal: number
  /** Arah dari titik kena ke sumber (sinar datang digambar). */
  readonly keSumber?: number
  /** Normal yang sudah terpasang (digambar), mis. #11. */
  readonly normalTerpasang?: number
  /** Arah acuan untuk bacaan busur petunjuk. */
  readonly acuanPetunjuk: number
  readonly labelTitik: string
  readonly teks: TeksPasangGaris
  readonly onSelesai: () => void
  readonly lang?: Lang
}

export function PasangGarisCermin({ id, spek, permukaan, jenisGaris, arahAwal, keSumber, normalTerpasang, acuanPetunjuk, labelTitik, teks, onSelesai, lang = 'id' }: PasangGarisCerminProps) {
  const [arah, setArah] = useState(norm360(arahAwal))
  const [vonis, setVonis] = useState<VonisDiag | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const [pernahMeleset, setPernahMeleset] = useState(false)
  const [diperiksa, setDiperiksa] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const benar = vonis?.benar === true

  const datar = permukaan.jenis === 'datar'
  const P: Titik = datar ? { x: 0, y: 0 } : titikArah({ x: 0, y: 0 }, permukaan.sudutTitik, permukaan.jari)
  const jendela: Jendela = datar ? [-28, -16, 28, 24] : [-24, -24, 24, 8]
  const { ke, viewBox, lebar } = petaDunia(jendela)
  const t = lebar / 300
  const panjang = datar ? 16 : 13

  const ubah = (a: number) => {
    if (benar) return
    setArah(norm360(Math.round(a / spek.langkah) * spek.langkah))
    setDiperiksa(false)
  }
  const seret = useSeretDunia(svgRef, jendela, (p) => ubah(arahKe(P, p)))
  const tombol = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ubah(arah + spek.langkah)
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') ubah(arah - spek.langkah)
    else if (e.key === 'Enter') periksa()
    else return
    e.preventDefault()
  }

  const periksa = () => {
    if (benar) return
    const v = periksaPasangGaris(spek, arah)
    setVonis(v)
    setPercobaan((n) => n + 1)
    setDiperiksa(true)
    if (v.benar) onSelesai()
    else setPernahMeleset(true)
  }

  const ujung = titikArah(P, arah, panjang)
  const warnaGaris = diperiksa && vonis ? (vonis.benar ? WARNA.benar : WARNA.meleset) : '#f472b6'
  const pUjung = ke(titikArah(P, arah, panjang + 2.6))
  const bacaan = Math.round(selisihArah(arah, acuanPetunjuk))

  return (
    <div data-diag="pasang-garis" data-diag-id={id} data-arah={arah}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <svg
        ref={svgRef}
        role="img"
        aria-label={teks.judulSvg}
        tabIndex={0}
        onKeyDown={tombol}
        viewBox={viewBox}
        className="h-auto w-full max-w-md select-none rounded-md bg-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        {datar ? (
          <CerminArsir a={titikArah(P, permukaan.sudut + 180, 26)} b={titikArah(P, permukaan.sudut, 26)} ke={ke} tebal={t} belakang={permukaan.sudut - 90} />
        ) : (
          <MangkukCekung jari={permukaan.jari} ke={ke} tebal={t} />
        )}
        {datar && <Lantai ke={ke} tebal={t} />}
        {normalTerpasang !== undefined && <GarisNormal a={P} b={titikArah(P, normalTerpasang, panjang)} ke={ke} tebal={t} data-normal />}
        {keSumber !== undefined && (
          <>
            <SinarNyata a={titikArah(P, keSumber, datar ? 25 : 18)} b={P} ke={ke} tebal={t} />
            <Label p={ke(titikArah(P, keSumber, datar ? 21 : 15))} geser={-5 * t} t={t} warna={WARNA.sinar}>
              {teks.labelCahaya}
            </Label>
          </>
        )}
        {jenisGaris === 'normal' ? (
          <GarisPutar a={P} b={ujung} ke={ke} tebal={t} warna={warnaGaris} />
        ) : (
          <SinarNyata a={P} b={ujung} ke={ke} tebal={t} warna={warnaGaris} />
        )}
        <circle cx={ke(ujung).x} cy={ke(ujung).y} r={t * 4.5} fill={warnaGaris} fillOpacity={0.25} stroke={warnaGaris} strokeWidth={t * 0.8} />
        <circle data-pegangan cx={ke(ujung).x} cy={ke(ujung).y} r={t * 11} fill="transparent" className="cursor-grab" style={{ touchAction: 'none' }} {...seret} />
        {diperiksa && vonis && (
          <text x={pUjung.x} y={pUjung.y} fill={warnaGaris} fontSize={t * 14} fontWeight={700} textAnchor="middle" dominantBaseline="central" data-tanda={vonis.benar ? 'benar' : 'meleset'}>
            {vonis.benar ? '✓' : '✗'}
          </text>
        )}
        <circle cx={ke(P).x} cy={ke(P).y} r={t * 2.2} fill="#f8fafc" />
        <Label p={ke(P)} geser={9 * t} t={t} warna={WARNA.teks} kanan>
          {labelTitik}
        </Label>
        {pernahMeleset && !benar && (
          <text x={lebar - t * 6} y={t * 14} fill={WARNA.redup} fontSize={t * 10} textAnchor="end" data-petunjuk={bacaan}>
            {teks.petunjuk.replace('{x}', String(bacaan))}
          </text>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" data-putar-garis="kiri" aria-label={teks.putarKiri} disabled={benar} onClick={() => ubah(arah + spek.langkah)} className={KELAS_KENOP}>
          ⟲ {spek.langkah}°
        </button>
        <button type="button" data-putar-garis="kanan" aria-label={teks.putarKanan} disabled={benar} onClick={() => ubah(arah - spek.langkah)} className={KELAS_KENOP}>
          ⟳ {spek.langkah}°
        </button>
        <button type="button" data-periksa disabled={benar} onClick={periksa} className={KELAS_UTAMA}>
          {teks.periksa}
        </button>
      </div>
      <VonisDiagCermin vonis={vonis} percobaan={percobaan} tepat={teks.tepat} lang={lang} />
    </div>
  )
}

function GarisPutar({ a, b, ke, tebal, warna }: { readonly a: Titik; readonly b: Titik; readonly ke: (p: Titik) => Titik; readonly tebal: number; readonly warna: string }) {
  const p = ke(a)
  const q = ke(b)
  return <line data-garis="putar" x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={warna} strokeWidth={tebal * 1.6} strokeDasharray={`${tebal * 6} ${tebal * 2.5} ${tebal * 1.2} ${tebal * 2.5}`} strokeLinecap="round" />
}

function Lantai({ ke, tebal }: { readonly ke: (p: Titik) => Titik; readonly tebal: number }) {
  const a = ke({ x: -28, y: -15 })
  const b = ke({ x: 28, y: -15 })
  return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#475569" strokeWidth={tebal * 1.2} />
}

function MangkukCekung({ jari, ke, tebal }: { readonly jari: number; readonly ke: (p: Titik) => Titik; readonly tebal: number }) {
  const titik: string[] = []
  const luar: string[] = []
  for (let d = 180; d <= 360; d += 4) {
    const p = ke(titikArah({ x: 0, y: 0 }, d, jari))
    const q = ke(titikArah({ x: 0, y: 0 }, d, jari + 1.6))
    titik.push(`${p.x},${p.y}`)
    luar.unshift(`${q.x},${q.y}`)
  }
  return (
    <g data-elemen="mangkuk">
      <polygon points={[...titik, ...luar].join(' ')} fill="#475569" />
      <polyline points={titik.join(' ')} fill="none" stroke={WARNA.cermin} strokeWidth={tebal * 2} />
    </g>
  )
}

function Label({ p, geser, t, warna, kanan = false, children }: { readonly p: Titik; readonly geser: number; readonly t: number; readonly warna: string; readonly kanan?: boolean; readonly children: string }) {
  return (
    <text x={p.x + (kanan ? geser : 0)} y={p.y + (kanan ? -geser * 0.6 : geser)} fill={warna} fontSize={t * 11} fontWeight={600} textAnchor="middle" dominantBaseline="central">
      {children}
    </text>
  )
}
