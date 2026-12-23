import { useRef, useState, type KeyboardEvent } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../inti/components/TebakAngka.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO12En } from '../content/en/o12-hukum-pemantulan.js'
import type { lessonO12 } from '../content/o12-hukum-pemantulan.js'
import { arahKe, CERMIN_PUTAR, datangCerminPutar, normalCerminPutar, pantulCerminPutar, titikArah } from '../lib/cermin-datar.js'
import type { Titik } from '../lib/sinar.js'
import { BusurSudut, CerminArsir, GarisNormal, KELAS_KENOP, petaDunia, SinarNyata, useSeretDunia, WARNA, type Jendela } from './diagram/cermin-svg.js'

/**
 * Peraga #11 (O12): laser tetap di kiri (arah 150° dari poros), cermin
 * berporos di (0, 0), dinding di x = 30 dengan penggaris derajat (arah
 * berkas pantul dari poros). Busur menampilkan sudut datang DAN sudut
 * pantul. Tebakan TebakAngka: cermin 10° → berkas berpindah 20°. Lalu
 * tantangan dua stiker; selesai saat keduanya dikenai.
 */
type Teks = (typeof lessonO12)['peraga'] | (typeof lessonO12En)['peraga']

const JENDELA: Jendela = [-27, -7, 37, 57]
const X_DINDING = 30
const D_MIN = -15
const D_MAKS = 15
export const STIKER_O12 = [
  { id: 'A', arah: 56 },
  { id: 'B', arah: 16 },
] as const

const diDinding = (arah: number): Titik => ({ x: X_DINDING, y: X_DINDING * Math.tan((arah * Math.PI) / 180) })

export function PeragaCerminPutar({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [diungkap, setDiungkap] = useState(false)
  const [delta, setDelta] = useState(0)
  const [kena, setKena] = useState<ReadonlySet<string>>(new Set())
  const [selesai, setSelesai] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)

  const atur = (d: number) => {
    if (!diungkap) return
    const v = Math.max(D_MIN, Math.min(D_MAKS, Math.round(d)))
    setDelta(v)
    const b = pantulCerminPutar(v)
    const s = STIKER_O12.find((x) => x.arah === b)
    if (s && !kena.has(s.id)) {
      const baru = new Set([...kena, s.id])
      setKena(baru)
      if (!selesai && baru.size === STIKER_O12.length) {
        setSelesai(true)
        onDicoba()
      }
    }
  }
  const seret = useSeretDunia(svgRef, JENDELA, (p) => {
    let a = arahKe({ x: 0, y: 0 }, p)
    if (a > 90 && a < 270) a -= 180
    else if (a >= 270) a -= 360
    atur(a)
  })
  const papan = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? -1 : 0
    if (d === 0) return
    e.preventDefault()
    atur(delta + d)
  }

  const { ke, viewBox, lebar } = petaDunia(JENDELA)
  const t = lebar / 300
  const P: Titik = { x: 0, y: 0 }
  const n = normalCerminPutar(delta)
  const b = pantulCerminPutar(delta)
  const i = datangCerminPutar(delta)
  const laser = titikArah(P, CERMIN_PUTAR.arahLaser, 24)
  const tepat = tebakan === teks.kunciTebakan
  const umpan = teks.umpanBalikTebakan as Readonly<Record<string, string>>
  const ujungCermin = titikArah(P, delta, 13)

  const garisDinding = []
  for (let d = 0; d <= 60; d += 5) {
    const q = ke(diDinding(d))
    garisDinding.push(
      <g key={d}>
        <line x1={q.x} y1={q.y} x2={q.x + t * (d % 10 === 0 ? 9 : 5)} y2={q.y} stroke="#cbd5e1" strokeWidth={t * 0.6} />
        {d % 10 === 0 && (
          <text x={q.x + t * 11} y={q.y} fontSize={t * 9} fill="#cbd5e1" dominantBaseline="central">
            {d}°
          </text>
        )}
      </g>,
    )
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakAngka opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
      kontrol={
        !diungkap ? (
          <button type="button" data-ungkap disabled={tebakan === null} onClick={() => { setDiungkap(true); setDelta(10) }} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
            {teks.tombolUngkap}
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelCermin}:</span>
            <button type="button" data-cermin="-5" aria-label={`${teks.putarKanan} 5°`} disabled={delta <= D_MIN} onClick={() => atur(delta - 5)} className={KELAS_KENOP}>⟳ 5°</button>
            <button type="button" data-cermin="-1" aria-label={`${teks.putarKanan} 1°`} disabled={delta <= D_MIN} onClick={() => atur(delta - 1)} className={KELAS_KENOP}>⟳ 1°</button>
            <button type="button" data-cermin="+1" aria-label={`${teks.putarKiri} 1°`} disabled={delta >= D_MAKS} onClick={() => atur(delta + 1)} className={KELAS_KENOP}>⟲ 1°</button>
            <button type="button" data-cermin="+5" aria-label={`${teks.putarKiri} 5°`} disabled={delta >= D_MAKS} onClick={() => atur(delta + 5)} className={KELAS_KENOP}>⟲ 5°</button>
          </div>
        )
      }
      hasil={
        diungkap && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {umpan[String(tebakan)] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <p className="text-sm text-slate-700 dark:text-slate-300" data-stiker-kena={[...kena].sort().join(',')}>
              {teks.sudahKena}{' '}
              {STIKER_O12.map((s) => (
                <span key={s.id} className={`mr-2 inline-block ${kena.has(s.id) ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {kena.has(s.id) ? '✓' : '○'} {teks.stiker} {s.id}
                </span>
              ))}
            </p>
            {selesai && <p className="text-sm font-medium text-indigo-800 dark:text-indigo-200">{teks.pertanyaanAkhir}</p>}
          </div>
        ) : undefined
      }
    >
      <svg ref={svgRef} role="img" aria-label={teks.label} tabIndex={diungkap ? 0 : -1} onKeyDown={papan} viewBox={viewBox} className="h-auto w-full max-w-lg select-none rounded-md bg-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" data-cermin-putar data-delta={delta} data-berkas={b}>
        {/* dinding dan penggaris derajat */}
        <line x1={ke({ x: X_DINDING, y: 0 }).x} y1={ke({ x: 0, y: -6 }).y} x2={ke({ x: X_DINDING, y: 0 }).x} y2={ke({ x: 0, y: 56 }).y} stroke="#64748b" strokeWidth={t * 2.5} />
        {garisDinding}
        {STIKER_O12.map((s) => {
          const q = ke(diDinding(s.arah))
          return (
            <g key={s.id} data-stiker={s.id}>
              <rect x={q.x - t * 5} y={q.y - t * 5} width={t * 10} height={t * 10} rx={t * 2} fill={kena.has(s.id) ? WARNA.benar : '#f472b6'} />
              <text x={q.x - t * 8} y={q.y} fontSize={t * 11} fontWeight={700} fill={kena.has(s.id) ? WARNA.benar : '#f9a8d4'} textAnchor="end" dominantBaseline="central">
                {s.id}
              </text>
            </g>
          )
        })}
        {/* jejak lama sesudah diungkap */}
        {diungkap && (
          <g data-jejak-lama>
            <line x1={ke(P).x} y1={ke(P).y} x2={ke(diDinding(30)).x} y2={ke(diDinding(30)).y} stroke={WARNA.sinar} strokeOpacity={0.3} strokeWidth={t} strokeDasharray={`${t * 2} ${t * 2}`} />
            <circle cx={ke(diDinding(30)).x} cy={ke(diDinding(30)).y} r={t * 3} fill="none" stroke={WARNA.sinar} strokeOpacity={0.6} strokeWidth={t * 0.8} />
            <text x={ke(diDinding(30)).x - t * 5} y={ke(diDinding(30)).y + t * 8} fontSize={t * 8} fill={WARNA.redup} textAnchor="end">
              {teks.jejakLama}
            </text>
          </g>
        )}
        <g style={{ transform: `rotate(${-delta}deg)`, transformOrigin: `${ke(P).x}px ${ke(P).y}px` }} className="transition-transform duration-500 motion-reduce:transition-none">
          <CerminArsir a={{ x: -13, y: 0 }} b={{ x: 13, y: 0 }} ke={ke} tebal={t} belakang={270} />
        </g>
        <GarisNormal a={P} b={titikArah(P, n, 18)} ke={ke} tebal={t * 1.2} />
        <SinarNyata a={laser} b={P} ke={ke} tebal={t * 1.2} />
        <SinarNyata a={P} b={diDinding(b)} ke={ke} tebal={t * 1.2} />
        <circle cx={ke(diDinding(b)).x} cy={ke(diDinding(b)).y} r={t * 3.5} fill={WARNA.sinar} />
        <BusurSudut pusat={P} dari={n} ke={CERMIN_PUTAR.arahLaser} r={7} peta={ke} tebal={t * 1.2} warna="#fda4af" label={`${i}°`} labelR={10.5} />
        <BusurSudut pusat={P} dari={b} ke={n} r={7} peta={ke} tebal={t * 1.2} warna="#86efac" label={`${i}°`} labelR={10.5} />
        <g transform={`rotate(${-(CERMIN_PUTAR.arahLaser + 180)} ${ke(laser).x} ${ke(laser).y})`}>
          <rect x={ke(laser).x - t * 16} y={ke(laser).y - t * 3.5} width={t * 16} height={t * 7} rx={t * 1.5} fill="#475569" stroke="#cbd5e1" strokeWidth={t * 0.5} />
        </g>
        <circle cx={ke(P).x} cy={ke(P).y} r={t * 2} fill="#f8fafc" />
        {diungkap && <circle cx={ke(ujungCermin).x} cy={ke(ujungCermin).y} r={t * 6} fill="#e2e8f0" fillOpacity={0.35} stroke="#e2e8f0" strokeWidth={t * 0.8} className="cursor-grab" style={{ touchAction: 'none' }} {...seret} />}
      </svg>
      <p className="sr-only" aria-live="polite">
        {diungkap ? teks.ringkasan.replace('{d}', String(delta)).replace('{i}', String(i)).replace('{r}', String(i)).replace('{b}', String(b)) : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
