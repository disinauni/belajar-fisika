import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { lessonO04 } from '../../content/o04-bayang-bayang.js'
import type { lessonO04En } from '../../content/en/o04-bayang-bayang.js'
import { ATURAN_TEPI, kenaLayar, periksaSinarTepi, SOAL_TEPI as S, type AturanTepi, type VonisTepi } from '../../lib/bayang-bayang.js'
import { labelPercobaan } from '../KenopUnit1.js'

/**
 * Diagram sinar kelas A `sinar-tepi` (M12-02) untuk L1 #4. Palet tertutup
 * empat aturan (ujung lampu -> tepi kotak); pelajar memasang dua lalu
 * memeriksa. Dinilai eksak: jumlah, jenis, perpotongan. Sesudah benar,
 * mesin menambahkan dua sinar bersilang (abu, putus-putus) dan mewarnai
 * layar dengan kisi 1 cm, bahan bacaan L2.
 */
type Teks = (typeof lessonO04)['peraga']['diag'] | (typeof lessonO04En)['peraga']['diag']

const Y = (y: number) => -y
const SILANG: readonly AturanTepi[] = ['atas-bawah', 'bawah-atas']

export function DiagSinarTepi({ teks, onSelesai, lang = 'id' }: { readonly teks: Teks; readonly onSelesai: () => void; readonly lang?: Lang }) {
  const [dipasang, setDipasang] = useState<ReadonlySet<AturanTepi>>(new Set())
  const [vonis, setVonis] = useState<VonisTepi | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.benar === true

  const togol = (a: AturanTepi) => {
    if (benar) return
    const b = new Set(dipasang)
    if (b.has(a)) b.delete(a)
    else if (b.size < 2) b.add(a)
    setDipasang(b)
    setVonis(null)
  }
  const periksa = () => {
    const v = periksaSinarTepi(dipasang)
    setVonis(v)
    if (v.benar || v.kode !== 'kosong') setPercobaan((n) => n + 1)
    if (v.benar) onSelesai()
  }

  const aturan = teks.aturan as Readonly<Record<AturanTepi, string>>
  const umpan = teks.umpanBalik as Readonly<Record<string, string>>
  const umbra = kenaLayar('atas-atas')
  const penumbra = kenaLayar('bawah-atas')
  const sinar = (a: AturanTepi) => {
    const y0 = a.startsWith('atas') ? S.lampu / 2 : -S.lampu / 2
    return { y0, y2: kenaLayar(a) }
  }
  const salahId = vonis && !vonis.benar && vonis.kode === 'bersilang'

  return (
    <div data-diag="sinar-tepi" data-diag-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <svg role="img" aria-label={teks.label} viewBox="-6 -19 80 40" className="h-auto w-full rounded-md bg-slate-950">
        <line x1={-4} y1={0} x2={S.layarX + 2} y2={0} stroke="#334155" strokeWidth={0.25} strokeDasharray="1 1" />
        {/* layar + pewarnaan sesudah benar */}
        {benar && (
          <g data-layar-diwarnai>
            <rect x={S.layarX} y={Y(penumbra)} width={1.6} height={penumbra - umbra} fill="url(#o04d-arsir)" />
            <rect x={S.layarX} y={Y(-umbra)} width={1.6} height={penumbra - umbra} fill="url(#o04d-arsir)" />
            <rect x={S.layarX} y={Y(umbra)} width={1.6} height={2 * umbra} fill="#020617" />
          </g>
        )}
        <defs>
          <pattern id="o04d-arsir" width={1.2} height={1.2} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={1.2} height={1.2} fill="#a8a29e" />
            <line x1={0} y1={0} x2={0} y2={1.2} stroke="#1e293b" strokeWidth={0.5} />
          </pattern>
        </defs>
        <line x1={S.layarX + 1.6} y1={Y(17)} x2={S.layarX + 1.6} y2={Y(-17)} stroke="#e2e8f0" strokeWidth={0.5} />
        {/* kisi 1 cm, angka tiap 3 cm */}
        {Array.from({ length: 35 }, (_, i) => i - 17).map((g) => (
          <g key={g}>
            <line x1={S.layarX + 1.6} y1={Y(g)} x2={S.layarX + (g % 3 === 0 ? 3.4 : 2.5)} y2={Y(g)} stroke="#64748b" strokeWidth={0.18} />
            {g % 3 === 0 && (
              <text x={S.layarX + 4} y={Y(g) + 0.6} fontSize={1.7} fill="#94a3b8">
                {g}
              </text>
            )}
          </g>
        ))}
        {/* sinar bersilang yang ditambahkan mesin */}
        {benar &&
          SILANG.map((a) => {
            const s = sinar(a)
            return <line key={a} x1={0} y1={Y(s.y0)} x2={S.layarX} y2={Y(s.y2)} stroke="#94a3b8" strokeWidth={0.25} strokeDasharray="1 0.6" data-sinar-mesin={a} />
          })}
        {/* sinar pelajar */}
        {[...dipasang].map((a) => {
          const s = sinar(a)
          const meleset = salahId && SILANG.includes(a)
          return (
            <line
              key={a}
              x1={0}
              y1={Y(s.y0)}
              x2={S.layarX}
              y2={Y(s.y2)}
              stroke={benar ? '#34d399' : meleset ? '#fb923c' : '#fbbf24'}
              strokeWidth={0.45}
              strokeDasharray={meleset ? '0.8 0.6' : undefined}
              data-sinar-pelajar={a}
            />
          )
        })}
        {/* kotak */}
        <rect x={S.kotakX - 1} y={Y(S.kotak / 2)} width={2} height={S.kotak} fill="#78716c" stroke="#a8a29e" strokeWidth={0.2} />
        {/* lampu batang */}
        <rect x={-0.7} y={Y(S.lampu / 2)} width={1.4} height={S.lampu} rx={0.6} fill="#fef3c7" stroke="#f59e0b" strokeWidth={0.25} />
        <text x={0} y={19} textAnchor="middle" fontSize={2} fill="#94a3b8">
          {teks.labelLampu}
        </text>
        <text x={S.kotakX} y={19} textAnchor="middle" fontSize={2} fill="#94a3b8">
          {teks.labelKotak}
        </text>
        <text x={S.layarX + 1} y={19} textAnchor="middle" fontSize={2} fill="#94a3b8">
          {teks.labelLayar}
        </text>
      </svg>
      <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">{teks.palet}</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {ATURAN_TEPI.map((a) => (
          <button
            key={a}
            type="button"
            data-aturan={a}
            aria-pressed={dipasang.has(a)}
            disabled={benar || (!dipasang.has(a) && dipasang.size >= 2)}
            onClick={() => togol(a)}
            className={`min-h-11 rounded border px-3 py-1.5 text-sm ${
              dipasang.has(a)
                ? 'border-indigo-500 bg-indigo-50 font-medium text-indigo-800 dark:border-indigo-400 dark:bg-indigo-900/30 dark:text-indigo-100'
                : 'border-slate-300 bg-white text-slate-700 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {aturan[a]}
          </button>
        ))}
      </div>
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
