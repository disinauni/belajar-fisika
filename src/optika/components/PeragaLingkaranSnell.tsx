import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO26En } from '../content/en/o26-indeks-bias.js'
import type { lessonO26 } from '../content/o26-indeks-bias.js'
import { banyakSudutBerjauhan, kemiringanLewatNol, ruasSnell, type BarisCatat } from '../lib/lingkaran-snell.js'
import { N_BAHAN } from '../lib/pembiasan.js'
import { LingkaranSnell } from './LingkaranSnell.js'

/**
 * Peraga #17 (O26 jalur B): lingkaran Snell di titik datang, bahan Q
 * rahasia (air). Satu kenop: sudut datang. Angka a, b, a:b tersembunyi
 * sampai tebakan dikunci. Tombol "catat" mengisi tabel M2 + plot a
 * terhadap b; tahap kedua mengganti jari-jari (5/10/20 cm). Selesai bila
 * 4 sudut yang saling berjauhan ≥15° tercatat.
 */
type Teks = (typeof lessonO26)['peraga'] | (typeof lessonO26En)['peraga']

const N_Q = N_BAHAN.air
const JARI = [5, 10, 20] as const

export function PeragaLingkaranSnell({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [sudut, setSudut] = useState(20)
  const [R, setR] = useState<number>(10)
  const [catatan, setCatatan] = useState<readonly (BarisCatat & { readonly R: number })[]>([])
  const [selesai, setSelesai] = useState(false)
  const loc = lang === 'id' ? 'id-ID' : 'en-US'
  const f = (x: number, d: number) => x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })
  const terkunci = tebakan !== null
  const { a, b } = ruasSnell(sudut, N_Q, R)
  const berjauhan = banyakSudutBerjauhan(catatan)
  const miring = kemiringanLewatNol(catatan)

  const catat = () => {
    const baru = [...catatan, { theta1: sudut, a, b, R }].slice(-8)
    setCatatan(baru)
    if (!selesai && banyakSudutBerjauhan(baru) >= 4) {
      setSelesai(true)
      onDicoba()
    }
  }

  const tepat = tebakan === 'tetap'
  const kenop = 'h-11 min-w-11 rounded-full border-2 px-3 text-sm font-semibold'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-3">
          <label className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className="min-w-28">
              {teks.labelSudut}: <span data-nilai-sudut>{sudut}°</span>
            </span>
            <input type="range" data-sudut min={0} max={85} step={1} value={sudut} disabled={!terkunci} onChange={(e) => setSudut(Number(e.target.value))} className="h-11 min-w-0 flex-1 accent-violet-600 disabled:opacity-40" />
          </label>
          {!terkunci ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.belumTebak}</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" data-catat onClick={catat} className="min-h-11 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700">
                  {teks.tombolCatat}
                </button>
                <span className="text-sm text-slate-600 dark:text-slate-400" role="group" aria-label={teks.labelJari}>
                  {teks.labelJari}:
                </span>
                {JARI.map((j) => (
                  <button key={j} type="button" data-jari={j} aria-pressed={R === j} onClick={() => setR(j)} className={`${kenop} ${R === j ? 'border-violet-600 bg-violet-600 text-white' : 'border-violet-300 bg-white text-violet-700 dark:border-violet-700 dark:bg-slate-900 dark:text-violet-200'}`}>
                    {j} cm
                  </button>
                ))}
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
              <p className="text-sm text-slate-700 dark:text-slate-300" data-berjauhan={berjauhan}>
                {teks.kemajuan} {Math.min(berjauhan, 4)} {teks.dari} 4
              </p>
            </>
          )}
        </div>
      }
      hasil={
        terkunci && catatan.length > 0 ? (
          <div className="space-y-1">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
          </div>
        ) : undefined
      }
    >
      <LingkaranSnell
        theta1={sudut}
        n={N_Q}
        R={R}
        tampilAngka={terkunci}
        judul={teks.label}
        labelA="a"
        labelB="b"
        labelAtas={teks.labelAtas}
        labelBawah={teks.labelBawah}
        labelNormal={teks.labelNormal}
        fmtRuas={(x) => `${f(x, 1)} cm`}
      />
      {terkunci && (
        <p className="mt-2 text-center font-mono text-sm text-slate-800 dark:text-slate-200" data-rasio aria-live="polite">
          a : b = {b > 0 ? f(a / b, 2) : '–'}
        </p>
      )}
      {terkunci && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{teks.judulTabel}</div>
            {catatan.length === 0 ? (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{teks.belumAdaCatatan}</p>
            ) : (
              <table className="mt-1 w-full text-right font-mono text-xs text-slate-800 dark:text-slate-200" data-tabel-catat={catatan.length}>
                <thead className="text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-1 text-left font-normal">{teks.kolomSudut}</th>
                    <th className="px-1 font-normal">a (cm)</th>
                    <th className="px-1 font-normal">b (cm)</th>
                    <th className="px-1 font-normal">a : b</th>
                  </tr>
                </thead>
                <tbody>
                  {catatan.map((r, i) => (
                    <tr key={i} className="border-t border-slate-200 dark:border-slate-700">
                      <td className="px-1 text-left">{r.theta1}°</td>
                      <td className="px-1">{f(r.a, 1)}</td>
                      <td className="px-1">{f(r.b, 1)}</td>
                      <td className="px-1">{r.b > 0 ? f(r.a / r.b, 2) : '–'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {catatan.length >= 2 && <PlotAB catatan={catatan} miring={miring} judul={teks.judulPlot} labelKemiringan={teks.labelKemiringan} fmt={(x) => f(x, 2)} />}
        </div>
      )}
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function PlotAB({ catatan, miring, judul, labelKemiringan, fmt }: { catatan: readonly BarisCatat[]; miring: number | null; judul: string; labelKemiringan: string; fmt: (x: number) => string }) {
  const maks = Math.max(2, ...catatan.map((r) => r.a)) * 1.2
  const W = 100
  const H = 70
  const pad = 10
  const sx = (b: number) => pad + (b / maks) * (W - pad - 4)
  const sy = (a: number) => H - pad - (a / maks) * (H - pad - 4)
  return (
    <div>
      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 h-auto w-full max-w-xs rounded bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700" role="img" aria-label={judul} data-plot-ab>
        <line x1={pad} y1={H - pad} x2={W - 2} y2={H - pad} stroke="#94a3b8" strokeWidth={0.4} />
        <line x1={pad} y1={H - pad} x2={pad} y2={2} stroke="#94a3b8" strokeWidth={0.4} />
        <text x={W - 4} y={H - 3} fontSize={4} textAnchor="end" fill="#64748b">
          b
        </text>
        <text x={3} y={8} fontSize={4} fill="#64748b">
          a
        </text>
        <text x={pad - 1} y={H - 4} fontSize={3.5} textAnchor="end" fill="#64748b">
          0
        </text>
        {miring !== null && <line x1={sx(0)} y1={sy(0)} x2={sx(maks / Math.max(miring, 1))} y2={sy(miring * (maks / Math.max(miring, 1)))} stroke="#8b5cf6" strokeWidth={0.6} />}
        {catatan.map((r, i) => (
          <circle key={i} cx={sx(r.b)} cy={sy(r.a)} r={1.4} fill="#f472b6" />
        ))}
      </svg>
      {miring !== null && (
        <p className="text-xs text-slate-700 dark:text-slate-300" data-kemiringan>
          {labelKemiringan} ≈ {fmt(miring)}
        </p>
      )}
    </div>
  )
}
