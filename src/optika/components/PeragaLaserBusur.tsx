import { useRef, useState, type KeyboardEvent } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO10En } from '../content/en/o10-sudut-datang-pantul.js'
import type { lessonO10 } from '../content/o10-sudut-datang-pantul.js'
import { arahKe, arahKeLaser, arahPantulLaser, titikArah } from '../lib/cermin-datar.js'
import type { Titik } from '../lib/sinar.js'
import { BusurDuaSkalaCermin } from './diagram/BusurDuaSkalaCermin.js'
import { CerminArsir, GarisNormal, KELAS_KENOP, petaDunia, SinarNyata, useSeretDunia, WARNA, type Jendela } from './diagram/cermin-svg.js'

/**
 * Peraga #9 (O10): tampak samping, cermin mendatar, normal titik-strip,
 * busur dua skala menempel di normal (deret luar mulai 0 di normal dan
 * disorot). Satu kenop: putaran laser (seret, tombol 1°/10°, panah).
 * Tebak → laser diputar ke 85° → tantangan 40° lalu 0° (memantul balik).
 */
type Teks = (typeof lessonO10)['peraga'] | (typeof lessonO10En)['peraga']

const JENDELA: Jendela = [-31, -5, 31, 29]
const R_LASER = 25
const R_BUSUR = 17

export function PeragaLaserBusur({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [diungkap, setDiungkap] = useState(false)
  const [i, setI] = useState(50)
  const [capai, setCapai] = useState<{ empatPuluh: boolean; nol: boolean }>({ empatPuluh: false, nol: false })
  const [selesai, setSelesai] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)

  const atur = (nilai: number) => {
    if (!diungkap) return
    const v = Math.max(0, Math.min(89, Math.round(nilai)))
    setI(v)
    const baru = { empatPuluh: capai.empatPuluh || v === 40, nol: capai.nol || v === 0 }
    setCapai(baru)
    if (!selesai && baru.empatPuluh && baru.nol) {
      setSelesai(true)
      onDicoba()
    }
  }
  const seret = useSeretDunia(svgRef, JENDELA, (p) => {
    const a = arahKe({ x: 0, y: 0 }, p)
    atur(a > 270 || a < 90 ? 0 : a - 90)
  })
  const papan = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? -1 : 0
    if (d === 0) return
    e.preventDefault()
    atur(i + d * (e.shiftKey ? 10 : 1))
  }

  const { ke, viewBox, lebar } = petaDunia(JENDELA)
  const t = lebar / 300
  const P: Titik = { x: 0, y: 0 }
  const laser = titikArah(P, arahKeLaser(i), R_LASER)
  const keluar = arahPantulLaser(i)
  const potong = ke(titikArah(P, arahKeLaser(i), R_BUSUR))
  const label = ke(titikArah(P, arahKeLaser(i), R_BUSUR + 4.2))
  const tepat = tebakan === 'sembilan-puluh'
  const umpan = teks.umpanBalikTebakan as Readonly<Record<string, string>>
  const pl = ke(laser)
  const sudutSvg = -(arahKeLaser(i) + 180)

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !diungkap ? (
          <button type="button" data-ungkap disabled={tebakan === null} onClick={() => { setDiungkap(true); setI(85) }} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
            {teks.tombolUngkap}
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelLaser}:</span>
            <button type="button" data-laser="-10" aria-label={`${teks.putarKanan} 10°`} disabled={i === 0} onClick={() => atur(i - 10)} className={KELAS_KENOP}>−10°</button>
            <button type="button" data-laser="-1" aria-label={`${teks.putarKanan} 1°`} disabled={i === 0} onClick={() => atur(i - 1)} className={KELAS_KENOP}>−1°</button>
            <button type="button" data-laser="+1" aria-label={`${teks.putarKiri} 1°`} disabled={i === 89} onClick={() => atur(i + 1)} className={KELAS_KENOP}>+1°</button>
            <button type="button" data-laser="+10" aria-label={`${teks.putarKiri} 10°`} disabled={i === 89} onClick={() => atur(i + 10)} className={KELAS_KENOP}>+10°</button>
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
            <p className="text-sm text-slate-700 dark:text-slate-300" data-sasaran={`${capai.empatPuluh ? '40' : ''},${capai.nol ? '0' : ''}`}>
              {teks.sudahTercapai}{' '}
              <span className={`mr-2 inline-block ${capai.empatPuluh ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>{capai.empatPuluh ? '✓' : '○'} {teks.sasaran40}</span>
              <span className={`inline-block ${capai.nol ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>{capai.nol ? '✓' : '○'} {teks.sasaran0}</span>
            </p>
            {i === 0 && <p data-balik className="text-sm font-medium text-amber-800 dark:text-amber-200">{teks.balikKeLaser}</p>}
          </div>
        ) : undefined
      }
    >
      <svg ref={svgRef} role="img" aria-label={teks.label} tabIndex={diungkap ? 0 : -1} onKeyDown={papan} viewBox={viewBox} className="h-auto w-full select-none rounded-md bg-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" data-laser-busur data-sudut-datang={i}>
        <BusurDuaSkalaCermin pusat={P} nol={90} putar={1} r={R_BUSUR} ke={ke} t={t} sorot="luar" redupDari={90} />
        <CerminArsir a={{ x: -29, y: 0 }} b={{ x: 29, y: 0 }} ke={ke} tebal={t} belakang={270} />
        <GarisNormal a={P} b={{ x: 0, y: 27 }} ke={ke} tebal={t * 1.3} />
        <text x={ke({ x: 1, y: 22.5 }).x} y={ke({ x: 0, y: 22.5 }).y} fill={WARNA.normal} fontSize={t * 9}>
          {teks.labelNormal}
        </text>
        <SinarNyata a={laser} b={P} ke={ke} tebal={t * 1.2} />
        {i > 0 && <SinarNyata a={P} b={titikArah(P, keluar, R_LASER)} ke={ke} tebal={t * 1.2} />}
        <circle cx={potong.x} cy={potong.y} r={t * 2} fill={WARNA.sinar} />
        <text x={label.x} y={label.y} fill={WARNA.sinar} fontSize={t * 12} fontWeight={700} textAnchor="middle" dominantBaseline="central" data-bacaan-busur>
          {i}°
        </text>
        <g transform={`rotate(${sudutSvg} ${pl.x} ${pl.y})`} data-laser-benda>
          <rect x={pl.x - t * 16} y={pl.y - t * 3.5} width={t * 16} height={t * 7} rx={t * 1.5} fill="#475569" stroke="#cbd5e1" strokeWidth={t * 0.5} />
          <rect x={pl.x - t * 1.5} y={pl.y - t * 2} width={t * 1.5} height={t * 4} fill="#ef4444" />
        </g>
        {diungkap && <circle cx={pl.x} cy={pl.y} r={t * 13} fill="transparent" className="cursor-grab" style={{ touchAction: 'none' }} {...seret} />}
      </svg>
      <p className="sr-only" aria-live="polite">{diungkap ? teks.ringkasan.replace('{x}', String(i)) : ''}</p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
