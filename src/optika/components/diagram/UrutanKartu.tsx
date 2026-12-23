import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { periksaUrutan, type VonisUrutan } from '../../lib/urutan.js'

/**
 * Instrumen DIAG urutan (G5) sebagai slot `khusus`: kartu disusun dengan
 * tombol naik/turun (target sentuh ≥44 px, tanpa seret supaya bisa dipakai
 * keyboard dan HP), lalu "Periksa". Dinilai eksak sebagai urutan.
 */
export interface UrutanKartuProps {
  readonly prompt: string
  readonly awal: string
  readonly akhir: string
  readonly kunci: readonly string[]
  readonly mulai: readonly string[]
  readonly nama: Readonly<Record<string, string>>
  readonly warnaKartu?: Readonly<Record<string, string>>
  readonly naik: string
  readonly turun: string
  readonly umpanBalik: Readonly<Record<Exclude<VonisUrutan, 'benar'>, string>>
  readonly onSelesai: () => void
  readonly lang?: Lang
}

export function UrutanKartu({ prompt, awal, akhir, kunci, mulai, nama, warnaKartu, naik, turun, umpanBalik, onSelesai, lang = 'id' }: UrutanKartuProps) {
  const [urut, setUrut] = useState<readonly string[]>(mulai)
  const [vonis, setVonis] = useState<VonisUrutan | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis === 'benar'
  const id = lang === 'id'

  const tukar = (i: number, j: number) => {
    if (benar || j < 0 || j >= urut.length) return
    const b = [...urut]
    ;[b[i], b[j]] = [b[j]!, b[i]!]
    setUrut(b)
    setVonis(null)
  }
  const periksa = () => {
    const v = periksaUrutan(kunci, urut)
    setVonis(v)
    setPercobaan((p) => p + 1)
    if (v === 'benar') onSelesai()
  }
  const kecil = 'h-11 w-11 rounded-lg border-2 border-slate-300 bg-white text-base text-slate-700 disabled:opacity-30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'

  return (
    <div data-urutan-status={benar ? 'benar' : 'belum'} data-urutan={urut.join(',')}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">↑ {awal}</p>
      <ol className="my-1 space-y-1.5">
        {urut.map((k, i) => (
          <li key={k} data-kartu={k} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900">
            <span aria-hidden="true" className="h-6 w-6 shrink-0 rounded-full ring-1 ring-slate-300" style={{ background: warnaKartu?.[k] ?? '#cbd5e1' }} />
            <span className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200">{nama[k] ?? k}</span>
            <button type="button" data-naik={k} aria-label={`${naik}: ${nama[k] ?? k}`} disabled={benar || i === 0} onClick={() => tukar(i, i - 1)} className={kecil}>
              ↑
            </button>
            <button type="button" data-turun={k} aria-label={`${turun}: ${nama[k] ?? k}`} disabled={benar || i === urut.length - 1} onClick={() => tukar(i, i + 1)} className={kecil}>
              ↓
            </button>
          </li>
        ))}
      </ol>
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">↓ {akhir}</p>
      <button type="button" data-periksa disabled={benar} onClick={periksa} className="mt-2 min-h-11 rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60">
        {id ? 'Periksa' : 'Check'}
      </button>
      {vonis !== null && (
        <div
          role={benar ? 'status' : 'alert'}
          data-vonis-urutan={vonis}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {benar ? (id ? 'Tepat!' : 'Correct!') : umpanBalik[vonis as Exclude<VonisUrutan, 'benar'>]} ({percobaan} {id ? 'percobaan' : percobaan === 1 ? 'attempt' : 'attempts'})
        </div>
      )}
    </div>
  )
}
