import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO02 } from '../content/o02-cahaya-lurus.js'
import type { lessonO02En } from '../content/en/o02-cahaya-lurus.js'
import { DINDING_X, GESER_MAKS, KARTU_X, LUBANG, snapMm, telusuriKartu, titikKembali } from '../lib/kartu-berlubang.js'
import { kelasAksi, TombolNaikTurun, useSeretTegak } from './KenopUnit1.js'

/**
 * Peraga #2 (O02): tiga kartu berlubang tampak samping. Urutan panggung:
 *   tebak -> kartu tengah naik 1 cm + asap menyala -> kembalikan titik
 *   terang -> matikan asap (berkas hilang dari udara, titik tetap).
 * Selesai (`onDicoba`) setelah titik kembali dengan asap menyala, lalu
 * asap dimatikan sementara titik tetap di dinding.
 */
type Teks = (typeof lessonO02)['peraga'] | (typeof lessonO02En)['peraga']

export interface PeragaKartuBerlubangProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

/** Skala tegak tampilan: 5× skala mendatar (dinyatakan di label model). */
const SKALA_Y = 5
const Y = (y: number) => -y * SKALA_Y
const TINGGI_KARTU = 3.6

export function PeragaKartuBerlubang({ teks, onDicoba, lang = 'id' }: PeragaKartuBerlubangProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [diungkap, setDiungkap] = useState(false)
  const [geser, setGeser] = useState(0)
  const [asap, setAsap] = useState(false)
  const [berkasLolosTerlihat, setBerkasLolosTerlihat] = useState(false)
  const [selesai, setSelesai] = useState(false)
  const [animasi, setAnimasi] = useState(false)

  const hasil = telusuriKartu(geser)
  const kembali = diungkap && titikKembali(geser)

  /** Dipanggil setiap kali geser atau asap berubah (nilai baru, bukan state lama). */
  const periksaSelesai = (g: number, a: boolean) => {
    if (!diungkap || selesai) return
    const k = titikKembali(g)
    if (k && a) setBerkasLolosTerlihat(true)
    if (k && !a && berkasLolosTerlihat) {
      setSelesai(true)
      onDicoba()
    }
  }

  const ubahGeser = (g: number) => {
    const s = snapMm(g)
    setAnimasi(false)
    setGeser(s)
    periksaSelesai(s, asap)
  }

  const ubahAsap = (a: boolean) => {
    setAsap(a)
    periksaSelesai(geser, a)
  }

  const seret = useSeretTegak({
    aktif: diungkap,
    dariSvgY: (yv) => -yv / SKALA_Y,
    onNilai: ubahGeser,
    onLangkah: (arah) => ubahGeser(geser + arah * 0.1),
  })

  const mm = Math.round(geser * 10)
  const posisiTeks = mm === 0 ? teks.posisi.diGaris : `${Math.abs(mm)} ${mm > 0 ? teks.posisi.diAtas : teks.posisi.diBawah}`
  const tepat = tebakan === 'gelap'

  const ringkas = [
    `${teks.ringkasan.kartu}: ${posisiTeks}.`,
    hasil.berhentiDi === 'dinding' ? teks.ringkasan.dindingTerang : `${teks.ringkasan.dindingGelap} ${hasil.berhentiDi + 1}.`,
    asap ? teks.ringkasan.asapNyala : teks.ringkasan.asapMati,
  ].join(' ')

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !diungkap ? (
          <button
            type="button"
            data-geser-1cm
            disabled={tebakan === null}
            onClick={() => {
              setAnimasi(true)
              setGeser(1)
              setAsap(true)
              setDiungkap(true)
            }}
            className={kelasAksi}
          >
            {teks.tombolGeser}
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <TombolNaikTurun label={teks.labelKartu} naik={teks.naik} turun={teks.turun} onNaik={() => ubahGeser(geser + 0.1)} onTurun={() => ubahGeser(geser - 0.1)} data="kartu" />
            <Saklar nyala={asap} onUbah={ubahAsap} label={teks.labelAsap} />
          </div>
        )
      }
      hasil={
        diungkap && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <p data-posisi-kartu={mm} className="text-sm text-slate-700 dark:text-slate-300">
              {teks.labelKartu}: <span className="font-semibold">{posisiTeks}</span>
            </p>
            {kembali && (
              <p data-titik-kembali className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                ✓ {teks.sudahKembali}
              </p>
            )}
            {kembali && (berkasLolosTerlihat || asap) && (
              <p data-tantangan-asap className="text-sm text-slate-800 dark:text-slate-200">
                {teks.tantanganAsap}
              </p>
            )}
            {kembali && !berkasLolosTerlihat && !asap && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.nyalakanAsap}</p>}
          </div>
        ) : undefined
      }
    >
      <svg role="img" aria-label={teks.label} viewBox="-8 -24 118 52" className="h-auto w-full rounded-md bg-slate-950" data-kartu-berlubang data-asap={asap ? 'nyala' : 'mati'} data-m11-terang-dinding={hasil.fraksi.toFixed(4)}>
        <defs>
          <filter id="o02-pendar" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={0.9} />
          </filter>
        </defs>
        {/* meja */}
        <line x1={-6} y1={Y(-TINGGI_KARTU) + 0.6} x2={104} y2={Y(-TINGGI_KARTU) + 0.6} stroke="#475569" strokeWidth={0.6} />
        {/* berkas (hanya terlihat dengan asap) */}
        {asap && <Berkas geser={geser} />}
        {/* bercak di permukaan tempat berkas berhenti */}
        {hasil.berhentiDi !== 'dinding' && hasil.bercakKartu && (
          <Bercak x={KARTU_X[hasil.berhentiDi]} selang={hasil.bercakKartu} terang={1} />
        )}
        {/* kartu */}
        {KARTU_X.map((x, i) => {
          const pusat = i === 1 ? geser : 0
          return (
            <g
              key={x}
              data-kartu={i + 1}
              className={i === 1 && animasi ? 'transition-transform duration-[400ms] ease-out motion-reduce:transition-none' : ''}
              style={i === 1 ? { transform: `translateY(${Y(pusat)}px)` } : undefined}
            >
              <rect x={x - 0.6} y={Y(TINGGI_KARTU)} width={1.2} height={(TINGGI_KARTU - LUBANG / 2) * SKALA_Y} fill="#d6c4a8" />
              <rect x={x - 0.6} y={Y(-LUBANG / 2)} width={1.2} height={(TINGGI_KARTU - LUBANG / 2) * SKALA_Y} fill="#d6c4a8" />
            </g>
          )
        })}
        {/* pegangan seret kartu tengah: area lebar supaya mudah disentuh */}
        <rect
          {...seret}
          role="slider"
          aria-label={teks.labelKartu}
          aria-valuemin={-GESER_MAKS * 10}
          aria-valuemax={GESER_MAKS * 10}
          aria-valuenow={mm}
          aria-valuetext={posisiTeks}
          aria-disabled={!diungkap}
          data-pegangan-kartu
          x={KARTU_X[1] - 10.5}
          y={Y(TINGGI_KARTU) - 2}
          width={21}
          height={TINGGI_KARTU * 2 * SKALA_Y + 4}
          fill="transparent"
          className="outline-none focus-visible:stroke-indigo-400"
          strokeWidth={0.5}
        />
        {/* dinding */}
        <line x1={DINDING_X} y1={Y(TINGGI_KARTU) - 2} x2={DINDING_X} y2={Y(-TINGGI_KARTU) + 0.6} stroke="#e2e8f0" strokeWidth={1.4} />
        {hasil.bercakDinding && <Bercak x={DINDING_X - 0.4} selang={hasil.bercakDinding} terang={Math.min(1, hasil.fraksi * 3)} data="dinding" />}
        {/* bohlam (sumber: berpendar) */}
        <circle cx={0} cy={0} r={2.4} fill="#fde68a" filter="url(#o02-pendar)" />
        <circle cx={0} cy={0} r={1.2} fill="#fef3c7" stroke="#f59e0b" strokeWidth={0.3} />
        <text x={0} y={Y(-TINGGI_KARTU) + 4} textAnchor="middle" fontSize={3} fill="#94a3b8">
          {teks.labelBohlam}
        </text>
        <text x={DINDING_X} y={Y(-TINGGI_KARTU) + 4} textAnchor="middle" fontSize={3} fill="#94a3b8">
          {teks.labelDinding}
        </text>
        {[1, 2, 3].map((n, i) => (
          <text key={n} x={KARTU_X[i]} y={Y(-TINGGI_KARTU) + 4} textAnchor="middle" fontSize={3} fill="#94a3b8">
            {n}
          </text>
        ))}
        <text x={-6} y={-21} fontSize={2.6} fill="#64748b">
          {lang === 'id' ? 'tampak samping' : 'side view'}
        </text>
      </svg>
      <p className="sr-only" aria-live="polite">
        {ringkas}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function Bercak({ x, selang, terang, data }: { x: number; selang: readonly [number, number]; terang: number; data?: string }) {
  const y0 = Y(selang[1])
  const y1 = Y(selang[0])
  return (
    <g data-bercak={data ?? 'kartu'}>
      <ellipse cx={x - 0.7} cy={(y0 + y1) / 2} rx={1} ry={Math.max(0.8, (y1 - y0) / 2 + 0.6)} fill="#fde047" opacity={0.55 * terang} filter="url(#o02-pendar)" />
      <rect x={x - 0.9} y={y0} width={0.6} height={Math.max(0.4, y1 - y0)} fill="#fef08a" opacity={terang} />
    </g>
  )
}

/** Jalan cahaya yang terlihat karena asap: kipas dari bohlam, dipotong kartu demi kartu. */
function Berkas({ geser }: { geser: number }) {
  const h = telusuriKartu(geser)
  const k1: readonly [number, number] = [-LUBANG / 2 / KARTU_X[0], LUBANG / 2 / KARTU_X[0]]
  const ruas: { x0: number; x1: number; k: readonly [number, number] }[] = [{ x0: KARTU_X[0], x1: KARTU_X[1], k: k1 }]
  if (h.berhentiDi !== 1) {
    const k2: readonly [number, number] = [Math.max(k1[0], (geser - LUBANG / 2) / KARTU_X[1]), Math.min(k1[1], (geser + LUBANG / 2) / KARTU_X[1])]
    ruas.push({ x0: KARTU_X[1], x1: KARTU_X[2], k: k2 })
    if (h.berhentiDi === 'dinding') ruas.push({ x0: KARTU_X[2], x1: DINDING_X, k: h.kipas })
  }
  const poli = (x0: number, x1: number, k: readonly [number, number]) =>
    `${x0},${Y(k[1] * x0)} ${x1},${Y(k[1] * x1)} ${x1},${Y(k[0] * x1)} ${x0},${Y(k[0] * x0)}`
  return (
    <g data-berkas>
      {/* cahaya bohlam ke segala arah, terlihat di asap sampai kartu pertama */}
      <polygon points={`0,0 ${KARTU_X[0]},${Y(TINGGI_KARTU)} ${KARTU_X[0]},${Y(-TINGGI_KARTU)}`} fill="#fde68a" opacity={0.16} />
      {ruas.map((r, i) => (
        <g key={i}>
          <polygon points={poli(r.x0, r.x1, r.k)} fill="#fbbf24" opacity={0.45} filter="url(#o02-pendar)" />
          <polygon points={poli(r.x0, r.x1, r.k)} fill="#fde047" opacity={0.85} />
        </g>
      ))}
    </g>
  )
}
