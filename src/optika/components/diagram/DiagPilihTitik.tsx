import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { labelPercobaan } from '../KenopUnit1.js'
import type { lessonO02 } from '../../content/o02-cahaya-lurus.js'
import type { lessonO02En } from '../../content/en/o02-cahaya-lurus.js'
import { KANDIDAT_TITIK, periksaPilihTitik, SOAL_PILIH_TITIK as S, tinggiDiKartu, tinggiKandidat, type KandidatTitik } from '../../lib/kartu-berlubang.js'

/**
 * Diagram sinar kelas A `pilih-titik` (M12-01) untuk L1 #2. Pelajar memilih
 * satu penanda di dinding; mesin menggambar garis dari bohlam ke sana.
 * Garis yang tidak melewati lubang digambar berhenti di kartu (pola putus
 * di ujungnya = "tertahan", tidak hanya warna). Dinilai eksak.
 */
type Teks = (typeof lessonO02)['peraga']['diag'] | (typeof lessonO02En)['peraga']['diag']

const SY = 1.6
const Y = (y: number) => -y * SY

export function DiagPilihTitik({ teks, onSelesai, lang = 'id' }: { readonly teks: Teks; readonly onSelesai: () => void; readonly lang?: Lang }) {
  const [pilihan, setPilihan] = useState<KandidatTitik | null>(null)
  const [benar, setBenar] = useState(false)
  const [percobaan, setPercobaan] = useState(0)

  const pilih = (k: KandidatTitik) => {
    if (benar) return
    setPilihan(k)
    setPercobaan((n) => n + 1)
    if (periksaPilihTitik(k)) {
      setBenar(true)
      onSelesai()
    }
  }

  const h = pilihan ? tinggiKandidat(pilihan) : null
  const tembus = h !== null && periksaPilihTitik(pilihan as KandidatTitik)
  const kandidat = teks.kandidat as Readonly<Record<KandidatTitik, string>>
  const umpan = teks.umpanBalik as Readonly<Record<string, string>>

  return (
    <div data-diag="pilih-titik" data-diag-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <svg role="img" aria-label={teks.label} viewBox={`-6 ${Y(13)} 76 ${15 * SY + 4}`} className="h-auto w-full rounded-md bg-slate-950">
        {/* kisi 2 cm di dinding */}
        {[0, 2, 4, 6, 8, 10, 12].map((g) => (
          <g key={g}>
            <line x1={S.dindingX} y1={Y(g)} x2={S.dindingX + 2} y2={Y(g)} stroke="#64748b" strokeWidth={0.25} />
            <text x={S.dindingX + 2.6} y={Y(g) + 0.8} fontSize={2.2} fill="#94a3b8">
              {g}
            </text>
          </g>
        ))}
        {/* meja */}
        <line x1={-4} y1={0} x2={S.dindingX + 1} y2={0} stroke="#64748b" strokeWidth={0.5} />
        <text x={-4} y={3} fontSize={2.2} fill="#94a3b8">
          {teks.labelMeja}
        </text>
        {/* dinding */}
        <line x1={S.dindingX} y1={0} x2={S.dindingX} y2={Y(13)} stroke="#e2e8f0" strokeWidth={0.8} />
        {pilihan === 'rata' && <rect x={S.dindingX - 1} y={Y(13)} width={1} height={13 * SY} fill="#fde047" opacity={0.25} data-diag-garis="rata" />}
        {/* kartu dengan lubang di 6 cm */}
        <rect x={S.kartuX - 0.5} y={Y(13)} width={1} height={(13 - S.lubang - 0.3) * SY} fill="#d6c4a8" />
        <rect x={S.kartuX - 0.5} y={Y(S.lubang - 0.3)} width={1} height={(S.lubang - 0.3) * SY} fill="#d6c4a8" />
        <text x={S.kartuX} y={3} textAnchor="middle" fontSize={2.2} fill="#94a3b8">
          {teks.labelKartu}
        </text>
        {/* garis yang digambar mesin */}
        {h !== null &&
          (tembus ? (
            <line x1={0} y1={Y(S.bohlam)} x2={S.dindingX} y2={Y(h)} stroke="#34d399" strokeWidth={0.6} data-diag-garis="lolos" />
          ) : (
            <g data-diag-garis="tertahan">
              <line x1={0} y1={Y(S.bohlam)} x2={S.kartuX - 0.5} y2={Y(tinggiDiKartu(h))} stroke="#fb923c" strokeWidth={0.6} />
              <line x1={S.kartuX + 0.5} y1={Y(tinggiDiKartu(h))} x2={S.dindingX} y2={Y(h)} stroke="#fb923c" strokeWidth={0.4} strokeDasharray="1.2 1" opacity={0.6} />
              <path d={`M ${S.kartuX - 2} ${Y(tinggiDiKartu(h)) - 1.2} l 2.4 2.4 m 0 -2.4 l -2.4 2.4`} stroke="#fb923c" strokeWidth={0.5} />
            </g>
          ))}
        {/* penanda */}
        {KANDIDAT_TITIK.filter((k) => k !== 'rata').map((k) => {
          const y = tinggiKandidat(k) as number
          return <circle key={k} cx={S.dindingX} cy={Y(y)} r={1} fill={pilihan === k ? (tembus ? '#34d399' : '#fb923c') : '#0f172a'} stroke="#e2e8f0" strokeWidth={0.35} />
        })}
        {/* bohlam */}
        <circle cx={0} cy={Y(S.bohlam)} r={1.3} fill="#fef3c7" stroke="#f59e0b" strokeWidth={0.3} />
        <line x1={0} y1={0} x2={0} y2={Y(S.bohlam) + 1.3} stroke="#475569" strokeWidth={0.3} />
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {KANDIDAT_TITIK.map((k) => (
          <button
            key={k}
            type="button"
            data-kandidat={k}
            disabled={benar}
            aria-pressed={pilihan === k}
            onClick={() => pilih(k)}
            className={`min-h-11 rounded border px-3 py-1.5 text-sm ${
              benar && pilihan === k
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
                : pilihan === k
                  ? 'border-red-400 bg-red-50 text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {kandidat[k]}
          </button>
        ))}
      </div>
      {pilihan !== null && (
        <div
          role={benar ? 'status' : 'alert'}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {benar ? teks.pesanBenar : umpan[pilihan]} ({labelPercobaan(percobaan, lang)})
        </div>
      )}
    </div>
  )
}
