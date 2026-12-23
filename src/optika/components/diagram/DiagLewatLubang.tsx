import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { lessonO07 } from '../../content/o07-lubang-jarum.js'
import type { lessonO07En } from '../../content/en/o07-lubang-jarum.js'
import { ATURAN_LUBANG, PENDARATAN, periksaLewatLubang, type AturanLubang, type JawabanLubang, type Pendaratan, type VonisLubang } from '../../lib/lubang-jarum.js'
import { labelPercobaan } from '../KenopUnit1.js'

/**
 * Diagram sinar kelas A `lewat-lubang` (M12-03) untuk L1 #7. Untuk ujung
 * A dan B, pelajar memilih aturan jalan cahaya sesudah lubang (palet
 * tertutup) dan penanda pendaratan di layar. Mesin menggambar jalan sesuai
 * aturan yang dipilih; dinilai eksak, satu pesan berprioritas tertinggi.
 */
type Teks = (typeof lessonO07)['peraga']['diag'] | (typeof lessonO07En)['peraga']['diag']

const LILIN_X = -24
const LAYAR_X = 18
const TINGGI = { A: 6, B: -6 } as const
/** Tinggi penanda di layar. */
const PENANDA: Readonly<Record<Pendaratan, number>> = { atas: 4.5, tengah: 0, bawah: -4.5 }
const Y = (y: number) => -y

function jalan(ujung: 'A' | 'B', aturan: AturanLubang): string {
  const y0 = TINGGI[ujung]
  const awal = `M ${LILIN_X} ${Y(y0)} L 0 0`
  if (aturan === 'berhenti-di-lubang') return awal
  if (aturan === 'mendatar-dari-lubang') return `${awal} L ${LAYAR_X} 0`
  const kemiringan = -y0 / -LILIN_X
  return `${awal} L ${LAYAR_X} ${Y(kemiringan * LAYAR_X)}`
}

export function DiagLewatLubang({ teks, onSelesai, lang = 'id' }: { readonly teks: Teks; readonly onSelesai: () => void; readonly lang?: Lang }) {
  const [j, setJ] = useState<JawabanLubang>({ aturanA: null, aturanB: null, daratA: null, daratB: null })
  const [vonis, setVonis] = useState<VonisLubang | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.benar === true

  const ubah = (b: Partial<JawabanLubang>) => {
    if (benar) return
    setJ({ ...j, ...b })
    setVonis(null)
  }
  const periksa = () => {
    const v = periksaLewatLubang(j)
    setVonis(v)
    if (v.benar || v.kode !== 'belum-lengkap') setPercobaan((n) => n + 1)
    if (v.benar) onSelesai()
  }

  const aturan = teks.aturan as Readonly<Record<AturanLubang, string>>
  const darat = teks.darat as Readonly<Record<Pendaratan, string>>
  const umpan = teks.umpanBalik as Readonly<Record<string, string>>
  const pil = (aktif: boolean) =>
    `min-h-11 rounded border px-3 py-1.5 text-sm ${
      aktif
        ? 'border-indigo-500 bg-indigo-50 font-medium text-indigo-800 dark:border-indigo-400 dark:bg-indigo-900/30 dark:text-indigo-100'
        : 'border-slate-300 bg-white text-slate-700 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
    }`

  const baris = (u: 'A' | 'B') => {
    const kA = u === 'A' ? 'aturanA' : 'aturanB'
    const kD = u === 'A' ? 'daratA' : 'daratB'
    return (
      <fieldset key={u} className="mt-2 rounded-md border border-slate-200 p-2 dark:border-slate-700" data-ujung={u}>
        <legend className={`px-1 text-sm font-semibold ${u === 'A' ? 'text-orange-600 dark:text-orange-400' : 'text-blue-600 dark:text-blue-400'}`}>{u === 'A' ? teks.ujungA : teks.ujungB}</legend>
        <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelJalan}</p>
        <div className="mt-1 flex flex-wrap gap-2">
          {ATURAN_LUBANG.map((a) => (
            <button key={a} type="button" data-aturan={`${u}:${a}`} aria-pressed={j[kA] === a} disabled={benar} onClick={() => ubah({ [kA]: a })} className={pil(j[kA] === a)}>
              {aturan[a]}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{teks.labelDarat}</p>
        <div className="mt-1 flex flex-wrap gap-2">
          {PENDARATAN.map((p) => (
            <button key={p} type="button" data-darat={`${u}:${p}`} aria-pressed={j[kD] === p} disabled={benar} onClick={() => ubah({ [kD]: p })} className={pil(j[kD] === p)}>
              {darat[p]}
            </button>
          ))}
        </div>
      </fieldset>
    )
  }

  return (
    <div data-diag="lewat-lubang" data-diag-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <svg role="img" aria-label={teks.label} viewBox="-30 -11 54 22" className="h-auto w-full rounded-md bg-slate-950">
        {/* meja / sumbu */}
        <line x1={-28} y1={Y(-6)} x2={-20} y2={Y(-6)} stroke="#334155" strokeWidth={0.25} />
        {/* lilin: B di dasar, A di ujung api */}
        <rect x={LILIN_X - 1} y={Y(4)} width={2} height={10} fill="#f8fafc" opacity={0.85} />
        <path d={`M ${LILIN_X} ${Y(TINGGI.A)} q 1.1 1.2 0 2 q -1.1 -0.8 0 -2`} fill="#f97316" />
        <circle cx={LILIN_X} cy={Y(TINGGI.A)} r={0.5} fill="#f97316" />
        <circle cx={LILIN_X} cy={Y(TINGGI.B)} r={0.5} fill="#3b82f6" />
        <text x={LILIN_X - 2} y={Y(TINGGI.A) + 0.6} textAnchor="end" fontSize={1.8} fontWeight={700} fill="#fb923c">
          A
        </text>
        <text x={LILIN_X - 2} y={Y(TINGGI.B) + 0.6} textAnchor="end" fontSize={1.8} fontWeight={700} fill="#60a5fa">
          B
        </text>
        {/* pelat berlubang + layar */}
        <line x1={0} y1={Y(9)} x2={0} y2={-0.4} stroke="#cbd5e1" strokeWidth={0.6} />
        <line x1={0} y1={0.4} x2={0} y2={Y(-9)} stroke="#cbd5e1" strokeWidth={0.6} />
        <line x1={LAYAR_X} y1={Y(9)} x2={LAYAR_X} y2={Y(-9)} stroke="#f1f5f9" strokeWidth={0.5} />
        {/* jalan yang dipilih pelajar, digambar mesin */}
        {j.aturanA && <path d={jalan('A', j.aturanA)} fill="none" stroke="#fb923c" strokeWidth={0.35} data-jalan="A" />}
        {j.aturanB && <path d={jalan('B', j.aturanB)} fill="none" stroke="#60a5fa" strokeWidth={0.35} strokeDasharray="0.9 0.5" data-jalan="B" />}
        {/* penanda layar */}
        {PENDARATAN.map((p) => (
          <g key={p}>
            <circle cx={LAYAR_X} cy={Y(PENANDA[p])} r={0.7} fill="#0f172a" stroke="#e2e8f0" strokeWidth={0.2} />
            <text x={LAYAR_X + 1.2} y={Y(PENANDA[p]) + 0.6} fontSize={1.6} fill="#94a3b8">
              {darat[p]}
            </text>
          </g>
        ))}
        {j.daratA && <circle cx={LAYAR_X} cy={Y(PENANDA[j.daratA])} r={0.55} fill="#fb923c" data-mendarat="A" />}
        {j.daratB && <rect x={LAYAR_X - 0.5} y={Y(PENANDA[j.daratB]) - 0.5} width={1} height={1} fill="#60a5fa" data-mendarat="B" />}
        <text x={LILIN_X} y={Y(-6) + 2.4} textAnchor="middle" fontSize={1.6} fill="#94a3b8">
          {teks.labelLilin}
        </text>
        <text x={0} y={Y(-9) + 2} textAnchor="middle" fontSize={1.6} fill="#94a3b8">
          {teks.labelLubang}
        </text>
        <text x={LAYAR_X} y={Y(-9) + 2} textAnchor="middle" fontSize={1.6} fill="#94a3b8">
          {teks.labelLayar}
        </text>
      </svg>
      {baris('A')}
      {baris('B')}
      <button type="button" data-periksa disabled={benar} onClick={periksa} className="mt-3 min-h-11 rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60">
        {teks.periksa}
      </button>
      {vonis && (
        <div
          role={benar ? 'status' : 'alert'}
          data-diag-kode={vonis.benar ? 'benar' : vonis.kode}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {vonis.benar ? teks.pesanBenar : umpan[vonis.kode]} {percobaan > 0 && `(${labelPercobaan(percobaan, lang)})`}
        </div>
      )}
    </div>
  )
}
