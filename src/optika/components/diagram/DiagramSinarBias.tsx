import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { periksaSinarBias, SEMUA_KANDIDAT, sudutGambarKandidat, type KandidatBias, type PilihanNormal } from '../../lib/diagram-sinar-bias.js'

/**
 * Instrumen `SINAR-BIAS` biner (G1) sebagai slot `khusus` LatihanBergerbang.
 * Dua langkah: pasang normal (tegak lurus / sejajar permukaan), lalu pilih
 * satu sinar bias dari empat kandidat yang digambar. Setiap pilihan salah
 * diberi umpan balik miliknya sendiri; boleh dicoba ulang.
 */
export interface SoalSinarBias {
  readonly prompt: string
  /** Nama bahan asal (tempat cahaya datang) dan tujuan. */
  readonly asal: string
  readonly tujuan: string
  readonly sudut: number
  readonly kunci: KandidatBias
  /** 'turun' atau 'naik'. */
  readonly arah: string
  readonly umpanBalik?: Partial<Readonly<Record<KandidatBias, string>>>
  readonly umpanBalikNormal?: string
}

export interface DiagramSinarBiasProps {
  readonly soal: SoalSinarBias
  readonly onSelesai: () => void
  readonly lang?: Lang
}

const NAMA: Readonly<Record<Lang, Readonly<Record<KandidatBias, string>>>> = {
  id: { 'mendekati-normal': 'mendekati normal', 'menjauhi-normal': 'menjauhi normal', lurus: 'lurus, tidak berbelok', 'tidak-ada': 'tidak ada (dipantulkan semua)' },
  en: { 'mendekati-normal': 'towards the normal', 'menjauhi-normal': 'away from the normal', lurus: 'straight on, no bend', 'tidak-ada': 'none (all reflected)' },
}

export function DiagramSinarBias({ soal, onSelesai, lang = 'id' }: DiagramSinarBiasProps) {
  const [normal, setNormal] = useState<PilihanNormal | null>(null)
  const [pilihan, setPilihan] = useState<KandidatBias | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const spek = { sudut: soal.sudut, kunci: soal.kunci, arah: soal.arah === 'naik' ? ('naik' as const) : ('turun' as const) }
  const normalBenar = normal === 'tegak'
  const hasil = periksaSinarBias(spek, normal, pilihan)
  const id = lang === 'id'

  const pilihNormal = (n: PilihanNormal) => {
    if (normalBenar) return
    setNormal(n)
  }
  const pilihSinar = (k: KandidatBias) => {
    if (hasil.benar) return
    setPilihan(k)
    setPercobaan((p) => p + 1)
    if (periksaSinarBias(spek, normal, k).benar) onSelesai()
  }

  const tombol = (aktif: boolean, status: 'netral' | 'benar' | 'salah' = 'netral') =>
    `min-h-11 rounded-lg border-2 px-3 py-1.5 text-left text-sm font-medium ${
      status === 'benar'
        ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-200'
        : status === 'salah'
          ? 'border-red-400 bg-red-50 text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300'
          : aktif
            ? 'border-indigo-600 bg-indigo-600 text-white'
            : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
    }`

  return (
    <div data-sinar-bias-status={hasil.benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{soal.prompt}</p>
      <GambarSinarBias soal={soal} normal={normal} pilihan={pilihan} tampilKandidat={normalBenar} nama={NAMA[lang]} />
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {id ? 'Langkah 1: pasang garis normal di titik datang' : 'Step 1: place the normal at the point where the ray arrives'}
      </p>
      <div className="mt-1 flex flex-wrap gap-2">
        {(['tegak', 'sejajar'] as const).map((n) => (
          <button key={n} type="button" data-pilih-normal={n} disabled={normalBenar} onClick={() => pilihNormal(n)} className={tombol(normal === n, normal === n ? (n === 'tegak' ? 'benar' : 'salah') : 'netral')}>
            {n === 'tegak' ? (id ? 'Tegak lurus permukaan' : 'Perpendicular to the surface') : id ? 'Sejajar permukaan' : 'Along the surface'}
          </button>
        ))}
      </div>
      {normal === 'sejajar' && (
        <p role="alert" className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {soal.umpanBalikNormal ??
            (id
              ? 'Normal berdiri tegak lurus pada permukaan, seperti tiang di lantai, bukan rebah di lantai.'
              : 'The normal stands perpendicular to the surface, like a pole on a floor, not lying along it.')}
        </p>
      )}
      {normalBenar && (
        <>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {id ? 'Langkah 2: pilih sinar yang benar' : 'Step 2: choose the correct ray'}
          </p>
          <div className="mt-1 grid gap-2 sm:grid-cols-2">
            {SEMUA_KANDIDAT.map((k, i) => (
              <button
                key={k}
                type="button"
                data-kandidat={k}
                disabled={hasil.benar}
                onClick={() => pilihSinar(k)}
                className={tombol(false, pilihan === k ? (k === soal.kunci ? 'benar' : 'salah') : 'netral')}
              >
                <span className="mr-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs text-white dark:bg-slate-200 dark:text-slate-900">{i + 1}</span>
                {NAMA[lang][k]}
              </button>
            ))}
          </div>
          {pilihan !== null && (
            <div
              role={hasil.benar ? 'status' : 'alert'}
              className={
                hasil.benar
                  ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
                  : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
              }
            >
              {hasil.benar
                ? id
                  ? 'Tepat!'
                  : 'Correct!'
                : (soal.umpanBalik?.[pilihan] ?? (id ? 'Belum tepat. Bahan mana yang membelokkan cahaya lebih kuat?' : 'Not quite. Which material bends light more strongly?'))}{' '}
              ({percobaan} {id ? 'percobaan' : percobaan === 1 ? 'attempt' : 'attempts'})
            </div>
          )}
        </>
      )}
    </div>
  )
}

/** Gambar soal: batas mendatar, sinar datang, normal pilihan, kandidat bernomor. */
function GambarSinarBias({ soal, normal, pilihan, tampilKandidat, nama }: { soal: SoalSinarBias; normal: PilihanNormal | null; pilihan: KandidatBias | null; tampilKandidat: boolean; nama: Readonly<Record<KandidatBias, string>> }) {
  const naik = soal.arah === 'naik'
  const Y = 36
  const fy = (y: number) => (naik ? 2 * Y - y : y) // cermin vertikal untuk arah naik
  const P = { x: 50, y: Y }
  const L = 30
  const rad = (d: number) => (d * Math.PI) / 180
  const datang = { x: P.x - L * Math.sin(rad(soal.sudut)), y: fy(Y - L * Math.cos(rad(soal.sudut))) }
  const ujung = (k: KandidatBias) => {
    const s = sudutGambarKandidat(k, soal.sudut)
    if (s === null) return { x: P.x + L * Math.sin(rad(soal.sudut)), y: fy(Y - L * Math.cos(rad(soal.sudut))) }
    return { x: P.x + L * Math.sin(rad(s)), y: fy(Y + L * Math.cos(rad(s))) }
  }
  const atasAsal = !naik
  return (
    <svg viewBox="0 0 100 72" className="h-auto w-full max-w-md rounded-md ring-1 ring-slate-300 dark:ring-slate-700" role="img" aria-label={`${soal.asal} → ${soal.tujuan}`} data-gambar-sinar-bias>
      <rect x={0} y={0} width={100} height={Y} fill={atasAsal ? '#bae6fd' : '#f1f5f9'} />
      <rect x={0} y={Y} width={100} height={72 - Y} fill={atasAsal ? '#f1f5f9' : '#bae6fd'} />
      <line x1={0} y1={Y} x2={100} y2={Y} stroke="#475569" strokeWidth={0.5} />
      <text x={3} y={naik ? 68 : 6} fontSize={4} fill="#0f172a">{soal.asal}</text>
      <text x={3} y={naik ? 6 : 68} fontSize={4} fill="#0f172a">{soal.tujuan}</text>
      {normal === 'tegak' && <line x1={50} y1={2} x2={50} y2={70} stroke="#334155" strokeWidth={0.5} strokeDasharray="2 1.5" data-normal="tegak" />}
      {normal === 'sejajar' && <line x1={8} y1={Y - 0.8} x2={92} y2={Y - 0.8} stroke="#dc2626" strokeWidth={0.6} strokeDasharray="2 1.5" data-normal="sejajar" />}
      {tampilKandidat &&
        SEMUA_KANDIDAT.map((k, i) => {
          const u = ujung(k)
          const dipilih = pilihan === k
          return (
            <g key={k} data-gambar-kandidat={k}>
              <line x1={P.x} y1={P.y} x2={u.x} y2={u.y} stroke={dipilih ? (k === soal.kunci ? '#059669' : '#dc2626') : '#64748b'} strokeOpacity={dipilih ? 1 : 0.6} strokeWidth={dipilih ? 1 : 0.6} strokeDasharray={dipilih ? undefined : '1.2 1'} />
              <circle cx={u.x} cy={u.y} r={2.4} fill="#1e293b" />
              <text x={u.x} y={u.y + 1.2} fontSize={3.2} textAnchor="middle" fill="#fff">
                <title>{nama[k]}</title>
                {i + 1}
              </text>
            </g>
          )
        })}
      <line x1={datang.x} y1={datang.y} x2={P.x} y2={P.y} stroke="#d97706" strokeWidth={1} markerEnd="url(#panah-sb)" />
      <defs>
        <marker id="panah-sb" viewBox="0 0 10 10" refX={10} refY={5} markerWidth={4} markerHeight={4} orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706" />
        </marker>
      </defs>
      <circle cx={P.x} cy={P.y} r={0.9} fill="#d97706" />
    </svg>
  )
}
