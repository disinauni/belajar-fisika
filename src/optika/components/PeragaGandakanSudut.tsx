import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO27En } from '../content/en/o27-hukum-snell.js'
import type { lessonO27 } from '../content/o27-hukum-snell.js'
import { ruasSnell } from '../lib/lingkaran-snell.js'
import { N_BAHAN } from '../lib/pembiasan.js'
import { LingkaranSnell } from './LingkaranSnell.js'
import { SudutDariSinus } from './SudutDariSinus.js'

/**
 * Peraga #18 (O27): laser udara->air, lingkaran Snell mode R = 1 (label
 * sin θ₁, sin θ₂), busur derajat. Satu kenop: sudut datang, dengan tombol
 * cepat 40° dan 80°. Sesudah keduanya dicoba, tabel banding menunjukkan
 * sinus berlipat ×1,53 di kedua sisi sementara sudut bias tidak; tahap
 * kedua membuka alat "sudut dari sinus" (F3). Selesai bila 40° dan 80°
 * sudah dicoba dan alat dipakai sekali.
 */
type Teks = (typeof lessonO27)['peraga'] | (typeof lessonO27En)['peraga']

const N = N_BAHAN.air
const R_LAYAR = 20

export function PeragaGandakanSudut({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [sudut, setSudut] = useState(40)
  const [dicoba, setDicoba] = useState<ReadonlySet<number>>(new Set())
  const [alatDipakai, setAlatDipakai] = useState(false)
  const [selesai, setSelesai] = useState(false)
  const loc = lang === 'id' ? 'id-ID' : 'en-US'
  const f = (x: number, d: number) => x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })
  const terkunci = tebakan !== null
  const keduanya = dicoba.has(40) && dicoba.has(80)

  const periksaSelesai = (d: ReadonlySet<number>, alat: boolean) => {
    if (!selesai && d.has(40) && d.has(80) && alat) {
      setSelesai(true)
      onDicoba()
    }
  }
  const ubah = (t: number) => {
    setSudut(t)
    if (t === 40 || t === 80) {
      const d = new Set([...dicoba, t])
      setDicoba(d)
      periksaSelesai(d, alatDipakai)
    }
  }

  const r40 = ruasSnell(40, N, 1)
  const r80 = ruasSnell(80, N, 1)
  const tepat = tebakan === 'kurang'
  const kenop = 'h-11 min-w-11 rounded-full border-2 px-3 text-sm font-semibold disabled:opacity-40'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex w-full min-w-0 flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              <span className="min-w-28">
                {teks.labelSudut}: <span data-nilai-sudut>{sudut}°</span>
              </span>
              <input type="range" data-sudut min={0} max={85} step={1} value={sudut} disabled={!terkunci} onChange={(e) => ubah(Number(e.target.value))} className="h-11 min-w-0 flex-1 accent-violet-600 disabled:opacity-40" />
            </label>
            {[40, 80].map((t) => (
              <button key={t} type="button" data-sudut-cepat={t} disabled={!terkunci} aria-pressed={sudut === t} onClick={() => ubah(t)} className={`${kenop} ${sudut === t ? 'border-violet-600 bg-violet-600 text-white' : 'border-violet-300 bg-white text-violet-700 dark:border-violet-700 dark:bg-slate-900 dark:text-violet-200'}`}>
                {t}°
              </button>
            ))}
          </div>
          {!terkunci && <p className="text-xs text-slate-500 dark:text-slate-400">{teks.belumTebak}</p>}
          {terkunci && (
            <p className="text-sm text-slate-700 dark:text-slate-300" data-sudah-dicoba={[...dicoba].sort().join(',')}>
              {teks.sudahDicoba} {dicoba.size === 0 ? '–' : [...dicoba].sort((a, b) => a - b).map((t) => `${t}°`).join(', ')}
              {!selesai && <span className="block text-xs text-slate-500 dark:text-slate-400">{teks.syaratSelesai}</span>}
            </p>
          )}
          {keduanya && (
            <div className="space-y-2">
              <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tahapDua}</p>
              <SudutDariSinus
                lang={lang}
                contoh={teks.contohSinus}
                onDipakai={(s) => {
                  if (s === null) return
                  setAlatDipakai(true)
                  periksaSelesai(dicoba, true)
                }}
              />
            </div>
          )}
        </div>
      }
      hasil={
        keduanya && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <div className="overflow-x-auto">
              <table className="w-full text-right font-mono text-xs text-slate-800 dark:text-slate-200" data-tabel-banding>
                <caption className="pb-1 text-left font-sans text-xs font-medium text-slate-500 dark:text-slate-400">{teks.judulBanding}</caption>
                <tbody>
                  <tr>
                    <th className="px-1 text-left font-normal">sin θ₁</th>
                    <td className="px-1">{f(r40.a, 3)}</td>
                    <td className="px-1">→ {f(r80.a, 3)}</td>
                    <td className="px-1 font-semibold">×{f(r80.a / r40.a, 2)}</td>
                  </tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <th className="px-1 text-left font-normal">sin θ₂</th>
                    <td className="px-1">{f(r40.b, 3)}</td>
                    <td className="px-1">→ {f(r80.b, 3)}</td>
                    <td className="px-1 font-semibold" data-faktor-sin2>
                      ×{f(r80.b / r40.b, 2)}
                    </td>
                  </tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <th className="px-1 text-left font-normal">{teks.barisSudutBias}</th>
                    <td className="px-1">{f(r40.theta2, 1)}°</td>
                    <td className="px-1">→ {f(r80.theta2, 1)}°</td>
                    <td className="px-1 font-semibold">×{f(r80.theta2 / r40.theta2, 2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
          </div>
        ) : undefined
      }
    >
      <LingkaranSnell
        theta1={sudut}
        n={N}
        R={R_LAYAR}
        tampilAngka={terkunci}
        judul={teks.label}
        labelA="sin θ₁"
        labelB="sin θ₂"
        labelAtas={teks.labelAtas}
        labelBawah={teks.labelBawah}
        labelNormal={teks.labelNormal}
        fmtRuas={(x) => f(x / R_LAYAR, 3)}
        fmtSudut={(x) => `${f(x, 1)}°`}
      />
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
