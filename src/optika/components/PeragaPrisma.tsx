import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO31En } from '../content/en/o31-prisma-dispersi.js'
import type { lessonO31 } from '../content/o31-prisma-dispersi.js'
import { adeganPrisma, DINDING, hasilPrisma, SEMUA_SUMBER, sebaran, type Sumber, type TitikDinding } from '../lib/prisma.js'
import type { Warna } from '../lib/sinar.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #21 (O31): prisma 60°, dinding jauh, tiga lampu (putih / merah
 * saja / hijau saja), prisma kedua terbalik, dan sakelar "pembesar ×10"
 * yang berlabel jujur (bawaan mati). Sinar berwarna dicampur aditif,
 * sehingga warna yang bertemu lagi tampak putih. Selesai bila lampu merah
 * sudah dicoba (pengungkapan) lalu dua prisma terpasang dengan lampu putih.
 */
type Teks = (typeof lessonO31)['peraga'] | (typeof lessonO31En)['peraga']

const WARNA_CSS: Readonly<Record<Warna, string>> = {
  putih: '#ffffff',
  merah: '#ef4444',
  jingga: '#f97316',
  kuning: '#eab308',
  hijau: '#22c55e',
  biru: '#3b82f6',
  ungu: '#8b5cf6',
}

export function PeragaPrisma({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [sumber, setSumber] = useState<Sumber>('putih')
  const [dua, setDua] = useState(false)
  const [pembesar, setPembesar] = useState(false)
  const [terungkap, setTerungkap] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const adegan = useMemo(() => adeganPrisma(sumber, dua, pembesar), [sumber, dua, pembesar])
  const hasil = useMemo(() => hasilPrisma(sumber, dua, pembesar), [sumber, dua, pembesar])
  const lebar = sebaran(hasil.dinding)
  const keadaan = sumber !== 'putih' ? 'satu' : lebar < 0.5 ? 'putih' : 'pelangi'

  const ubah = (s: Sumber, d: boolean) => {
    setSumber(s)
    setDua(d)
    const ungkap = terungkap || s === 'merah'
    if (ungkap && !terungkap) setTerungkap(true)
    if (!selesai && ungkap && d && s === 'putih') {
      setSelesai(true)
      onDicoba()
    }
  }

  const tepat = tebakan === 'merah'
  const nama = teks.sumber as Readonly<Record<Sumber, string>>
  const kenop = 'h-11 min-w-11 rounded-full border-2 px-3 text-sm font-semibold disabled:opacity-40'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={teks.labelSumber}>
            <span className="text-sm text-slate-600 dark:text-slate-400">{teks.labelSumber}:</span>
            {SEMUA_SUMBER.map((s) => (
              <button
                key={s}
                type="button"
                data-sumber={s}
                aria-pressed={sumber === s}
                disabled={tebakan === null}
                onClick={() => ubah(s, dua)}
                className={`${kenop} ${sumber === s ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'}`}
              >
                {nama[s]}
              </button>
            ))}
          </div>
          {tebakan === null && <p className="text-xs text-slate-500 dark:text-slate-400">{teks.belumTebak}</p>}
          {terungkap && (
            <>
              <button type="button" data-prisma-dua aria-pressed={dua} onClick={() => ubah(sumber, !dua)} className="min-h-11 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900">
                {dua ? teks.tombolLepas : teks.tombolPasang}
              </button>
              <p className="text-sm text-slate-800 dark:text-slate-200">{selesai ? teks.tantanganSelesai : teks.tantangan}</p>
            </>
          )}
          <div>
            <Saklar nyala={pembesar} onUbah={setPembesar} label={teks.labelPembesar} nonaktif={tebakan === null} />
            {pembesar && (
              <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300" data-peringatan-pembesar>
                {teks.peringatanPembesar}
              </p>
            )}
          </div>
        </div>
      }
      hasil={
        terungkap && tebakan !== null ? (
          <div className="space-y-1">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
          </div>
        ) : undefined
      }
    >
      <MejaOptik
        judul={teks.label}
        jendela={[-42, -62, 88, 34]}
        elemen={adegan.elemen}
        sinar={adegan.sinar}
        berasap
        campurAditif
        skalaTebal={1.3}
      />
      <InsetDinding titik={hasil.dinding} pembesar={pembesar} judul={teks.judulDinding} />
      <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200" data-keadaan-dinding={keadaan} data-jumlah-warna={hasil.dinding.length} aria-live="polite">
        {(teks.keadaanDinding as Readonly<Record<string, string>>)[keadaan]}
      </p>
      <span hidden data-lang={lang} data-dinding-x={DINDING.a.x} />
    </PanggungPeraga>
  )
}

/** Dinding dilihat dari dekat: titik tiba tiap warna, perbesaran tetap (jujur antar-keadaan). */
function InsetDinding({ titik, pembesar, judul }: { titik: readonly TitikDinding[]; pembesar: boolean; judul: string }) {
  const tengah = titik.length ? titik.reduce((s, t) => s + t.y, 0) / titik.length : 0
  const setengahLebar = pembesar ? 18 : 3
  const x = (y: number) => 50 + ((tengah - y) / setengahLebar) * 45
  return (
    <div className="mt-2">
      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <svg viewBox="0 0 100 16" className="mt-1 h-auto w-full rounded bg-black ring-1 ring-slate-700" aria-hidden="true" data-inset-dinding>
        <defs>
          <filter id="kabur-dinding" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={1.2} />
          </filter>
        </defs>
        {titik.map((t, i) => (
          <ellipse key={i} cx={x(t.y)} cy={8} rx={4} ry={5} fill={WARNA_CSS[t.warna]} filter="url(#kabur-dinding)" style={{ mixBlendMode: 'screen' }} />
        ))}
      </svg>
    </div>
  )
}
