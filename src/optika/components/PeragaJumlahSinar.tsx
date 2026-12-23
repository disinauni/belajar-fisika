import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO03 } from '../content/o03-sinar-gambar.js'
import type { lessonO03En } from '../content/en/o03-sinar-gambar.js'
import { BALOK, DINDING_TINGGI, DINDING_X, diBayang, garisContoh, LAMPU, PILIHAN_N, profilDinding, semutAwal } from '../lib/jumlah-sinar.js'
import { TombolNaikTurun, useSeretTegak } from './KenopUnit1.js'

/**
 * Peraga #3 (O03): lampu yang digambar dengan N garis (3 -> 3000).
 * Terang dinding dihitung analitik (lib/jumlah-sinar) dan tidak pernah
 * bergantung pada N: atribut `data-m11-terang-dinding` sama di semua N.
 * Garis digambar sebagai SATU <path> (murah sampai 3000 garis); makin
 * banyak garis, makin tipis dan transparan, sehingga kipas menjadi pendar.
 * Selesai: semut di bayang-bayang balok dan slider pernah di ≥3 nilai.
 */
type Teks = (typeof lessonO03)['peraga'] | (typeof lessonO03En)['peraga']

const Y = (y: number) => DINDING_TINGGI + 2 - y
const PROFIL = profilDinding()
const SIDIK_DINDING = PROFIL.map((v) => v.toFixed(3)).join(',')

export function PeragaJumlahSinar({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [iN, setIN] = useState(0)
  const [semut, setSemut] = useState(semutAwal)
  const [dikunjungi, setDikunjungi] = useState<ReadonlySet<number>>(new Set([0]))
  const [selesai, setSelesai] = useState(false)
  const diungkap = tebakan !== null
  const n = PILIHAN_N[iN] ?? 3

  const cek = (y: number, kunjung: ReadonlySet<number>) => {
    if (!diungkap || selesai) return
    if (diBayang(y) && kunjung.size >= 3) {
      setSelesai(true)
      onDicoba()
    }
  }
  const ubahN = (i: number) => {
    setIN(i)
    const k = new Set([...dikunjungi, i])
    setDikunjungi(k)
    cek(semut, k)
  }
  const ubahSemut = (y: number) => {
    const s = Math.max(0, Math.min(DINDING_TINGGI, Math.round(y)))
    setSemut(s)
    cek(s, dikunjungi)
  }
  const seret = useSeretTegak({ aktif: diungkap, dariSvgY: (yv) => DINDING_TINGGI + 2 - yv, onNilai: ubahSemut, onLangkah: (a) => ubahSemut(semut + a) })

  const garis = useMemo(() => garisContoh(n), [n])
  const d = useMemo(() => garis.map((g) => `M${LAMPU.x} ${Y(LAMPU.y)}L${g.x2.toFixed(2)} ${Y(g.y2).toFixed(2)}`).join(''), [garis])
  const tebal = n <= 3 ? 0.45 : n <= 30 ? 0.3 : n <= 300 ? 0.12 : 0.06
  const opas = n <= 30 ? 0.95 : n <= 300 ? 0.55 : 0.22

  const kena = !diBayang(semut)
  const tepat = tebakan === 'ya'
  const statusSemut = `${teks.semutDi} ${semut} cm: ${kena ? teks.kenaCahaya : teks.tidakKena}`

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            {teks.labelSlider}: <span className="font-semibold tabular-nums" data-jumlah-garis={n}>{n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}</span>
            <input
              type="range"
              min={0}
              max={PILIHAN_N.length - 1}
              step={1}
              value={iN}
              disabled={!diungkap}
              aria-valuetext={String(n)}
              data-m11-kontrol="jumlah-garis"
              onChange={(e) => ubahN(Number(e.target.value))}
              className="mt-1 block h-11 w-full accent-indigo-600 disabled:opacity-40"
            />
          </label>
          <p className="text-xs text-slate-500 dark:text-slate-400" data-label-tetap>
            {teks.garisDigambar}: {n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} · {teks.cahayaDinding}
          </p>
          <TombolNaikTurun label={teks.labelSemut} naik={teks.naik} turun={teks.turun} onNaik={() => ubahSemut(semut + 1)} onTurun={() => ubahSemut(semut - 1)} nonaktif={!diungkap} data="semut" />
        </div>
      }
      hasil={
        diungkap ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <p data-status-semut={kena ? 'kena' : 'gelap'} className="text-sm text-slate-700 dark:text-slate-300">
              {statusSemut}
            </p>
            {!kena && (
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                ✓ {teks.sudahGelap}
              </p>
            )}
            {!kena && dikunjungi.size < 3 && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.cobaSlider}</p>}
          </div>
        ) : undefined
      }
    >
      <svg role="img" aria-label={teks.label} viewBox="-6 -1 114 48" className="h-auto w-full rounded-md bg-slate-950" data-jumlah-sinar data-m11-terang-dinding={SIDIK_DINDING}>
        <defs>
          <filter id="o03-pendar" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={1.2} />
          </filter>
        </defs>
        {/* meja */}
        <line x1={-5} y1={Y(0)} x2={DINDING_X + 4} y2={Y(0)} stroke="#475569" strokeWidth={0.5} />
        {/* garis yang digambar */}
        <path d={d} stroke="#fbbf24" strokeWidth={tebal} strokeOpacity={opas} fill="none" data-garis-digambar={garis.length} />
        {/* balok */}
        <rect x={BALOK.x0} y={Y(BALOK.tinggi)} width={BALOK.x1 - BALOK.x0} height={BALOK.tinggi} fill="#78716c" stroke="#a8a29e" strokeWidth={0.3} />
        <text x={(BALOK.x0 + BALOK.x1) / 2} y={Y(0) + 3.4} textAnchor="middle" fontSize={2.6} fill="#94a3b8">
          {teks.labelBalok}
        </text>
        {/* dinding: terang dihitung analitik, sama untuk semua N */}
        {PROFIL.slice(0, -1).map((v, y) => (
          <rect key={y} x={DINDING_X} y={Y(y + 1)} width={2.4} height={1.02} fill="#fde68a" opacity={0.12 + 0.88 * v} data-terang={v > 0 ? 'terang' : 'gelap'} />
        ))}
        <line x1={DINDING_X + 2.4} y1={Y(0)} x2={DINDING_X + 2.4} y2={Y(DINDING_TINGGI)} stroke="#e2e8f0" strokeWidth={0.4} />
        <text x={DINDING_X + 1.2} y={Y(0) + 3.4} textAnchor="middle" fontSize={2.6} fill="#94a3b8">
          {teks.labelDinding}
        </text>
        {/* lampu (sumber: berpendar) */}
        <circle cx={LAMPU.x} cy={Y(LAMPU.y)} r={2.6} fill="#fde68a" filter="url(#o03-pendar)" />
        <circle cx={LAMPU.x} cy={Y(LAMPU.y)} r={1.3} fill="#fef3c7" stroke="#f59e0b" strokeWidth={0.3} />
        <text x={LAMPU.x} y={Y(LAMPU.y) + 5} textAnchor="middle" fontSize={2.6} fill="#94a3b8">
          {teks.labelLampu}
        </text>
        {/* semut */}
        <g data-semut={semut} transform={`translate(${DINDING_X - 1.6} ${Y(semut)})`}>
          {diungkap && kena && <circle r={3} fill="#fde047" opacity={0.6} filter="url(#o03-pendar)" data-semut-kilau />}
          <g transform="rotate(-90)">
            <ellipse cx={-1.5} cy={0} rx={1} ry={0.75} fill="#7c2d12" />
            <ellipse cx={0} cy={0} rx={0.7} ry={0.6} fill="#7c2d12" />
            <ellipse cx={1.3} cy={0} rx={0.8} ry={0.7} fill="#7c2d12" />
            <path d="M-0.6 -0.5 l-0.8 -1.2 M0 -0.5 l0 -1.3 M0.6 -0.5 l0.8 -1.2 M-0.6 0.5 l-0.8 1.2 M0 0.5 l0 1.3 M0.6 0.5 l0.8 1.2" stroke="#7c2d12" strokeWidth={0.25} />
          </g>
          <rect
            {...seret}
            role="slider"
            aria-label={teks.labelSemut}
            aria-valuemin={0}
            aria-valuemax={DINDING_TINGGI}
            aria-valuenow={semut}
            aria-valuetext={`${semut} cm`}
            aria-disabled={!diungkap}
            data-pegangan-semut
            x={-10}
            y={-10}
            width={20}
            height={20}
            fill="transparent"
            className="outline-none"
          />
        </g>
      </svg>
      <p className="sr-only" aria-live="polite">
        {`${teks.garisDigambar}: ${n}. ${teks.cahayaDinding}. ${diungkap ? statusSemut : ''}`}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
