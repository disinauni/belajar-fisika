import { useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO11En } from '../content/en/o11-ukur-delapan-kali.js'
import type { lessonO11 } from '../content/o11-ukur-delapan-kali.js'
import { buatPercobaan, rataRata, rentang, setengahLebarBercak, sigmaBercak, titikArah } from '../lib/cermin-datar.js'
import { CerminArsir, GarisNormal, KELAS_KENOP, KELAS_UTAMA, petaDunia, SinarNyata, useSeretDunia, WARNA, type Jendela } from './diagram/cermin-svg.js'

/**
 * Peraga #10 (O11): delapan kali mengukur. Laser pada dudukan tetap
 * (sudut datang tidak ditampilkan), bercak berlebar di kertas busur.
 * Tiap "catat" menyimpan bacaan pelajar SENDIRI lalu menyalakan laser
 * lagi: dudukan bergeser (mulberry32 seed tetap, σ = 0,7°) dan penanda
 * mulai 2–5° dari tengah, sehingga rentang > 0 walau penanda tak digeser.
 * Panel M2: tabel 8 baris, plot titik, rentang dan rata-rata sesudah
 * baris ke-8. Lalu berkas sempit (1 mm) terbuka untuk 8 ukuran kedua.
 * Tebakan PRED-DIST ringan: dinilai terhadap rentang data pelajar.
 */
type Teks = (typeof lessonO11)['peraga'] | (typeof lessonO11En)['peraga']

const N = 8
/** Seed dipilih supaya kontras lebar/sempit terlihat jelas pada pembacaan yang teliti (dites). */
export const SEED_O11 = [7, 9] as const
export const LEBAR_MM = [4, 1] as const
const SKALA: readonly [number, number] = [33, 53]
const JENDELA_KERTAS: Jendela = [SKALA[0], -4, SKALA[1], 8]

export const kategoriRentang = (r: number): 'nol' | 'kecil' | 'sedang' | 'besar' => (r < 0.05 ? 'nol' : r <= 5.5 ? 'kecil' : r > 10 ? 'besar' : 'sedang')

export function PeragaDelapanUkur({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const percobaan = useMemo(() => [buatPercobaan(SEED_O11[0], N, 43, 0.7, sigmaBercak(LEBAR_MM[0])), buatPercobaan(SEED_O11[1], N, 43, 0.7, sigmaBercak(LEBAR_MM[1]))] as const, [])
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [set, setSet] = useState<0 | 1>(0)
  const [data, setData] = useState<readonly [readonly number[], readonly number[]]>([[], []])
  const [penanda, setPenanda] = useState(percobaan[0][0]?.penandaAwal ?? 40)
  const [selesai, setSelesai] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)

  const fmt = (x: number, d = 1) => x.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: 0, maximumFractionDigits: d })
  const k = data[set].length
  const setPenuh = k >= N
  const aktif = tebakan !== null && !setPenuh
  const sekarang = percobaan[set][Math.min(k, N - 1)]
  const tengah = sekarang?.tengah ?? 43
  const setengah = setengahLebarBercak(LEBAR_MM[set])

  const geser = (x: number) => {
    if (!aktif) return
    setPenanda(Math.round(Math.max(SKALA[0] + 0.5, Math.min(SKALA[1] - 0.5, x)) * 10) / 10)
  }
  const seret = useSeretDunia(svgRef, JENDELA_KERTAS, (p) => geser(p.x))
  const papan = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
    if (d === 0) return
    e.preventDefault()
    geser(penanda + d * (e.shiftKey ? 1 : 0.1))
  }
  const catat = () => {
    if (!aktif) return
    const baru: [number[], number[]] = [[...data[0]], [...data[1]]]
    baru[set].push(penanda)
    setData(baru)
    const berikut = percobaan[set][baru[set].length]
    if (berikut) setPenanda(berikut.penandaAwal)
    if (!selesai && baru[0].length >= N && baru[1].length >= N) {
      setSelesai(true)
      onDicoba()
    }
  }
  const nyalakanSempit = (nyala: boolean) => {
    if (!nyala || set === 1 || data[0].length < N) return
    setSet(1)
    setPenanda(percobaan[1][0]?.penandaAwal ?? 40)
  }

  const r1 = rentang(data[0])
  const kat = kategoriRentang(r1)
  const tepat = tebakan === kat
  const umpan = teks.umpanBalikTebakan as Readonly<Record<string, string>>

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <p className="text-sm text-slate-700 dark:text-slate-300">{teks.petunjukUkur}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" data-penanda="-1" aria-label={teks.geserKiri1} disabled={!aktif} onClick={() => geser(penanda - 1)} className={KELAS_KENOP}>−1°</button>
            <button type="button" data-penanda="-0.1" aria-label={teks.geserKiri01} disabled={!aktif} onClick={() => geser(penanda - 0.1)} className={KELAS_KENOP}>−{fmt(0.1)}°</button>
            <button type="button" data-penanda="+0.1" aria-label={teks.geserKanan01} disabled={!aktif} onClick={() => geser(penanda + 0.1)} className={KELAS_KENOP}>+{fmt(0.1)}°</button>
            <button type="button" data-penanda="+1" aria-label={teks.geserKanan1} disabled={!aktif} onClick={() => geser(penanda + 1)} className={KELAS_KENOP}>+1°</button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" data-catat disabled={!aktif} onClick={catat} className={KELAS_UTAMA}>
              {teks.catat}
            </button>
            {data[0].length >= N && <Saklar nyala={set === 1} onUbah={nyalakanSempit} label={teks.berkasSempit} nonaktif={set === 1} />}
          </div>
        </div>
      }
      hasil={
        data[0].length >= N && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {teks.dataRentang.replace('{r}', fmt(r1))} {r1 < 1 ? teks.dataTeliti : ''} {umpan[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            {data[1].length >= N && (
              <p data-bandingkan className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {teks.bandingkan.replace('{a}', fmt(r1)).replace('{b}', fmt(rentang(data[1])))}
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <Ringkas judul={teks.judulRingkas} />
      <div className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">{teks.judulKertas}</div>
      <svg
        ref={svgRef}
        role="img"
        aria-label={teks.judulKertas}
        tabIndex={aktif ? 0 : -1}
        onKeyDown={papan}
        viewBox={petaDunia(JENDELA_KERTAS).viewBox}
        className="mt-1 h-auto w-full select-none rounded-md bg-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        data-kertas-busur
        data-set={set}
        data-ke={k}
        data-penanda-nilai={penanda}
        data-tengah={tengah}
      >
        <Kertas tengah={tengah} setengah={setengah} penanda={penanda} tampakBercak={tebakan !== null && !setPenuh} label={teks.bacaan.replace('{x}', fmt(penanda))} seret={aktif ? seret : null} />
      </svg>
      <PanelData data={data} set={set} teks={teks} fmt={fmt} tebakan={tebakan} />
      <p className="sr-only" aria-live="polite">
        {aktif ? teks.ringkasan.replace('{n}', String(k + 1)).replace('{x}', fmt(penanda)) : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function Ringkas({ judul }: { readonly judul: string }) {
  const j: Jendela = [-30, -3, 30, 22]
  const { ke, viewBox, lebar } = petaDunia(j)
  const t = lebar / 300
  const P = { x: 0, y: 0 }
  // laser di kiri atas (sudut datang 43°), kertas busur seperempat lingkaran di kanan
  const busur: string[] = []
  for (let d = 0; d <= 90; d += 3) {
    const q = ke(titikArah(P, d, 20))
    busur.push(`${q.x},${q.y}`)
  }
  return (
    <svg role="img" aria-label={judul} viewBox={viewBox} className="h-auto w-full max-w-sm rounded-md bg-slate-900">
      <polyline points={busur.join(' ')} fill="none" stroke="#f1f5f9" strokeOpacity={0.6} strokeWidth={t * 3} />
      <CerminArsir a={{ x: -28, y: 0 }} b={{ x: 28, y: 0 }} ke={ke} tebal={t} belakang={270} />
      <GarisNormal a={P} b={{ x: 0, y: 21 }} ke={ke} tebal={t} />
      <SinarNyata a={titikArah(P, 133, 24)} b={P} ke={ke} tebal={t * 2.5} />
      <SinarNyata a={P} b={titikArah(P, 47, 20)} ke={ke} tebal={t * 2.5} />
      <circle cx={ke(titikArah(P, 47, 20)).x} cy={ke(titikArah(P, 47, 20)).y} r={t * 6} fill={WARNA.sinar} fillOpacity={0.5} />
    </svg>
  )
}

function Kertas({ tengah, setengah, penanda, tampakBercak, label, seret }: {
  readonly tengah: number
  readonly setengah: number
  readonly penanda: number
  readonly tampakBercak: boolean
  readonly label: string
  readonly seret: ReturnType<typeof useSeretDunia> | null
}) {
  const { ke, lebar } = petaDunia(JENDELA_KERTAS)
  const t = lebar / 300
  const garis = []
  for (let d = SKALA[0]; d <= SKALA[1]; d++) {
    const a = ke({ x: d, y: 0 })
    const b = ke({ x: d, y: d % 5 === 0 ? 1.6 : 0.8 })
    garis.push(<line key={d} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#cbd5e1" strokeWidth={t * (d % 5 === 0 ? 0.6 : 0.35)} />)
    if (d % 5 === 0)
      garis.push(
        <text key={`t${d}`} x={a.x} y={ke({ x: d, y: -1.4 }).y} fontSize={t * 9} fill="#e2e8f0" textAnchor="middle">
          {d}
        </text>,
      )
  }
  const c = ke({ x: tengah, y: 1.6 })
  const pa = ke({ x: penanda, y: -2.6 })
  const pb = ke({ x: penanda, y: 4.2 })
  return (
    <g>
      <rect x={0} y={ke({ x: 0, y: 4.5 }).y} width={lebar} height={ke({ x: 0, y: -0.2 }).y - ke({ x: 0, y: 4.5 }).y} fill="#f8fafc" fillOpacity={0.06} />
      {garis}
      {tampakBercak && (
        <g data-bercak>
          <defs>
            <radialGradient id="bercak-laser">
              <stop offset="0%" stopColor="#ef4444" stopOpacity={0.95} />
              <stop offset="45%" stopColor="#ef4444" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={c.x} cy={c.y} rx={setengah * 1.5} ry={1.9} fill="url(#bercak-laser)" />
        </g>
      )}
      <g data-penanda>
        <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke="#38bdf8" strokeWidth={t * 1.2} />
        <circle cx={pa.x} cy={pa.y} r={t * 4} fill="#38bdf8" />
        <text x={pb.x} y={pb.y - t * 3} fontSize={t * 9} fill="#7dd3fc" textAnchor={penanda > (SKALA[0] + SKALA[1]) / 2 ? 'end' : 'start'} fontWeight={600}>
          {label}
        </text>
        {seret && <rect x={pa.x - t * 12} y={pb.y} width={t * 24} height={pa.y - pb.y} fill="transparent" className="cursor-ew-resize" style={{ touchAction: 'none' }} {...seret} />}
      </g>
    </g>
  )
}

function PanelData({ data, set, teks, fmt, tebakan }: {
  readonly data: readonly [readonly number[], readonly number[]]
  readonly set: 0 | 1
  readonly teks: Teks
  readonly fmt: (x: number, d?: number) => string
  readonly tebakan: string | null
}) {
  const judul = [teks.judulSet1, teks.judulSet2]
  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-2" data-panel-m2>
      {([0, 1] as const).map((s) =>
        s === 1 && set === 0 ? null : (
          <div key={s} data-set-data={s} data-jumlah={data[s].length} className="rounded-md border border-slate-200 p-2 dark:border-slate-700">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {teks.judulTabel} · {judul[s]}
            </div>
            <ol className="mt-1 grid grid-cols-4 gap-1 text-xs tabular-nums text-slate-700 dark:text-slate-300">
              {Array.from({ length: N }, (_, i) => (
                <li key={i} className="rounded bg-slate-100 px-1 py-0.5 dark:bg-slate-800">
                  <span className="text-slate-400">{i + 1}.</span> {data[s][i] !== undefined ? `${fmt(data[s][i] ?? 0)}°` : '–'}
                </li>
              ))}
            </ol>
            <PlotTitik nilai={data[s]} tebakan={s === 0 ? tebakan : null} label={teks.tebakanmu} />
            {data[s].length >= N && (
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300" data-rentang={rentang(data[s]).toFixed(1)}>
                {teks.rentang}: <b>{fmt(rentang(data[s]))}°</b> · {teks.rataRata}: <b>{fmt(rataRata(data[s]), 2)}°</b>
              </p>
            )}
          </div>
        ),
      )}
    </div>
  )
}

/** Plot titik pada garis bilangan derajat 37–49; tebakan pelajar tampil sebagai pita selebar tebakannya. */
function PlotTitik({ nilai, tebakan, label }: { readonly nilai: readonly number[]; readonly tebakan: string | null; readonly label: string }) {
  const x0 = 37
  const x1 = 49
  const W = 240
  const X = (d: number) => ((d - x0) / (x1 - x0)) * W
  const penuh = nilai.length >= N
  const mean = rataRata(nilai)
  const lebarTebak = tebakan === 'nol' ? 0 : tebakan === 'kecil' ? 5 : tebakan === 'besar' ? 10 : null
  return (
    <svg viewBox={`-6 0 ${W + 12} 34`} className="mt-1 h-auto w-full" aria-hidden="true">
      <line x1={0} y1={22} x2={W} y2={22} stroke="#94a3b8" strokeWidth={0.8} />
      {Array.from({ length: x1 - x0 + 1 }, (_, i) => (
        <g key={i}>
          <line x1={X(x0 + i)} y1={20} x2={X(x0 + i)} y2={24} stroke="#94a3b8" strokeWidth={0.6} />
          {(x0 + i) % 2 === 1 && (
            <text x={X(x0 + i)} y={32} fontSize={7} fill="#94a3b8" textAnchor="middle">
              {x0 + i}
            </text>
          )}
        </g>
      ))}
      {penuh && lebarTebak !== null && (
        <g>
          <rect x={X(mean - lebarTebak / 2) - 0.5} y={6} width={Math.max(1, X(x0 + lebarTebak) - X(x0))} height={6} fill="#a78bfa" fillOpacity={0.3} stroke="#a78bfa" strokeWidth={0.6} strokeDasharray="2 1.5" />
          <text x={X(mean)} y={4.5} fontSize={6} fill="#a78bfa" textAnchor="middle">
            {label}
          </text>
        </g>
      )}
      {nilai.map((v, i) => {
        const sama = nilai.slice(0, i).filter((w) => Math.abs(w - v) < 0.15).length
        return <circle key={i} cx={X(v)} cy={17 - sama * 3.5} r={1.8} fill={WARNA.sinar} />
      })}
    </svg>
  )
}
