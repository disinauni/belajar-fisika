import { useRef, useState, type KeyboardEvent } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO13En } from '../content/en/o13-bayangan-cermin-datar.js'
import type { lessonO13 } from '../content/o13-bayangan-cermin-datar.js'
import { cerminkanTitik, jarak, titikKenaKeMata } from '../lib/cermin-datar.js'
import type { Titik } from '../lib/sinar.js'
import { CerminArsir, KELAS_KENOP, petaDunia, SinarMaya, SinarNyata, useSeretDunia, WARNA, type Jendela } from './diagram/cermin-svg.js'

/**
 * Peraga #12 (O13): lantai kamar dari atas. Cermin x = 0 (y −30…30),
 * kelereng (30, −10), Ani (60, −40), Budi (60, 40). Diungkap: dua sinar
 * nyata ke mata Ani dan Budi, perpanjangan maya ungu bertemu di (−30, −10).
 * Tantangan paralaks: bendera tinggi di balik cermin; jendela pandang 1D
 * memetakan ARAH datang (dihitung analitik dari posisi mata) dari bayangan
 * kelereng dan puncak bendera. Selesai: bendera ≤ 1 cm dari bayangan dan
 * mata sudah di tiga posisi yang saling berjarak ≥ 20 cm. Lalu lipatan di
 * garis cermin (M11-27; reduced-motion = dua keadaan).
 */
type Teks = (typeof lessonO13)['peraga'] | (typeof lessonO13En)['peraga']

const JENDELA: Jendela = [-62, -55, 80, 55]
const A: Titik = { x: 0, y: -30 }
const B: Titik = { x: 0, y: 30 }
export const KELERENG: Titik = { x: 30, y: -10 }
const ANI: Titik = { x: 60, y: -40 }
const BUDI: Titik = { x: 60, y: 40 }
const X_MATA = 60
const BAYANGAN = cerminkanTitik(KELERENG, A, B)

/** Tiga posisi mata yang saling berjarak ≥ 20 cm? */
export const tigaPosisiTersebar = (ys: readonly number[]): boolean => {
  const urut = [...new Set(ys)].sort((a, b) => a - b)
  let n = 0
  let terakhir = -Infinity
  for (const y of urut) if (y - terakhir >= 20) { n++; terakhir = y }
  return n >= 3
}

/** Arah pandang (derajat) relatif menghadap cermin (−x). */
const arahPandang = (mata: Titik, p: Titik) => (Math.atan2(p.y - mata.y, mata.x - p.x) * 180) / Math.PI

export function PeragaDuaPengamat({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [diungkap, setDiungkap] = useState(false)
  const [tantangan, setTantangan] = useState(false)
  const [mataY, setMataY] = useState(-40)
  const [bendera, setBendera] = useState<Titik>({ x: -15, y: 20 })
  const [diuji, setDiuji] = useState<readonly number[]>([])
  const [perpanjangan, setPerpanjangan] = useState(false)
  const [pakaiPerpanjangan, setPakaiPerpanjangan] = useState(false)
  const [selesai, setSelesai] = useState(false)
  const [terlipat, setTerlipat] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)

  const evaluasi = (y: number, f: Titik) => {
    setTantangan(true)
    if (jarak(f, BAYANGAN) > 1 + 1e-9) return
    const baru = diuji.includes(y) ? diuji : [...diuji, y]
    setDiuji(baru)
    if (!selesai && tigaPosisiTersebar(baru)) {
      setSelesai(true)
      onDicoba()
    }
  }
  const aturMata = (y: number) => {
    if (!diungkap || terlipat) return
    const v = Math.max(-50, Math.min(50, Math.round(y)))
    setMataY(v)
    evaluasi(v, bendera)
  }
  const aturBendera = (p: Titik) => {
    if (!diungkap || terlipat) return
    const v = { x: Math.max(-60, Math.min(-2, Math.round(p.x))), y: Math.max(-50, Math.min(50, Math.round(p.y))) }
    setBendera(v)
    evaluasi(mataY, v)
  }
  const seretMata = useSeretDunia(svgRef, JENDELA, (p) => aturMata(p.y))
  const seretBendera = useSeretDunia(svgRef, JENDELA, aturBendera)
  const papan = (e: KeyboardEvent) => {
    const s = e.shiftKey ? 5 : 1
    const d: Record<string, Titik> = { ArrowLeft: { x: -s, y: 0 }, ArrowRight: { x: s, y: 0 }, ArrowUp: { x: 0, y: s }, ArrowDown: { x: 0, y: -s } }
    const v = d[e.key]
    if (!v) return
    e.preventDefault()
    aturBendera({ x: bendera.x + v.x, y: bendera.y + v.y })
  }

  const { ke, viewBox, lebar } = petaDunia(JENDELA)
  const t = lebar / 300
  const mata: Titik = { x: X_MATA, y: mataY }
  const kena = titikKenaKeMata(KELERENG, mata, A, B)
  const aBayangan = arahPandang(mata, BAYANGAN)
  const aBendera = arahPandang(mata, bendera)
  const berimpit = kena !== null && Math.abs(aBayangan - aBendera) < 0.6
  const tepat = tebakan === 'belakang-30'
  const umpan = teks.umpanBalikTebakan as Readonly<Record<string, string>>
  const mode2 = diungkap && !tantangan
  const tampakMaya = mode2 || perpanjangan || terlipat
  const pengamat = mode2 ? [ANI, BUDI] : [mata]
  const xCermin = ke({ x: 0, y: 0 }).x

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !diungkap ? (
          <button type="button" data-ungkap disabled={tebakan === null} onClick={() => setDiungkap(true)} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
            {teks.tombolUngkap}
          </button>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-full text-sm font-medium text-slate-700 sm:w-20 dark:text-slate-300">{teks.labelMata}</span>
              <button type="button" data-mata="ani" disabled={terlipat} onClick={() => aturMata(ANI.y)} className={KELAS_KENOP} aria-label={teks.lompatAni}>{teks.nama.ani}</button>
              <button type="button" data-mata="-5" disabled={terlipat || mataY <= -50} onClick={() => aturMata(mataY - 5)} className={KELAS_KENOP} aria-label={teks.mataKiri}>▼</button>
              <button type="button" data-mata="+5" disabled={terlipat || mataY >= 50} onClick={() => aturMata(mataY + 5)} className={KELAS_KENOP} aria-label={teks.mataKanan}>▲</button>
              <button type="button" data-mata="budi" disabled={terlipat} onClick={() => aturMata(BUDI.y)} className={KELAS_KENOP} aria-label={teks.lompatBudi}>{teks.nama.budi}</button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-full text-sm font-medium text-slate-700 sm:w-20 dark:text-slate-300">{teks.labelBendera}</span>
              <button type="button" data-bendera="kiri" disabled={terlipat} onClick={() => aturBendera({ x: bendera.x - 1, y: bendera.y })} className={KELAS_KENOP} aria-label={teks.benderaKiri}>◀</button>
              <button type="button" data-bendera="kanan" disabled={terlipat} onClick={() => aturBendera({ x: bendera.x + 1, y: bendera.y })} className={KELAS_KENOP} aria-label={teks.benderaKanan}>▶</button>
              <button type="button" data-bendera="bawah" disabled={terlipat} onClick={() => aturBendera({ x: bendera.x, y: bendera.y - 1 })} className={KELAS_KENOP} aria-label={teks.benderaBawah}>▼</button>
              <button type="button" data-bendera="atas" disabled={terlipat} onClick={() => aturBendera({ x: bendera.x, y: bendera.y + 1 })} className={KELAS_KENOP} aria-label={teks.benderaAtas}>▲</button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.petunjukKeyboard}</p>
            <div className="flex flex-wrap items-center gap-2">
              {tantangan && !terlipat && (
                <Saklar nyala={perpanjangan} onUbah={(v) => { setPerpanjangan(v); if (v) setPakaiPerpanjangan(true) }} label={teks.tampilkanPerpanjangan} />
              )}
              {selesai && (
                <button type="button" data-lipat aria-pressed={terlipat} onClick={() => setTerlipat((x) => !x)} className="min-h-11 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700">
                  {terlipat ? teks.buka : teks.lipat}
                </button>
              )}
            </div>
          </div>
        )
      }
      hasil={
        diungkap && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {umpan[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <p className="text-sm text-slate-700 dark:text-slate-300" data-posisi-diuji={[...diuji].sort((a, b) => a - b).join(',')}>
              {teks.posisiDiuji} {diuji.length === 0 ? '–' : [...diuji].sort((a, b) => a - b).map((y) => `y = ${y}`).join(', ')}
              {selesai && <span className="ml-1 font-semibold text-emerald-700 dark:text-emerald-300">✓</span>}
            </p>
          </div>
        ) : undefined
      }
    >
      <svg
        ref={svgRef}
        role="img"
        aria-label={teks.label}
        tabIndex={diungkap ? 0 : -1}
        onKeyDown={papan}
        viewBox={viewBox}
        className="h-auto w-full select-none rounded-md bg-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        data-dua-pengamat
        data-mata-y={mataY}
        data-bendera={`${bendera.x},${bendera.y}`}
        data-perpanjangan-dipakai={pakaiPerpanjangan}
        data-terlipat={terlipat}
      >
        {/* ruang di balik dinding */}
        <rect x={0} y={0} width={xCermin} height={110} fill="url(#arsir-balik)" />
        <defs>
          <pattern id="arsir-balik" width={3} height={3} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={3} stroke="#334155" strokeWidth={0.6} />
          </pattern>
        </defs>
        <text x={t * 6} y={t * 12} fill={WARNA.redup} fontSize={t * 9}>{teks.nama.balik}</text>
        <Penggaris ke={ke} t={t} tampil={mode2 || terlipat} />
        <CerminArsir a={A} b={B} ke={ke} tebal={t * 1.4} belakang={180} />

        {/* bayangan + perpanjangan maya */}
        {tampakMaya &&
          pengamat.map((m, i) => {
            const k = titikKenaKeMata(KELERENG, m, A, B)
            return k ? <SinarMaya key={i} a={k} b={BAYANGAN} ke={ke} tebal={t * 1.2} /> : null
          })}
        {(mode2 || terlipat) && <circle data-titik-bayangan cx={ke(BAYANGAN).x} cy={ke(BAYANGAN).y} r={t * 4} fill="none" stroke={WARNA.maya} strokeWidth={t} />}

        {/* bendera (di balik cermin, lebih tinggi dari cermin) */}
        <g data-bendera-benda>
          <circle cx={ke(bendera).x} cy={ke(bendera).y} r={t * 2.2} fill="#22d3ee" />
          <polygon points={`${ke(bendera).x},${ke(bendera).y} ${ke(bendera).x + t * 9},${ke(bendera).y - t * 3} ${ke(bendera).x},${ke(bendera).y - t * 6}`} fill="#22d3ee" fillOpacity={0.8} />
          {diungkap && !terlipat && <circle cx={ke(bendera).x} cy={ke(bendera).y} r={t * 10} fill="transparent" className="cursor-grab" style={{ touchAction: 'none' }} {...seretBendera} />}
        </g>

        {/* setengah lantai di depan cermin: dilipat ke balik garis cermin */}
        <g
          data-separuh-depan
          className="transition-transform duration-700 motion-reduce:transition-none"
          style={{ transform: terlipat ? 'scaleX(-1)' : 'none', transformOrigin: `${xCermin}px 0px` }}
        >
          {diungkap &&
            pengamat.map((m, i) => {
              const k = titikKenaKeMata(KELERENG, m, A, B)
              if (!k) return null
              return (
                <g key={i}>
                  <SinarNyata a={KELERENG} b={k} ke={ke} tebal={t * 1.2} />
                  <SinarNyata a={k} b={m} ke={ke} tebal={t * 1.2} />
                </g>
              )
            })}
          <circle cx={ke(KELERENG).x} cy={ke(KELERENG).y} r={t * 3.5} fill="#ef4444" stroke="#fecaca" strokeWidth={t * 0.6} data-kelereng />
          <text x={ke(KELERENG).x} y={ke(KELERENG).y + t * 10} fill={WARNA.teks} fontSize={t * 9} textAnchor="middle">{teks.nama.kelereng}</text>
          {(!diungkap || mode2
            ? [{ p: ANI, n: teks.nama.ani }, { p: BUDI, n: teks.nama.budi }]
            : [{ p: mata, n: '' }]
          ).map(({ p, n }, i) => (
            <g key={i} data-mata-benda>
              <ellipse cx={ke(p).x} cy={ke(p).y} rx={t * 4} ry={t * 2.6} fill="#f8fafc" stroke="#334155" strokeWidth={t * 0.6} />
              <circle cx={ke(p).x - t * 1.2} cy={ke(p).y} r={t * 1.4} fill="#0f172a" />
              {n && <text x={ke(p).x + t * 6} y={ke(p).y} fill={WARNA.teks} fontSize={t * 10} dominantBaseline="central">{n}</text>}
            </g>
          ))}
          {diungkap && !mode2 && !terlipat && <circle cx={ke(mata).x} cy={ke(mata).y} r={t * 10} fill="transparent" className="cursor-grab" style={{ touchAction: 'none' }} {...seretMata} />}
        </g>

        {terlipat && (
          <g data-label-lipat>
            <line x1={ke(KELERENG).x} y1={ke(KELERENG).y} x2={ke(BAYANGAN).x} y2={ke(BAYANGAN).y} stroke={WARNA.redup} strokeWidth={t * 0.6} strokeDasharray={`${t * 2} ${t * 2}`} />
            <polyline points={`${xCermin - t * 4},${ke({ x: 0, y: -10 }).y} ${xCermin - t * 4},${ke({ x: 0, y: -10 }).y - t * 4} ${xCermin},${ke({ x: 0, y: -10 }).y - t * 4}`} fill="none" stroke={WARNA.teks} strokeWidth={t * 0.6} />
            <text x={xCermin + t * 3} y={ke({ x: 0, y: -14 }).y} fill={WARNA.teks} fontSize={t * 9}>{teks.labelSiku}</text>
            <text x={ke(BAYANGAN).x} y={ke({ x: 0, y: -19 }).y} fill={WARNA.maya} fontSize={t * 9} textAnchor="middle">{teks.labelSamaJauh}</text>
          </g>
        )}
      </svg>
      {diungkap && !mode2 && (
        <JendelaPandang
          judul={teks.judulPandang}
          aBayangan={kena ? aBayangan : null}
          aBendera={aBendera}
          labelBayangan={teks.bayanganKelereng}
          labelBendera={teks.puncakBendera}
          kosong={teks.tidakTerlihat}
          status={kena === null ? '' : berimpit ? teks.berimpit : teks.terpisah}
          berimpit={berimpit}
        />
      )}
      <p className="sr-only" aria-live="polite">
        {diungkap ? teks.ringkasan.replace('{m}', String(mataY)).replace('{bx}', String(bendera.x)).replace('{by}', String(bendera.y)) : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function Penggaris({ ke, t, tampil }: { readonly ke: (p: Titik) => Titik; readonly t: number; readonly tampil: boolean }) {
  if (!tampil) return null
  const y = -10
  const a = ke({ x: -30, y })
  const m = ke({ x: 0, y })
  const b = ke({ x: 30, y })
  const dy = t * 34
  return (
    <g data-penggaris>
      {[a, m, b].map((q, i) => (
        <line key={i} x1={q.x} y1={q.y + dy - t * 3} x2={q.x} y2={q.y + dy + t * 3} stroke={WARNA.redup} strokeWidth={t * 0.6} />
      ))}
      <line x1={a.x} y1={a.y + dy} x2={b.x} y2={b.y + dy} stroke={WARNA.redup} strokeWidth={t * 0.6} />
      <text x={(a.x + m.x) / 2} y={a.y + dy + t * 9} fill={WARNA.teks} fontSize={t * 9} textAnchor="middle">30 cm</text>
      <text x={(m.x + b.x) / 2} y={a.y + dy + t * 9} fill={WARNA.teks} fontSize={t * 9} textAnchor="middle">30 cm</text>
    </g>
  )
}

function JendelaPandang({ judul, aBayangan, aBendera, labelBayangan, labelBendera, kosong, status, berimpit }: {
  readonly judul: string
  readonly aBayangan: number | null
  readonly aBendera: number
  readonly labelBayangan: string
  readonly labelBendera: string
  readonly kosong: string
  readonly status: string
  readonly berimpit: boolean
}) {
  // Arah −45°…45° dari menghadap cermin. Mata menghadap −x, jadi y+ tampak
  // di KANAN pengamat: arah positif dipetakan ke kanan strip.
  const pos = (a: number) => `${Math.max(2, Math.min(98, 50 + (a / 90) * 100))}%`
  return (
    <div className="mt-2" data-jendela-pandang data-berimpit={berimpit} data-arah-bayangan={aBayangan === null ? '' : aBayangan.toFixed(2)} data-arah-bendera={aBendera.toFixed(2)}>
      <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
        <span>{judul}</span>
        {status && <span className={berimpit ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}>{status}</span>}
      </div>
      <div className="relative mt-1 h-10 overflow-hidden rounded-md bg-slate-950 ring-1 ring-slate-700">
        <div className="absolute inset-x-0 top-5 h-px bg-slate-700" />
        <span className="absolute top-1 h-8 w-1 -translate-x-1/2 rounded bg-cyan-300" style={{ left: pos(aBendera) }} />
        {aBayangan === null ? (
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] text-slate-500">{kosong}</span>
        ) : (
          <span className="absolute top-3.5 h-3 w-3 -translate-x-1/2 rounded-full bg-red-500 ring-2 ring-red-200/60" style={{ left: pos(aBayangan) }} />
        )}
      </div>
      <div className="mt-1 flex flex-wrap gap-x-4 text-[11px]">
        <span className="text-cyan-700 dark:text-cyan-300">▮ {labelBendera}</span>
        <span className="text-red-700 dark:text-red-300">● {labelBayangan}</span>
      </div>
    </div>
  )
}
