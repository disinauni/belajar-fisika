import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO24En } from '../content/en/o24-koin-cangkir.js'
import type { lessonO24 } from '../content/o24-koin-cangkir.js'
import { arahBaur, CANGKIR, ISI_MAKS, KOIN, lihatKoin, MATA_CANGKIR, SEMUA_ISI, type IsiCangkir, type Kejelasan } from '../lib/cangkir-koin.js'
import type { Titik } from '../lib/sinar.js'

/**
 * Peraga #15 (O24 ⊕ O08): cangkir buram melintang, koin di dasar, mata di
 * kiri atas. Satu kenop: tinggi isi ("tuang air"). Urutan panggung:
 *   tebak -> tuang -> koin muncul (berkas menyala, titik belok ditandai)
 *   -> ganti isi cangkir (kaca/kertas minyak/kayu).
 * Selesai (`onDicoba`) bila koin sudah terlihat dan ≥2 isi selain air dicoba.
 */
type Teks = (typeof lessonO24)['peraga'] | (typeof lessonO24En)['peraga']

export interface PeragaCangkirKoinProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

const WARNA_ISI: Readonly<Record<IsiCangkir, string>> = { air: '#38bdf8', kaca: '#a5f3fc', kertas: '#fef3c7', kayu: '#a16207' }

export function PeragaCangkirKoin({ teks, onDicoba, lang = 'id' }: PeragaCangkirKoinProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [tinggi, setTinggi] = useState(0)
  const [isi, setIsi] = useState<IsiCangkir>('air')
  const [terungkap, setTerungkap] = useState(false)
  const [dicoba, setDicoba] = useState<ReadonlySet<IsiCangkir>>(new Set())
  const [selesai, setSelesai] = useState(false)

  const pandang = lihatKoin(tinggi, isi)

  const ubahTinggi = (h: number) => {
    setTinggi(h)
    if (!terungkap && isi === 'air' && lihatKoin(h, 'air').bagian > 0) setTerungkap(true)
  }

  const ganti = (baru: IsiCangkir) => {
    setIsi(baru)
    if (baru === 'air') return
    const gabung = new Set([...dicoba, baru])
    setDicoba(gabung)
    if (!selesai && terungkap && gabung.size >= 2) {
      setSelesai(true)
      onDicoba()
    }
  }

  const tepat = tebakan === 'muncul'
  const fmt = (n: number) => n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 1 })
  const namaIsi = teks.isi as Readonly<Record<IsiCangkir, string>>
  const kalimat = teks.kejelasan as Readonly<Record<Kejelasan, string>>
  const kenop = 'h-11 min-w-11 rounded-full border-2 px-3 text-sm font-semibold'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-3">
          <label className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className="min-w-24">{teks.labelTuang}</span>
            <input
              type="range"
              data-tuang
              min={0}
              max={ISI_MAKS}
              step={0.1}
              value={tinggi}
              disabled={tebakan === null}
              onChange={(e) => ubahTinggi(Number(e.target.value))}
              aria-valuetext={`${fmt(tinggi)} cm`}
              className="h-11 min-w-0 flex-1 accent-sky-600 disabled:opacity-40"
            />
          </label>
          {tebakan === null && <p className="text-xs text-slate-500 dark:text-slate-400">{teks.belumTebak}</p>}
          {terungkap && (
            <div className="space-y-2">
              <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tahapDua}</p>
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label={teks.labelGanti}>
                <span className="text-sm text-slate-600 dark:text-slate-400">{teks.labelGanti}:</span>
                {SEMUA_ISI.map((i) => (
                  <button
                    key={i}
                    type="button"
                    data-ganti-isi={i}
                    aria-pressed={isi === i}
                    onClick={() => ganti(i)}
                    className={`${kenop} ${isi === i ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'}`}
                  >
                    {namaIsi[i]}
                  </button>
                ))}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300" data-sudah-dicoba={[...dicoba].join(',')}>
                {teks.sudahDicoba}{' '}
                {dicoba.size === 0 ? '–' : [...dicoba].map((i) => `${namaIsi[i]} (${kalimat[lihatKoin(tinggi, i).kejelasan]})`).join(', ')}
                {!selesai && <span className="block text-xs text-slate-500 dark:text-slate-400">{teks.syaratSelesai}</span>}
              </p>
            </div>
          )}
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
      <div className="grid gap-2 sm:grid-cols-[3fr_2fr] sm:items-start">
        <PotonganCangkir tinggi={tinggi} isi={isi} terungkap={terungkap} judul={teks.label} tandaBelok={teks.tandaBelok} />
        <InsetMata judul={teks.judulInset} isi={isi} tinggi={tinggi} kejelasan={pandang.kejelasan} naik={pandang.naik} naikKiri={pandang.naikKiri} keterangan={kalimat[pandang.kejelasan]} />
      </div>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.tinggiIsi} ({namaIsi[isi]}): {fmt(tinggi)} {teks.ringkasan.dari} {fmt(ISI_MAKS)} {teks.ringkasan.cm}. {kalimat[pandang.kejelasan]}.
      </p>
      <span hidden data-terungkap={terungkap} data-lang={lang} />
    </PanggungPeraga>
  )
}

/** Potongan melintang cangkir; dunia: x ke kanan, y ke atas, satuan cm. */
function PotonganCangkir({ tinggi, isi, terungkap, judul, tandaBelok }: { tinggi: number; isi: IsiCangkir; terungkap: boolean; judul: string; tandaBelok: string }) {
  const X0 = -13
  const Y1 = 23
  const ke = (p: Titik) => ({ x: p.x - X0, y: Y1 - p.y })
  const { lebar: W, tinggi: H, dinding: D } = CANGKIR
  const p = lihatKoin(tinggi, isi)
  const j = p.jalan
  const m = ke(MATA_CANGKIR)
  const adaIsi = tinggi > 0.05
  const k = ke({ x: KOIN.kiri, y: KOIN.y + 0.25 })
  const garis = (a: Titik, b: Titik, extra: Record<string, unknown> = {}) => {
    const A = ke(a)
    const B = ke(b)
    return <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} {...extra} />
  }

  // Jalan cahaya dari tepi kanan koin.
  const sinar: { a: Titik; b: Titik }[] = []
  let ujungUdara: Titik | null = null
  if (!(adaIsi && (isi === 'kayu' || isi === 'kertas'))) {
    const pangkal = j.belok ?? j.dari
    if (j.belok) sinar.push({ a: j.dari, b: j.belok })
    if (j.lolos) ujungUdara = MATA_CANGKIR
    else {
      // Terhenti di dinding kiri cangkir (x = 0).
      const t = (0 - pangkal.x) / (MATA_CANGKIR.x - pangkal.x)
      ujungUdara = { x: 0, y: pangkal.y + t * (MATA_CANGKIR.y - pangkal.y) }
    }
    sinar.push({ a: pangkal, b: ujungUdara })
  } else if (isi === 'kertas') {
    sinar.push({ a: j.dari, b: { x: j.dari.x, y: tinggi } })
  }
  const nyala = terungkap
  // Garis pandang dari mata melewati bibir kiri sampai dasar.
  const arahPandang = { x: 0 - MATA_CANGKIR.x, y: H - MATA_CANGKIR.y }
  const sDasar = (0 - MATA_CANGKIR.y) / arahPandang.y
  const ujungPandang = { x: MATA_CANGKIR.x + arahPandang.x * sDasar, y: 0 }

  return (
    <svg role="img" aria-label={judul} viewBox="0 0 27 24" className="h-auto w-full rounded-md bg-slate-900" data-cangkir data-isi={isi}>
      <defs>
        <filter id="asap-cangkir" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={0.25} />
        </filter>
        <clipPath id="ruang-cangkir">
          <rect x={ke({ x: 0, y: H }).x} y={ke({ x: 0, y: H }).y} width={W} height={H} />
        </clipPath>
      </defs>
      {/* garis pandang (tanpa cahaya) */}
      {garis(MATA_CANGKIR, ujungPandang, { stroke: '#94a3b8', strokeOpacity: 0.45, strokeWidth: 0.08, strokeDasharray: '0.4 0.3' })}
      {/* isi cangkir */}
      {adaIsi && (
        <rect clipPath="url(#ruang-cangkir)" x={ke({ x: 0, y: tinggi }).x} y={ke({ x: 0, y: tinggi }).y} width={W} height={tinggi} fill={WARNA_ISI[isi]} fillOpacity={isi === 'kayu' ? 1 : isi === 'kertas' ? 0.85 : 0.35} data-isi-tampak={isi} />
      )}
      {adaIsi && isi === 'kertas' && Array.from({ length: Math.floor(tinggi / 0.5) }, (_, i) => <g key={i}>{garis({ x: 0, y: 0.5 * (i + 1) }, { x: W, y: 0.5 * (i + 1) }, { stroke: '#d6d3d1', strokeWidth: 0.05 })}</g>)}
      {/* koin */}
      {!(adaIsi && isi === 'kayu') && <rect x={k.x} y={k.y} width={KOIN.kanan - KOIN.kiri} height={0.3} rx={0.1} fill="#facc15" stroke="#a16207" strokeWidth={0.05} data-koin />}
      {/* cangkir buram */}
      <path
        d={`M ${ke({ x: -D, y: H }).x} ${ke({ x: -D, y: H }).y} L ${ke({ x: -D, y: -D }).x} ${ke({ x: -D, y: -D }).y} L ${ke({ x: W + D, y: -D }).x} ${ke({ x: W + D, y: -D }).y} L ${ke({ x: W + D, y: H }).x} ${ke({ x: W + D, y: H }).y} L ${ke({ x: W, y: H }).x} ${ke({ x: W, y: H }).y} L ${ke({ x: W, y: 0 }).x} ${ke({ x: W, y: 0 }).y} L ${ke({ x: 0, y: 0 }).x} ${ke({ x: 0, y: 0 }).y} L ${ke({ x: 0, y: H }).x} ${ke({ x: 0, y: H }).y} Z`}
        fill="#e2e8f0"
        stroke="#94a3b8"
        strokeWidth={0.06}
      />
      {/* teko */}
      <g transform={`rotate(25 ${ke({ x: 8.5, y: 13 }).x} ${ke({ x: 8.5, y: 13 }).y})`} opacity={0.9}>
        <rect x={ke({ x: 7.5, y: 15 }).x} y={ke({ x: 7.5, y: 15 }).y} width={3} height={2.6} rx={0.5} fill="#64748b" />
        <path d={`M ${ke({ x: 7.5, y: 14.2 }).x} ${ke({ x: 7.5, y: 14.2 }).y} l -1.4 -0.6 l 0.1 0.5 l 1.3 0.6 Z`} fill="#64748b" />
      </g>
      {tinggi > 0.05 && tinggi < ISI_MAKS && isi === 'air' && garis({ x: 5.8, y: 13.2 }, { x: 5.8, y: tinggi }, { stroke: '#7dd3fc', strokeOpacity: 0.5, strokeWidth: 0.12 })}
      {/* sinar */}
      {sinar.map((r, i) => (
        <g key={i} data-garis="nyata">
          {nyala && garis(r.a, r.b, { stroke: '#fbbf24', strokeOpacity: 0.5, strokeWidth: 0.5, filter: 'url(#asap-cangkir)' })}
          {garis(r.a, r.b, { stroke: '#fbbf24', strokeWidth: 0.1, strokeLinecap: 'round' })}
        </g>
      ))}
      {adaIsi &&
        isi === 'kertas' &&
        arahBaur(9).map((sd, i) => {
          const r = (sd * Math.PI) / 180
          const a = { x: j.dari.x, y: tinggi }
          return <g key={i}>{garis(a, { x: a.x + Math.cos(r) * 2.2, y: a.y + Math.sin(r) * 2.2 }, { stroke: '#fbbf24', strokeOpacity: 0.55, strokeWidth: 0.07 })}</g>
        })}
      {/* titik belok */}
      {nyala && j.belok && adaIsi && (isi === 'air' || isi === 'kaca') && (
        <g data-tanda-belok>
          <circle cx={ke(j.belok).x} cy={ke(j.belok).y} r={0.55} fill="none" stroke="#f472b6" strokeWidth={0.1} />
          <text x={ke(j.belok).x + 0.9} y={ke(j.belok).y - 0.9} fontSize={0.8} textAnchor="start" fill="#f9a8d4">
            {tandaBelok}
          </text>
        </g>
      )}
      {/* mata */}
      <g data-mata>
        <ellipse cx={m.x} cy={m.y} rx={0.9} ry={0.5} fill="#f8fafc" stroke="#334155" strokeWidth={0.08} />
        <circle cx={m.x + 0.25} cy={m.y + 0.1} r={0.28} fill="#0f172a" />
      </g>
    </svg>
  )
}

/** Inset "yang terlihat dari matamu": bibir cangkir di tengah, koin naik dari baliknya. */
function InsetMata({ judul, isi, tinggi, kejelasan, naik, naikKiri, keterangan }: { judul: string; isi: IsiCangkir; tinggi: number; kejelasan: Kejelasan; naik: number; naikKiri: number; keterangan: string }) {
  const BIBIR = 34
  const K = 9 // px per derajat
  const atas = BIBIR - naik * K
  const bawah = BIBIR - naikKiri * K
  const tampak = kejelasan !== 'tidak'
  const adaIsi = tinggi > 0.05
  return (
    <div>
      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <svg viewBox="0 0 100 60" className="mt-1 h-auto w-full rounded-md ring-1 ring-slate-700" data-inset-koin data-kejelasan={kejelasan} aria-hidden="true">
        <defs>
          <filter id="kabur-koin" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={4} />
          </filter>
        </defs>
        {/* dinding dalam cangkir yang tampak di atas bibir */}
        <rect x={0} y={0} width={100} height={BIBIR} fill="#cbd5e1" />
        {adaIsi && <rect x={0} y={0} width={100} height={BIBIR} fill={WARNA_ISI[isi]} fillOpacity={isi === 'kayu' ? 1 : isi === 'kertas' ? 0.8 : 0.3} />}
        {tampak && (
          <ellipse
            cx={50}
            cy={(atas + bawah) / 2}
            rx={22}
            ry={Math.max(2, (bawah - atas) / 2)}
            fill="#facc15"
            stroke="#a16207"
            strokeWidth={1}
            opacity={kejelasan === 'kabur' ? 0.55 : 1}
            filter={kejelasan === 'kabur' ? 'url(#kabur-koin)' : undefined}
            className="transition-[cy] duration-150 motion-reduce:transition-none"
          />
        )}
        {/* badan cangkir di depan, menutupi apa pun di bawah bibir */}
        <rect x={0} y={BIBIR} width={100} height={60 - BIBIR} fill="#e2e8f0" />
        <rect x={0} y={BIBIR - 1} width={100} height={2} fill="#94a3b8" />
      </svg>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400" data-keterangan-inset>
        {keterangan}
      </p>
    </div>
  )
}
