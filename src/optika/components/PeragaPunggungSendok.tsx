import { useRef, useState, type KeyboardEvent } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO09En } from '../content/en/o09-garis-normal.js'
import type { lessonO09 } from '../content/o09-garis-normal.js'
import { arahKe, bacaanJarum, jepitJarum, SENDOK, titikArah, titikSendok } from '../lib/cermin-datar.js'
import type { Titik } from '../lib/sinar.js'
import { BusurSudut, GarisNormal, KELAS_KENOP, petaDunia, useSeretDunia, WARNA, type Jendela } from './diagram/cermin-svg.js'

/**
 * Peraga #8 (O09): penampang punggung sendok (busur cembung r = 12 cm).
 * Urutan panggung: tebak → pasang garis siku di tiga titik (menyebar) →
 * tantangan: pindahkan titik kena ke lima tempat, putar jarum sampai siku.
 * Jarum menyimpan arah MUTLAK saat titik kena dipindah, sehingga jarum
 * yang tadinya siku tidak lagi siku di titik baru: normal ikut permukaan.
 * Selesai: siku di 5 titik, atau 3 titik + "tampilkan semua".
 */
type Teks = (typeof lessonO09)['peraga'] | (typeof lessonO09En)['peraga']

export interface PeragaPunggungSendokProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

const JENDELA: Jendela = [-19, 3.5, 19, 22]
const PANJANG_JARUM = 7.5
const TIGA = [0, 2, 4] as const

export function PeragaPunggungSendok({ teks, onDicoba, lang = 'id' }: PeragaPunggungSendokProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [diungkap, setDiungkap] = useState(false)
  const [titik, setTitik] = useState(2)
  const [jarum, setJarum] = useState(titikSendok(2).singgung)
  const [siku, setSiku] = useState<ReadonlySet<number>>(new Set())
  const [semua, setSemua] = useState(false)
  const [perbesar, setPerbesar] = useState(false)
  const [selesai, setSelesai] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)

  const tk = titikSendok(titik)
  const bacaan = bacaanJarum(jarum, tk.singgung)

  const catat = (i: number, arah: number, tampilSemua = semua) => {
    const b = bacaanJarum(arah, titikSendok(i).singgung)
    let baru = siku
    if (b === 90 && !siku.has(i)) {
      baru = new Set([...siku, i])
      setSiku(baru)
    }
    if (!selesai && (baru.size === SENDOK.sudutTitik.length || (baru.size >= 3 && tampilSemua))) {
      setSelesai(true)
      onDicoba()
    }
  }
  const putarJarum = (arah: number) => {
    if (!diungkap) return
    const a = jepitJarum(arah, tk.singgung)
    setJarum(a)
    catat(titik, a)
  }
  const pindahTitik = (i: number) => {
    if (!diungkap) return
    const j = Math.max(0, Math.min(SENDOK.sudutTitik.length - 1, i))
    const a = jepitJarum(jarum, titikSendok(j).singgung)
    setTitik(j)
    setJarum(a)
    catat(j, a)
  }
  const seret = useSeretDunia(svgRef, JENDELA, (p) => putarJarum(arahKe(tk.p, p)))
  const papanKetik = (e: KeyboardEvent) => {
    const peta: Record<string, () => void> = {
      ArrowLeft: () => putarJarum(jarum + SENDOK.langkahJarum),
      ArrowRight: () => putarJarum(jarum - SENDOK.langkahJarum),
      ArrowUp: () => pindahTitik(titik - 1),
      ArrowDown: () => pindahTitik(titik + 1),
    }
    const f = peta[e.key]
    if (!f) return
    e.preventDefault()
    f()
  }

  const { ke, viewBox, lebar } = petaDunia(JENDELA)
  const t = lebar / 300
  const tepat = tebakan === 'menyebar'
  const titikDitampilkan = semua ? [0, 1, 2, 3, 4] : diungkap ? [...TIGA] : []
  const ujung = titikArah(tk.p, jarum, PANJANG_JARUM)
  const sikuSekarang = bacaan === 90
  const umpan = teks.umpanBalikTebakan as Readonly<Record<string, string>>

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !diungkap ? (
          <button type="button" data-ungkap disabled={tebakan === null} onClick={() => setDiungkap(true)} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
            {teks.tombolUngkap}
          </button>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-20 text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelTitik}</span>
              <button type="button" data-titik-geser="kiri" aria-label={teks.titikKiri} disabled={titik === 0} onClick={() => pindahTitik(titik - 1)} className={KELAS_KENOP}>
                ◀
              </button>
              <button type="button" data-titik-geser="kanan" aria-label={teks.titikKanan} disabled={titik === SENDOK.sudutTitik.length - 1} onClick={() => pindahTitik(titik + 1)} className={KELAS_KENOP}>
                ▶
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-20 text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelJarum}</span>
              <button type="button" data-putar-jarum="kiri" aria-label={teks.putarKiri} disabled={bacaan === 180} onClick={() => putarJarum(jarum + SENDOK.langkahJarum)} className={KELAS_KENOP}>
                ⟲ 15°
              </button>
              <button type="button" data-putar-jarum="kanan" aria-label={teks.putarKanan} disabled={bacaan === 0} onClick={() => putarJarum(jarum - SENDOK.langkahJarum)} className={KELAS_KENOP}>
                ⟳ 15°
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Saklar nyala={perbesar} onUbah={setPerbesar} label={teks.perbesar} />
              {siku.size >= 3 && !semua && (
                <button type="button" data-tampilkan-semua onClick={() => { setSemua(true); catat(titik, jarum, true) }} className="min-h-11 rounded-full border-2 border-indigo-300 bg-white px-4 text-sm font-medium text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200">
                  {teks.tampilkanSemua}
                </button>
              )}
            </div>
          </div>
        )
      }
      hasil={
        diungkap && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {umpan[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <p data-siku-tercapai={[...siku].sort().join(',')} className="text-sm text-slate-700 dark:text-slate-300">
              {teks.sudahSiku}{' '}
              {SENDOK.sudutTitik.map((_, i) => (
                <span key={i} className={`mr-2 inline-block ${siku.has(i) ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {siku.has(i) ? '✓' : '○'} {i + 1}
                </span>
              ))}
            </p>
          </div>
        ) : undefined
      }
    >
      <svg
        ref={svgRef}
        role="img"
        aria-label={teks.label}
        tabIndex={diungkap ? 0 : -1}
        onKeyDown={papanKetik}
        viewBox={viewBox}
        className="h-auto w-full select-none rounded-md bg-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        data-sendok
        data-diungkap={diungkap}
        data-titik-kena={titik}
        data-bacaan={bacaan}
      >
        <Sendok ke={ke} t={t} />
        {titikDitampilkan.map((i) => {
          const s = titikSendok(i)
          return (
            <g key={i} data-normal-tampil={i}>
              <GarisNormal a={s.p} b={titikArah(s.p, s.normal, 8.5)} ke={ke} tebal={t * 1.3} />
              <PojokSiku p={s.p} arah={s.normal} singgung={s.singgung} ke={ke} t={t} warna={WARNA.normal} />
            </g>
          )
        })}
        {/* lima calon titik kena */}
        {SENDOK.sudutTitik.map((_, i) => {
          const s = ke(titikSendok(i).p)
          return <circle key={i} cx={s.x} cy={s.y} r={t * 2} fill={siku.has(i) ? WARNA.benar : '#475569'} />
        })}
        {/* jarum putar */}
        {diungkap && (
          <g data-jarum>
            <BusurSudut pusat={tk.p} dari={tk.singgung} ke={jarum} r={2.6} peta={ke} tebal={t} warna={sikuSekarang ? WARNA.benar : '#f9a8d4'} />
            {sikuSekarang && <PojokSiku p={tk.p} arah={jarum} singgung={tk.singgung} ke={ke} t={t} warna={WARNA.benar} />}
            <line x1={ke(tk.p).x} y1={ke(tk.p).y} x2={ke(ujung).x} y2={ke(ujung).y} stroke={sikuSekarang ? WARNA.benar : '#f472b6'} strokeWidth={t * 2} strokeLinecap="round" />
            <circle cx={ke(ujung).x} cy={ke(ujung).y} r={t * 4} fill={sikuSekarang ? WARNA.benar : '#f472b6'} fillOpacity={0.3} stroke={sikuSekarang ? WARNA.benar : '#f472b6'} strokeWidth={t * 0.8} />
            <circle cx={ke(ujung).x} cy={ke(ujung).y} r={t * 12} fill="transparent" className="cursor-grab" style={{ touchAction: 'none' }} {...seret} />
          </g>
        )}
        <circle cx={ke(tk.p).x} cy={ke(tk.p).y} r={t * 3} fill="#f97316" stroke="#fff" strokeWidth={t * 0.6} />
        {diungkap && (
          <text x={t * 8} y={t * 16} fill={sikuSekarang ? WARNA.benar : WARNA.teks} fontSize={t * 12} fontWeight={600} data-teks-busur>
            {sikuSekarang ? `90° · ${teks.siku}` : teks.diputar.replace('{x}', String(bacaan))}
          </text>
        )}
      </svg>
      {diungkap && perbesar && <Perbesaran sudut={SENDOK.sudutTitik[titik] ?? 90} jarum={jarum} judul={teks.judulPerbesar} />}
      <p className="sr-only" aria-live="polite">
        {diungkap
          ? `${teks.ringkasan.titik.replace('{n}', String(titik + 1))} ${sikuSekarang ? teks.ringkasan.siku : teks.ringkasan.jarum.replace('{x}', String(bacaan))}`
          : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function Sendok({ ke, t }: { readonly ke: (p: Titik) => Titik; readonly t: number }) {
  const dalam: string[] = []
  const luar: string[] = []
  for (let d = 22; d <= 158; d += 3) {
    const p = ke(titikArah({ x: 0, y: 0 }, d, SENDOK.jari))
    const q = ke(titikArah({ x: 0, y: 0 }, d, SENDOK.jari - 1.4))
    luar.push(`${p.x},${p.y}`)
    dalam.unshift(`${q.x},${q.y}`)
  }
  return (
    <g data-elemen="sendok">
      <polygon points={[...luar, ...dalam].join(' ')} fill="#94a3b8" fillOpacity={0.55} />
      <polyline points={luar.join(' ')} fill="none" stroke={WARNA.cermin} strokeWidth={t * 2} strokeLinecap="round" />
    </g>
  )
}

/** Ikon pojok buku ⌐ di titik kena: dua ruas pendek sepanjang singgung dan normal. */
function PojokSiku({ p, arah, singgung, ke, t, warna }: { readonly p: Titik; readonly arah: number; readonly singgung: number; readonly ke: (q: Titik) => Titik; readonly t: number; readonly warna: string }) {
  const u = 1.3
  const a = titikArah(p, arah, u)
  const b = titikArah(a, singgung, u)
  const c = titikArah(p, singgung, u)
  return <polyline points={[a, b, c].map((q) => `${ke(q).x},${ke(q).y}`).join(' ')} fill="none" stroke={warna} strokeWidth={t * 0.9} />
}

/** Inset perbesaran ×8 di sekitar titik kena: lengkungan tampak hampir lurus. */
function Perbesaran({ sudut, jarum, judul }: { readonly sudut: number; readonly jarum: number; readonly judul: string }) {
  const k = 8
  const pusat = titikArah({ x: 0, y: 0 }, sudut, SENDOK.jari)
  const jendela: Jendela = [-6, -3, 6, 6]
  const { ke, viewBox, lebar } = petaDunia(jendela)
  const t = lebar / 300
  const lokal = (d: number): Titik => {
    const q = titikArah({ x: 0, y: 0 }, d, SENDOK.jari)
    // putar supaya singgung mendatar, lalu perbesar
    const dx = q.x - pusat.x
    const dy = q.y - pusat.y
    const r = ((90 - sudut) * Math.PI) / 180
    return { x: (dx * Math.cos(r) - dy * Math.sin(r)) * k, y: (dx * Math.sin(r) + dy * Math.cos(r)) * k }
  }
  const garis: string[] = []
  for (let d = sudut - 4; d <= sudut + 4; d += 0.5) {
    const q = ke(lokal(d))
    garis.push(`${q.x},${q.y}`)
  }
  const arahLokal = jarum + (90 - sudut)
  const ujung = ke(titikArah({ x: 0, y: 0 }, arahLokal, 5))
  const o = ke({ x: 0, y: 0 })
  return (
    <div className="mt-2" data-perbesar>
      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <svg viewBox={viewBox} className="mt-1 h-auto w-40 rounded-md bg-slate-900" aria-hidden="true">
        <polyline points={garis.join(' ')} fill="none" stroke={WARNA.cermin} strokeWidth={t * 2.5} />
        <line x1={o.x} y1={o.y} x2={ujung.x} y2={ujung.y} stroke="#f472b6" strokeWidth={t * 2.5} />
        <circle cx={o.x} cy={o.y} r={t * 4} fill="#f97316" />
      </svg>
    </div>
  )
}
