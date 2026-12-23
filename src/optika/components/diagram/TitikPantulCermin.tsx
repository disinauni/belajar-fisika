import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { titikArah } from '../../lib/cermin-datar.js'
import { periksaTitikPantul, sinarPantulPenanda, type JenisGaris, type SinarPilihan, type SpekTitikPantul, type VonisDiag } from '../../lib/diag-cermin.js'
import { CerminArsir, KELAS_PILIH, KELAS_UTAMA, petaDunia, SinarMaya, SinarNyata, WARNA, type Jendela } from './cermin-svg.js'
import { VonisDiagCermin } from './VonisDiagCermin.js'

/**
 * Diagram M12-06 `titik-pantul` (#12): pelajar memilih titik kena untuk
 * dua sinar dari benda P, mesin menggambar pantulannya (i = r, tidak
 * dinilai di sini), lalu pelajar memilih JENIS GARIS tiap perpanjangan di
 * balik cermin dan WILAYAH bayangan. Dinilai: jumlah, jenis-garis,
 * perpotongan (titik temu dihitung mesin dari sinar pelajar).
 */
export interface TeksTitikPantul {
  readonly prompt: string
  readonly judulSvg: string
  readonly sinar: string
  readonly titikKena: string
  readonly jenisGaris: string
  readonly garis: Readonly<Record<JenisGaris, string>>
  readonly wilayah: string
  readonly namaWilayah: Readonly<Record<string, string>>
  readonly periksa: string
  readonly tepat: string
}

const JENDELA: Jendela = [-48, -30, 42, 30]
const JENIS: readonly JenisGaris[] = ['penuh', 'putus', 'tanpa']

export function TitikPantulCermin({ spek, teks, onSelesai, lang = 'id' }: { readonly spek: SpekTitikPantul; readonly teks: TeksTitikPantul; readonly onSelesai: () => void; readonly lang?: Lang }) {
  const [sinar, setSinar] = useState<SinarPilihan[]>([
    { titik: null, garis: null },
    { titik: null, garis: null },
  ])
  const [wilayah, setWilayah] = useState<string | null>(null)
  const [vonis, setVonis] = useState<VonisDiag | null>(null)
  const [perSinar, setPerSinar] = useState<readonly boolean[] | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.benar === true
  const { ke, viewBox, lebar } = petaDunia(JENDELA)
  const t = lebar / 300

  const ubah = (k: number, isi: Partial<SinarPilihan>) => {
    setSinar((s) => s.map((x, i) => (i === k ? { ...x, ...isi } : x)))
    setPerSinar(null)
  }
  const periksa = () => {
    const h = periksaTitikPantul(spek, sinar, wilayah)
    setVonis(h.vonis)
    setPerSinar(h.perSinar)
    setPercobaan((n) => n + 1)
    if (h.vonis.benar) onSelesai()
  }

  return (
    <div data-diag="titik-pantul">
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <svg role="img" aria-label={teks.judulSvg} viewBox={viewBox} className="h-auto w-full max-w-md rounded-md bg-slate-900">
        <rect x={0} y={0} width={ke({ x: 0, y: 0 }).x} height={60} fill="#334155" fillOpacity={0.35} />
        <CerminArsir a={{ x: 0, y: spek.cermin.bawah }} b={{ x: 0, y: spek.cermin.atas }} ke={ke} tebal={t} belakang={180} />
        {spek.wilayah.map((w) => {
          const q = ke(w)
          const dipilih = wilayah === w.id
          return (
            <g key={w.id} data-wilayah-penanda={w.id}>
              <circle cx={q.x} cy={q.y} r={t * 4.5} fill={dipilih ? WARNA.maya : 'none'} fillOpacity={0.4} stroke={WARNA.maya} strokeWidth={t * 0.8} strokeDasharray={`${t * 2} ${t * 1.5}`} />
            </g>
          )
        })}
        {spek.penanda.map((y, i) => {
          const q = ke({ x: 0, y })
          return <circle key={i} cx={q.x} cy={q.y} r={t * 2.6} fill="#0f172a" stroke="#e2e8f0" strokeWidth={t * 0.8} />
        })}
        {sinar.map((s, k) => {
          if (s.titik === null) return null
          const { kena, arah } = sinarPantulPenanda(spek, s.titik)
          const status = perSinar?.[k]
          const warna = status === undefined ? WARNA.sinar : status ? WARNA.benar : WARNA.meleset
          const lanjut = titikArah(kena, arah, 40)
          const balik = titikArah(kena, arah + 180, 60)
          return (
            <g key={k} data-sinar-siswa={k} data-status={status === undefined ? 'belum' : status ? 'benar' : 'meleset'}>
              <SinarNyata a={spek.benda} b={kena} ke={ke} tebal={t} warna={warna} />
              <SinarNyata a={kena} b={lanjut} ke={ke} tebal={t} warna={warna} />
              {s.garis === 'putus' && <SinarMaya a={kena} b={balik} ke={ke} tebal={t} />}
              {s.garis === 'penuh' && <SinarNyata a={kena} b={balik} ke={ke} tebal={t} warna={warna} panah={false} />}
            </g>
          )
        })}
        <circle cx={ke(spek.benda).x} cy={ke(spek.benda).y} r={t * 3} fill="#f97316" />
        <text x={ke(spek.benda).x + t * 6} y={ke(spek.benda).y} fill={WARNA.teks} fontSize={t * 12} fontWeight={700} dominantBaseline="central">
          P
        </text>
      </svg>

      <div className="mt-2 space-y-3">
        {sinar.map((s, k) => (
          <div key={k} className="rounded-md border border-slate-200 p-2 dark:border-slate-700" data-slot-sinar={k}>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {teks.sinar} {k + 1}
              {perSinar && <span aria-hidden="true"> {perSinar[k] ? '✓' : '✗'}</span>}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="w-full text-xs text-slate-500 dark:text-slate-400">{teks.titikKena} (y, cm)</span>
              {spek.penanda.map((y, i) => (
                <button key={i} type="button" data-pilih-titik={i} aria-pressed={s.titik === i} disabled={benar} onClick={() => ubah(k, { titik: i })} className={`${KELAS_PILIH(s.titik === i)} min-w-11 tabular-nums`}>
                  {y > 0 ? `+${y}` : y}
                </button>
              ))}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="w-full text-xs text-slate-500 dark:text-slate-400">{teks.jenisGaris}</span>
              {JENIS.map((j) => (
                <button key={j} type="button" data-pilih-garis={j} aria-pressed={s.garis === j} disabled={benar} onClick={() => ubah(k, { garis: j })} className={KELAS_PILIH(s.garis === j)}>
                  {teks.garis[j]}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div>
          <div className="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-300">{teks.wilayah}</div>
          <div className="flex flex-wrap gap-1.5">
            {spek.wilayah.map((w) => (
              <button key={w.id} type="button" data-pilih-wilayah={w.id} aria-pressed={wilayah === w.id} disabled={benar} onClick={() => { setWilayah(w.id); setPerSinar(null) }} className={KELAS_PILIH(wilayah === w.id)}>
                {teks.namaWilayah[w.id] ?? w.id}
              </button>
            ))}
          </div>
        </div>
        <button type="button" data-periksa disabled={benar} onClick={periksa} className={KELAS_UTAMA}>
          {teks.periksa}
        </button>
      </div>
      <VonisDiagCermin vonis={vonis} percobaan={percobaan} tepat={teks.tepat} lang={lang} />
    </div>
  )
}
