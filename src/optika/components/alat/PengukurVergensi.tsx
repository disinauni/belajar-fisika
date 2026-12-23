import type { Lang } from '../../../inti/lib/bahasa.js'
import { angka } from '../../lib/angka-tampil.js'

/**
 * Pengukur vergensi (F11/F11+): satu baris per elemen dalam rantai. Garis
 * bilangan mendatar; batang V dari 0 ke V, batang P menyambung dari ujung V
 * ke ujung V′ = V + P (jadi P = V′ − V terbaca sebagai panjang batang,
 * bukan aturan tanda). Penanda `target` (mis. +50 D milik retina) tampil
 * sebagai garis tegak.
 */
export interface BarisVergensi {
  readonly label: string
  readonly V: number
  readonly P: number
  readonly target?: number
}

export function PengukurVergensi({ baris, rentang, lang, judul, labelTarget }: {
  readonly baris: readonly BarisVergensi[]
  readonly rentang: readonly [number, number]
  readonly lang: Lang
  readonly judul: string
  readonly labelTarget?: string
}) {
  const [lo, hi] = rentang
  const pos = (v: number) => `${((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * 100}%`
  const lebar = (a: number, b: number) => `${(Math.abs(Math.min(hi, Math.max(lo, b)) - Math.min(hi, Math.max(lo, a))) / (hi - lo)) * 100}%`
  return (
    <div data-pengukur-vergensi className="mt-3 rounded-lg border border-slate-200 p-2 text-xs dark:border-slate-700">
      <div className="mb-1 font-semibold text-slate-600 dark:text-slate-300">{judul}</div>
      {baris.map((b) => {
        const VA = b.V + b.P
        return (
          <div key={b.label} className="mb-2" data-baris-vergensi={b.label} data-v-aksen={VA.toFixed(2)}>
            <div className="mb-0.5 flex flex-wrap gap-x-3 text-slate-700 dark:text-slate-300">
              <span className="font-medium">{b.label}</span>
              <span>V = {angka(b.V, lang)} D</span>
              <span>P = {angka(b.P, lang)} D</span>
              <span className="font-semibold">V′ = {angka(VA, lang)} D</span>
            </div>
            <div className="relative h-5 rounded bg-slate-100 dark:bg-slate-800">
              <div className="absolute inset-y-0 w-px bg-slate-400" style={{ left: pos(0) }} />
              <div className="absolute top-0.5 h-1.5 rounded-sm bg-sky-500" style={{ left: pos(Math.min(0, b.V)), width: lebar(0, b.V) }} title="V" />
              <div className="absolute bottom-0.5 h-1.5 rounded-sm bg-amber-500" style={{ left: pos(Math.min(b.V, VA)), width: lebar(b.V, VA) }} title="P" />
              {b.target !== undefined && <div className="absolute -inset-y-0.5 w-0.5 bg-emerald-600 dark:bg-emerald-400" style={{ left: pos(b.target) }} />}
            </div>
          </div>
        )
      })}
      <div className="flex flex-wrap gap-x-3 text-[11px] text-slate-500 dark:text-slate-400">
        <span><span className="mr-1 inline-block h-1.5 w-3 rounded-sm bg-sky-500" />V</span>
        <span><span className="mr-1 inline-block h-1.5 w-3 rounded-sm bg-amber-500" />P</span>
        {labelTarget && <span><span className="mr-1 inline-block h-2.5 w-0.5 bg-emerald-600 align-middle dark:bg-emerald-400" />{labelTarget}</span>}
        <span>{angka(lo, lang, 0)} … {angka(hi, lang, 0)} D</span>
      </div>
    </div>
  )
}
