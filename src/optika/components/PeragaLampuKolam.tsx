import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO29En } from '../content/en/o29-pemantulan-sempurna.js'
import type { lessonO29 } from '../content/o29-pemantulan-sempurna.js'
import { adeganAliran, DASAR, LUBANG, telusuriAliran } from '../lib/pemandu-cahaya.js'
import { N_BAHAN, sudutBias } from '../lib/pembiasan.js'
import { fresnel, radian, type Titik } from '../lib/sinar.js'
import { MejaOptik } from './MejaOptik.js'
import { SudutDariSinus } from './SudutDariSinus.js'

/**
 * Peraga #20 (O29 ⊕ O30). Tahap 1 "lampu kolam": satu kenop, kemiringan
 * lampu di dasar air (0°-80°). Sinar bias dan sinar pantul digambar dari
 * Snell + Fresnel: pantulan menguat perlahan, lalu 100 % di atas 48,75°.
 * Tantangan 1: berhenti di 48,3°-49,2°. Tahap 2 "air yang mengalir" (F17):
 * kenop baru jari-jari belokan aliran; selesai saat bocor pertama muncul.
 */
type Teks = (typeof lessonO29)['peraga'] | (typeof lessonO29En)['peraga']

const N = N_BAHAN.air
const MIN_T1 = 48.3
const MAKS_T1 = 49.2

export function PeragaLampuKolam({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [sudut, setSudut] = useState(20)
  const [terungkap, setTerungkap] = useState(false)
  const [t1, setT1] = useState(false)
  const [jari, setJari] = useState(20)
  const [selesai, setSelesai] = useState(false)
  const f = (x: number, d = 1) => x.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
  const terkunci = tebakan !== null

  const ubah = (s: number) => {
    const v = Math.round(Math.max(0, Math.min(80, s)) * 10) / 10
    setSudut(v)
    if (!terungkap && sudutBias(v, N, 1) === null) setTerungkap(true)
  }

  // Tantangan 1: "berhenti" = bertahan di rentang 0,6 detik (melintas saat menyeret tidak dihitung).
  useEffect(() => {
    if (t1 || !terkunci || sudut < MIN_T1 || sudut > MAKS_T1) return
    const id = window.setTimeout(() => setT1(true), 600)
    return () => window.clearTimeout(id)
  }, [sudut, t1, terkunci])

  const aliran = useMemo(() => telusuriAliran(jari), [jari])
  const adegan = useMemo(() => adeganAliran(jari), [jari])
  const ubahJari = (r: number) => {
    setJari(r)
    // Mulai di 20 cm tanpa bocor; bocor pertama = batasnya ketemu.
    if (telusuriAliran(r).bocor.length > 0 && !selesai) {
      setSelesai(true)
      onDicoba()
    }
  }

  const theta2 = sudutBias(sudut, N, 1)
  const R = fresnel(N, 1, Math.cos(radian(sudut)))
  const keadaan = theta2 === null ? 'pantul' : theta2 > 80 ? 'rebah' : 'keluar'
  const tepat = tebakan === 'pantul-semua'
  const kenop = 'h-11 min-w-11 rounded-full border-2 border-sky-300 bg-white px-3 text-sm font-semibold text-sky-700 disabled:opacity-40 dark:border-sky-700 dark:bg-slate-900 dark:text-sky-200'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex w-full min-w-0 flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              <span className="min-w-36">
                {teks.labelSudut}: <span data-nilai-sudut>{f(sudut)}°</span>
              </span>
              <input type="range" data-sudut min={0} max={80} step={0.1} value={sudut} disabled={!terkunci} onChange={(e) => ubah(Number(e.target.value))} className="h-11 min-w-0 flex-1 accent-sky-600 disabled:opacity-40" />
            </label>
            <button type="button" data-kurangi disabled={!terkunci} onClick={() => ubah(sudut - 0.1)} aria-label={teks.kurangi} className={kenop}>
              −{f(0.1)}°
            </button>
            <button type="button" data-tambahi disabled={!terkunci} onClick={() => ubah(sudut + 0.1)} aria-label={teks.tambahi} className={kenop}>
              +{f(0.1)}°
            </button>
          </div>
          {!terkunci && <p className="text-xs text-slate-500 dark:text-slate-400">{teks.belumTebak}</p>}
          {terungkap && <p className="text-sm text-slate-800 dark:text-slate-200">{t1 ? teks.tantangan1Selesai : teks.tantangan1}</p>}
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
      <GambarLampu sudut={sudut} theta2={theta2} R={R} teks={teks} />
      <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200" data-keadaan={keadaan} aria-live="polite">
        {(teks.keadaan as Readonly<Record<string, string>>)[keadaan]}
      </p>
      {t1 && (
        <div className="mt-4 space-y-2 border-t border-slate-200 pt-3 dark:border-slate-700" data-tahap-aliran>
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">{teks.judulTahap2}</div>
          <p className="text-sm text-slate-700 dark:text-slate-300">{teks.tahap2}</p>
          <MejaOptik
            judul={teks.judulTahap2}
            jendela={[-27, -29, 13, 17]}
            elemen={adegan.elemen}
            sinar={adegan.sinar}
            maksPantulan={160}
            berasap
            lapisanBawah={(ke) => {
              const b1 = ke({ x: -27, y: 17 })
              const b2 = ke({ x: LUBANG.x, y: 4 })
              const d1 = ke({ x: -20, y: DASAR })
              return (
                <g>
                  <rect x={b1.x} y={b1.y} width={b2.x - b1.x} height={b2.y - b1.y} fill="#38bdf8" fillOpacity={0.25} stroke="#e2e8f0" strokeOpacity={0.6} strokeWidth={0.2} />
                  <rect x={d1.x} y={d1.y} width={33} height={4} fill="#475569" fillOpacity={0.6} />
                </g>
              )
            }}
            lapisan={(ke) => (
              <g data-bocor={aliran.bocor.length}>
                {aliran.bocor.map((p: Titik, i) => {
                  const q = ke(p)
                  return <circle key={i} cx={q.x} cy={q.y} r={0.7} fill="#fde047" style={{ filter: 'drop-shadow(0 0 0.6px #facc15)' }} />
                })}
              </g>
            )}
          />
          <label className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className="min-w-36">
              {teks.labelJari}: {f(jari)} cm
            </span>
            <input type="range" data-jari-aliran min={1} max={20} step={0.5} value={21 - jari} onChange={(e) => ubahJari(21 - Number(e.target.value))} aria-valuetext={`${f(jari)} cm`} className="h-11 min-w-0 flex-1 accent-sky-600" />
          </label>
          <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan2}</p>
          <p className="text-sm text-slate-700 dark:text-slate-300" aria-live="polite">
            {aliran.bocor.length > 0 ? `${aliran.bocor.length} ${teks.bocor}` : teks.tanpaBocor}
          </p>
          {selesai && (
            <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200" data-batas-ketemu>
              {teks.batasKetemu}
            </p>
          )}
          <p className="pt-2 text-sm text-slate-700 dark:text-slate-300">{teks.alatPengantar}</p>
          <SudutDariSinus lang={lang} contoh={teks.contohSinus} />
        </div>
      )}
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function GambarLampu({ sudut, theta2, R, teks }: { sudut: number; theta2: number | null; R: number; teks: Teks }) {
  // Dunia: x ke kanan, y ke atas; permukaan air y = 0. viewBox 60 × 46.
  const ke = (p: Titik) => ({ x: p.x + 30, y: 18 - p.y })
  const r = radian(sudut)
  const lampu = { x: -26 * Math.sin(r), y: -26 * Math.cos(r) }
  const O = ke({ x: 0, y: 0 })
  const L = 40
  const pantul = ke({ x: L * Math.sin(r), y: -L * Math.cos(r) })
  const bias = theta2 === null ? null : ke({ x: L * Math.sin(radian(theta2)), y: L * Math.cos(radian(theta2)) })
  const lp = ke(lampu)
  const garis = (b: { x: number; y: number }, op: number, data: string) => (
    <g opacity={op} data-sinar-kolam={data}>
      <line x1={O.x} y1={O.y} x2={b.x} y2={b.y} stroke="#fbbf24" strokeOpacity={0.45} strokeWidth={1.4} filter="url(#asap-kolam)" />
      <line x1={O.x} y1={O.y} x2={b.x} y2={b.y} stroke="#fbbf24" strokeWidth={0.35} />
    </g>
  )
  return (
    <svg viewBox="0 0 60 46" role="img" aria-label={teks.label} className="h-auto w-full rounded-md bg-slate-900" data-lampu-kolam>
      <defs>
        <filter id="asap-kolam" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={0.5} />
        </filter>
        <clipPath id="klip-kolam">
          <rect x={0} y={0} width={60} height={46} />
        </clipPath>
      </defs>
      <rect x={0} y={18} width={60} height={28} fill="#38bdf8" fillOpacity={0.22} />
      <line x1={0} y1={18} x2={60} y2={18} stroke="#7dd3fc" strokeOpacity={0.7} strokeWidth={0.25} />
      <line x1={30} y1={1} x2={30} y2={45} stroke="#e2e8f0" strokeOpacity={0.6} strokeWidth={0.2} strokeDasharray="1 0.8" />
      <text x={31} y={3.5} fontSize={2} fill="#e2e8f0">
        {teks.labelNormal}
      </text>
      <text x={1.5} y={3.5} fontSize={2.2} fill="#e2e8f0">
        {teks.labelUdara}
      </text>
      <text x={1.5} y={44} fontSize={2.2} fill="#e0f2fe">
        {teks.labelAir}
      </text>
      <g clipPath="url(#klip-kolam)">
        <line x1={lp.x} y1={lp.y} x2={O.x} y2={O.y} stroke="#fbbf24" strokeOpacity={0.45} strokeWidth={1.4} filter="url(#asap-kolam)" />
        <line x1={lp.x} y1={lp.y} x2={O.x} y2={O.y} stroke="#fbbf24" strokeWidth={0.35} />
        {bias && garis(bias, Math.max(0.05, 1 - R), 'bias')}
        {garis(pantul, 0.05 + 0.95 * R, 'pantul')}
      </g>
      <g transform={`rotate(${sudut} ${lp.x} ${lp.y})`} data-lampu>
        <rect x={lp.x - 1.6} y={lp.y - 0.4} width={3.2} height={2.2} rx={0.4} fill="#64748b" />
        <rect x={lp.x - 1.6} y={lp.y - 0.8} width={3.2} height={0.5} fill="#fde047" />
      </g>
    </svg>
  )
}
