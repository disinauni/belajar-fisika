import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { kunciBadan, periksaTitikPantulBadan, type BagianBadan, type SpekTitikPantulBadan, type VonisDiag } from '../../lib/diag-cermin.js'
import { CerminArsir, KELAS_PILIH, KELAS_UTAMA, petaDunia, SinarNyata, WARNA, type Jendela } from './cermin-svg.js'
import { VonisDiagCermin } from './VonisDiagCermin.js'

/**
 * Diagram M12-06 `titik-pantul-badan` (#14): tampak samping, orang di depan
 * cermin dinding. Pelajar memilih titik pantul sinar batas dari ujung kaki
 * dan dari ubun-ubun di antara penanda tinggi; mesin menggambar kedua sinar
 * (i = r) ke mata. Dinilai eksak: kunci = tengah antara titik badan dan mata.
 * Jarak orang ke cermin hanya ditampilkan, tidak dipakai.
 */
export interface TeksTitikPantulBadan {
  readonly prompt: string
  readonly judulSvg: string
  readonly kaki: string
  readonly ubun: string
  readonly jarak: string
  readonly periksa: string
  readonly tepat: string
}

const X_ORANG = 150
const X_MATA = X_ORANG
const BAGIAN: readonly BagianBadan[] = ['kaki', 'ubun']

export function TitikPantulBadanCermin({ spek, teks, onSelesai, lang = 'id' }: { readonly spek: SpekTitikPantulBadan; readonly teks: TeksTitikPantulBadan; readonly onSelesai: () => void; readonly lang?: Lang }) {
  const [jawab, setJawab] = useState<Record<BagianBadan, number | null>>({ kaki: null, ubun: null })
  const [vonis, setVonis] = useState<VonisDiag | null>(null)
  const [per, setPer] = useState<Readonly<Record<BagianBadan, boolean>> | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.benar === true
  const jendela: Jendela = [-34, -14, 178, spek.tinggi + 14]
  const { ke, viewBox, lebar } = petaDunia(jendela)
  const t = lebar / 300
  const mata = { x: X_MATA, y: spek.mata }
  const k = kunciBadan(spek)

  const pilih = (b: BagianBadan, y: number) => {
    setJawab((j) => ({ ...j, [b]: y }))
    setPer(null)
  }
  const periksa = () => {
    const h = periksaTitikPantulBadan(spek, jawab)
    setVonis(h.vonis)
    setPer(h.per)
    setPercobaan((n) => n + 1)
    if (h.vonis.benar) onSelesai()
  }
  const asal = (b: BagianBadan) => ({ x: X_ORANG, y: b === 'kaki' ? 0 : spek.tinggi })

  return (
    <div data-diag="titik-pantul-badan">
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <svg role="img" aria-label={teks.judulSvg} viewBox={viewBox} className="mx-auto h-auto w-full max-w-sm rounded-md bg-slate-900">
        <rect x={0} y={0} width={ke({ x: 0, y: 0 }).x} height={ke({ x: 0, y: -14 }).y} fill="#334155" fillOpacity={0.35} />
        <line x1={ke({ x: -34, y: 0 }).x} y1={ke({ x: 0, y: 0 }).y} x2={ke({ x: 178, y: 0 }).x} y2={ke({ x: 0, y: 0 }).y} stroke={WARNA.redup} strokeWidth={t * 0.8} />
        <CerminArsir a={{ x: 0, y: 0 }} b={{ x: 0, y: spek.tinggi + 8 }} ke={ke} tebal={t} belakang={180} />
        {spek.penanda.map((y) => {
          const q = ke({ x: 0, y })
          return (
            <g key={y}>
              <circle cx={q.x} cy={q.y} r={t * 2.4} fill="#0f172a" stroke="#e2e8f0" strokeWidth={t * 0.7} />
              <text x={q.x - t * 5} y={q.y} fill={WARNA.redup} fontSize={t * 7.5} textAnchor="end" dominantBaseline="central">
                {y}
              </text>
            </g>
          )
        })}
        {/* orang: badan, kepala, mata */}
        <line x1={ke({ x: X_ORANG, y: 0 }).x} y1={ke({ x: 0, y: 0 }).y} x2={ke({ x: X_ORANG, y: spek.tinggi - 22 }).x} y2={ke({ x: 0, y: spek.tinggi - 22 }).y} stroke="#e2e8f0" strokeWidth={t * 2.2} />
        <circle cx={ke({ x: X_ORANG, y: spek.tinggi - 11 }).x} cy={ke({ x: 0, y: spek.tinggi - 11 }).y} r={ke({ x: 0, y: 0 }).y - ke({ x: 0, y: 11 }).y} fill="none" stroke="#e2e8f0" strokeWidth={t * 1.6} />
        <circle cx={ke(mata).x} cy={ke(mata).y} r={t * 2} fill="#38bdf8" />
        <text x={ke({ x: 76, y: 0 }).x} y={ke({ x: 0, y: -8 }).y} fill={WARNA.redup} fontSize={t * 8} textAnchor="middle">
          ← {teks.jarak} →
        </text>
        {BAGIAN.map((b) => {
          const y = jawab[b]
          if (y === null) return null
          const s = per?.[b]
          const warna = s === undefined ? WARNA.sinar : s ? WARNA.benar : WARNA.meleset
          const kena = { x: 0, y }
          return (
            <g key={b} data-sinar-badan={b} data-status={s === undefined ? 'belum' : s ? 'benar' : 'meleset'}>
              <SinarNyata a={asal(b)} b={kena} ke={ke} tebal={t * 1.1} warna={warna} />
              <SinarNyata a={kena} b={mata} ke={ke} tebal={t * 1.1} warna={warna} />
            </g>
          )
        })}
        {benar && (
          <g data-cermin-minimum>
            <line x1={ke({ x: 0, y: k.kaki }).x + t * 4} y1={ke({ x: 0, y: k.kaki }).y} x2={ke({ x: 0, y: k.ubun }).x + t * 4} y2={ke({ x: 0, y: k.ubun }).y} stroke={WARNA.benar} strokeWidth={t * 3} />
            <text x={ke({ x: 8, y: 0 }).x} y={ke({ x: 0, y: (k.kaki + k.ubun) / 2 }).y} fill={WARNA.benar} fontSize={t * 9} fontWeight={700} dominantBaseline="central">
              {k.ubun - k.kaki} cm
            </text>
          </g>
        )}
      </svg>

      <div className="mt-2 space-y-3">
        {BAGIAN.map((b) => (
          <div key={b} data-slot-badan={b}>
            <div className="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {b === 'kaki' ? teks.kaki : teks.ubun} (cm)
              {per && <span aria-hidden="true"> {per[b] ? '✓' : '✗'}</span>}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {spek.penanda.map((y) => (
                <button key={y} type="button" data-pilih-tinggi={y} aria-pressed={jawab[b] === y} disabled={benar} onClick={() => pilih(b, y)} className={`${KELAS_PILIH(jawab[b] === y)} min-w-11 tabular-nums`}>
                  {y}
                </button>
              ))}
            </div>
          </div>
        ))}
        <button type="button" data-periksa disabled={benar} onClick={periksa} className={KELAS_UTAMA}>
          {teks.periksa}
        </button>
      </div>
      <VonisDiagCermin vonis={vonis} percobaan={percobaan} tepat={teks.tepat} lang={lang} />
    </div>
  )
}
