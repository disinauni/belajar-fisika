import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO04 } from '../content/o04-bayang-bayang.js'
import type { lessonO04En } from '../content/en/o04-bayang-bayang.js'
import { daerah, fraksiTerlihat, PANJANG_MAKS, PANJANG_MIN, PERAGA, SEMUT_MAKS, type Daerah } from '../lib/bayang-bayang.js'
import { TombolNaikTurun, useSeretTegak } from './KenopUnit1.js'

/**
 * Peraga #4 (O04): lampu batang yang bisa dipanjangkan, bola, dinding.
 * Terang tiap pita dinding = fraksi lampu yang terlihat (lib/bayang-bayang),
 * penumbra diberi arsir diagonal (makna tidak hanya lewat warna). Sinar
 * tepi sengaja TIDAK digambar (supaya L1 tetap pekerjaan pelajar).
 * Inset "yang dilihat semut": lampu dan bola dari tempat semut berdiri,
 * bola menutupi lampu seperti gerhana kecil.
 * Selesai: semut pernah di ketiga daerah dengan lampu ≥ 10 cm.
 */
type Teks = (typeof lessonO04)['peraga'] | (typeof lessonO04En)['peraga']

const Y = (y: number) => -y
const PITA = 0.5
const SEMUA_DAERAH: readonly Daerah[] = ['utuh', 'sebagian', 'tidak']

export function PeragaLampuMelebar({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [panjang, setPanjang] = useState(PANJANG_MIN)
  const [pernahPanjang, setPernahPanjang] = useState(false)
  const [semut, setSemut] = useState(0)
  const [dicapai, setDicapai] = useState<ReadonlySet<Daerah>>(new Set())
  const [selesai, setSelesai] = useState(false)
  const diungkap = tebakan !== null

  const catat = (y: number, L: number) => {
    if (!diungkap || L < 10 || selesai) return
    const d = daerah(y, L)
    if (dicapai.has(d)) return
    const baru = new Set([...dicapai, d])
    setDicapai(baru)
    if (SEMUA_DAERAH.every((x) => baru.has(x))) {
      setSelesai(true)
      onDicoba()
    }
  }
  const ubahPanjang = (L: number) => {
    setPanjang(L)
    if (L >= 10) setPernahPanjang(true)
    catat(semut, L)
  }
  const ubahSemut = (y: number) => {
    const s = Math.max(-SEMUT_MAKS, Math.min(SEMUT_MAKS, Math.round(y)))
    setSemut(s)
    catat(s, panjang)
  }
  const seret = useSeretTegak({ aktif: diungkap, dariSvgY: (yv) => -yv, onNilai: ubahSemut, onLangkah: (a) => ubahSemut(semut + a) })

  const pita = useMemo(() => {
    const p: { y: number; f: number }[] = []
    for (let y = -SEMUT_MAKS - 2; y < SEMUT_MAKS + 2; y += PITA) p.push({ y, f: fraksiTerlihat(y + PITA / 2, panjang) })
    return p
  }, [panjang])

  const dSemut = daerah(semut, panjang)
  const namaDaerah = teks.daerah as Readonly<Record<Daerah, string>>
  const tepat = tebakan === 'pekat-mengecil'
  const W = PERAGA.dindingX
  const fmtL = (L: number) => `${L.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} cm`

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            {teks.labelSlider}: <span className="font-semibold tabular-nums" data-panjang-lampu={panjang}>{fmtL(panjang)}</span>
            <input
              type="range"
              min={PANJANG_MIN}
              max={PANJANG_MAKS}
              step={1}
              value={panjang}
              disabled={!diungkap}
              aria-valuetext={fmtL(panjang)}
              data-m11-kontrol="panjang-lampu"
              onChange={(e) => ubahPanjang(Number(e.target.value))}
              className="mt-1 block h-11 w-full accent-indigo-600 disabled:opacity-40"
            />
          </label>
          <TombolNaikTurun label={teks.labelSemut} naik={teks.naik} turun={teks.turun} onNaik={() => ubahSemut(semut + 1)} onTurun={() => ubahSemut(semut - 1)} nonaktif={!diungkap} data="semut" />
        </div>
      }
      hasil={
        diungkap ? (
          <div className="space-y-2">
            {!pernahPanjang ? (
              <p className="text-sm text-slate-800 dark:text-slate-200">{teks.panjangkan}</p>
            ) : (
              <>
                <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                  {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
                </HasilTebakan>
                <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
                <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
                {panjang < 10 && <p className="text-sm text-amber-800 dark:text-amber-200">{teks.syaratPanjang}</p>}
                <p data-daerah-semut={dSemut} className="text-sm text-slate-700 dark:text-slate-300">
                  {teks.semutMelihat}: <span className="font-semibold">{namaDaerah[dSemut]}</span>
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {teks.sudahDicoba}{' '}
                  {SEMUA_DAERAH.map((d) => (
                    <span key={d} data-dicapai={d} data-tercapai={dicapai.has(d)} className={`mr-2 inline-block ${dicapai.has(d) ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                      {dicapai.has(d) ? '✓' : '○'} {namaDaerah[d]}
                    </span>
                  ))}
                </p>
              </>
            )}
          </div>
        ) : undefined
      }
    >
      <div className="flex flex-wrap items-start gap-3">
        <svg role="img" aria-label={teks.label} viewBox={`-8 ${-SEMUT_MAKS - 4} ${W + 18} ${2 * SEMUT_MAKS + 12}`} className="h-auto min-w-0 flex-[3_1_14rem] rounded-md bg-slate-950" data-lampu-melebar>
          <defs>
            <pattern id="o04-arsir" width={1.6} height={1.6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1={0} y1={0} x2={0} y2={1.6} stroke="#0f172a" strokeWidth={0.5} />
            </pattern>
            <filter id="o04-pendar" x="-100%" y="-50%" width="300%" height="200%">
              <feGaussianBlur stdDeviation={1} />
            </filter>
          </defs>
          {/* dinding: terang per pita */}
          {pita.map(({ y, f }) => (
            <g key={y}>
              <rect x={W} y={Y(y + PITA)} width={6} height={PITA + 0.02} fill="#fde68a" opacity={0.06 + 0.94 * f} />
              {f > 1e-9 && f < 1 - 1e-9 && <rect x={W} y={Y(y + PITA)} width={6} height={PITA + 0.02} fill="url(#o04-arsir)" />}
            </g>
          ))}
          <line x1={W + 6} y1={Y(SEMUT_MAKS + 2)} x2={W + 6} y2={Y(-SEMUT_MAKS - 2)} stroke="#e2e8f0" strokeWidth={0.4} />
          <text x={W + 3} y={Y(-SEMUT_MAKS - 2) + 4} textAnchor="middle" fontSize={2.8} fill="#94a3b8">
            {teks.labelDinding}
          </text>
          {/* bola */}
          <circle cx={PERAGA.bolaX} cy={0} r={PERAGA.r} fill="#475569" stroke="#94a3b8" strokeWidth={0.3} />
          <line x1={PERAGA.bolaX} y1={PERAGA.r} x2={PERAGA.bolaX} y2={Y(-SEMUT_MAKS - 2)} stroke="#64748b" strokeWidth={0.3} />
          <text x={PERAGA.bolaX} y={Y(-SEMUT_MAKS - 2) + 4} textAnchor="middle" fontSize={2.8} fill="#94a3b8">
            {teks.labelBola}
          </text>
          {/* lampu batang (sumber: berpendar) */}
          <rect x={-1.5} y={Y(panjang / 2) - 0.5} width={3} height={panjang + 1} rx={1.5} fill="#fde68a" filter="url(#o04-pendar)" />
          <rect x={-0.8} y={Y(panjang / 2)} width={1.6} height={panjang} rx={0.8} fill="#fef3c7" stroke="#f59e0b" strokeWidth={0.3} data-lampu={panjang} />
          <text x={0} y={Y(-SEMUT_MAKS - 2) + 4} textAnchor="middle" fontSize={2.8} fill="#94a3b8">
            {teks.labelLampu}
          </text>
          {/* semut */}
          <g transform={`translate(${W - 1.4} ${Y(semut)})`} data-semut={semut}>
            <g transform="rotate(-90)">
              <ellipse cx={-1.4} rx={0.95} ry={0.7} fill="#b45309" />
              <ellipse cx={0} rx={0.65} ry={0.55} fill="#b45309" />
              <ellipse cx={1.2} rx={0.75} ry={0.65} fill="#b45309" />
            </g>
            <rect
              {...seret}
              role="slider"
              aria-label={teks.labelSemut}
              aria-valuemin={-SEMUT_MAKS}
              aria-valuemax={SEMUT_MAKS}
              aria-valuenow={semut}
              aria-valuetext={`${semut} cm`}
              aria-disabled={!diungkap}
              data-pegangan-semut
              x={-11}
              y={-11}
              width={22}
              height={22}
              fill="transparent"
              className="outline-none"
            />
          </g>
        </svg>
        <InsetSemut semut={semut} panjang={panjang} judul={teks.judulInset} />
      </div>
      <p className="sr-only" aria-live="polite">
        {`${teks.ringkasan.lampu}: ${fmtL(panjang)}. ${teks.ringkasan.semut} ${semut} cm. ${diungkap && pernahPanjang ? `${teks.semutMelihat}: ${namaDaerah[dSemut]}.` : ''}`}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

/** Pandangan semut: arah (derajat) ke lampu dan bola, digambar sebagai langit kecil. */
function InsetSemut({ semut, panjang, judul }: { semut: number; panjang: number; judul: string }) {
  const W = PERAGA.dindingX
  const sudut = (dy: number, dx: number) => (Math.atan2(dy, dx) * 180) / Math.PI
  const atas = sudut(panjang / 2 - semut, W)
  const bawah = sudut(-panjang / 2 - semut, W)
  const pusatBola = sudut(-semut, W - PERAGA.bolaX)
  const jarak = Math.hypot(W - PERAGA.bolaX, semut)
  const rBola = (Math.asin(PERAGA.r / jarak) * 180) / Math.PI
  const tengah = (atas + bawah) / 2
  const sk = 4 // satuan inset per derajat
  const yv = (deg: number) => -(deg - tengah) * sk
  const f = fraksiTerlihat(semut, panjang)
  return (
    <figure className="flex-[1_1_7rem]">
      <figcaption className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</figcaption>
      <svg viewBox="-30 -40 60 80" className="mt-1 h-auto w-full max-w-40 rounded-md bg-slate-900" data-m11-inset-isi={f.toFixed(3)} aria-hidden="true">
        <defs>
          <filter id="o04-inset-pendar" x="-100%" y="-50%" width="300%" height="200%">
            <feGaussianBlur stdDeviation={2} />
          </filter>
          <clipPath id="o04-inset-klip">
            <rect x={-30} y={-40} width={60} height={80} />
          </clipPath>
        </defs>
        <g clipPath="url(#o04-inset-klip)">
          <rect x={-4} y={yv(atas)} width={8} height={Math.max(1, yv(bawah) - yv(atas))} rx={3} fill="#fde68a" filter="url(#o04-inset-pendar)" opacity={0.8} />
          <rect x={-2.5} y={yv(atas)} width={5} height={Math.max(1, yv(bawah) - yv(atas))} rx={2} fill="#fef3c7" />
          <circle cx={0} cy={yv(pusatBola)} r={rBola * sk} fill="#334155" stroke="#64748b" strokeWidth={0.6} />
        </g>
      </svg>
    </figure>
  )
}
