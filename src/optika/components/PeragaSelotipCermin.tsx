import { useState, type MouseEvent, type ReactNode } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO15En } from '../content/en/o15-medan-pandang-cermin.js'
import type { lessonO15 } from '../content/o15-medan-pandang-cermin.js'
import { rentangTerlihat, seluruhBadanTerlihat } from '../lib/cermin-datar.js'
import type { Titik } from '../lib/sinar.js'
import { KELAS_KENOP, SinarMaya, SinarNyata, WARNA } from './diagram/cermin-svg.js'

/**
 * Peraga #14 (O15): tampak samping. Anak 160 cm, mata 150 cm, cermin
 * dinding di x = 0 dengan dua selotip (bukaan awal 125–175 cm). Kerucut
 * medan pandang (M11-28): dua sinar batas dari tepi bukaan ke mata,
 * diteruskan mundur ke badan, perpanjangan maya ke bayangan mata.
 * Jarak mendatar digambar setengah skala (afin x: titik pantul dan
 * kesimetrian i = r tetap). Inset "yang dilihat": sudut pandang sebenarnya,
 * bingkai ∝ 1/d dan bayangan ∝ 1/(2d), jadi keduanya mengecil bersama.
 * Selesai: seluruh badan terlihat dengan bukaan ≤ 82 cm, lalu jarak diubah
 * dan masih seluruh badan terlihat.
 */
type Teks = (typeof lessonO15)['peraga'] | (typeof lessonO15En)['peraga']

export const ANAK = { tinggi: 160, mata: 150 } as const
const BATAS_BUKAAN = 82
const SKALA_X = 0.5
const X0 = -170
const X1 = 170
const Y0 = -16
const Y1 = 215
const LEBAR = X1 - X0
const T = LEBAR / 300

/** Peta dunia (cm) → SVG, dengan jarak mendatar setengah skala. */
const ke = (p: Titik): Titik => ({ x: p.x * SKALA_X - X0, y: Y1 - p.y })

/** Siap dinilai: seluruh badan terlihat dengan bukaan ≤ 82 cm. */
export const bukaanCukup = (bawah: number, atas: number): boolean => seluruhBadanTerlihat(ANAK.tinggi, ANAK.mata, bawah, atas) && atas - bawah <= BATAS_BUKAAN

export function PeragaSelotipCermin({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [diungkap, setDiungkap] = useState(false)
  const [d, setD] = useState(100)
  const [bawah, setBawah] = useState(125)
  const [atas, setAtas] = useState(175)
  const [cukupDi, setCukupDi] = useState<number | null>(null)
  const [selesai, setSelesai] = useState(false)
  const [segitiga, setSegitiga] = useState(false)

  const nilai = (b: number, a: number, jarak: number) => {
    if (!bukaanCukup(b, a)) {
      setCukupDi(null)
      return
    }
    if (cukupDi === null) setCukupDi(jarak)
    else if (jarak !== cukupDi && !selesai) {
      setSelesai(true)
      onDicoba()
    }
  }
  const aturD = (v: number) => {
    const x = Math.max(50, Math.min(300, Math.round(v / 10) * 10))
    setD(x)
    nilai(bawah, atas, x)
  }
  const aturBawah = (v: number) => {
    const x = Math.max(0, Math.min(atas - 10, v))
    setBawah(x)
    nilai(x, atas, d)
  }
  const aturAtas = (v: number) => {
    const x = Math.max(bawah + 10, Math.min(200, v))
    setAtas(x)
    nilai(bawah, x, d)
  }
  const langkah = (e: MouseEvent, s: number) => (e.shiftKey ? s * 5 : s)

  const m = (d / 100).toFixed(1).replace('.', lang === 'id' ? ',' : '.')
  const r = rentangTerlihat(ANAK.mata, bawah, atas)
  const dari = Math.max(0, r.dari)
  const sampai = Math.min(ANAK.tinggi, r.sampai)
  const ada = sampai > dari
  const seluruh = seluruhBadanTerlihat(ANAK.tinggi, ANAK.mata, bawah, atas)
  const tepat = tebakan === 'sama'
  const umpan = teks.umpanBalikTebakan as Readonly<Record<string, string>>
  const mata = { x: d, y: ANAK.mata }
  const mataBay = { x: -d, y: ANAK.mata }
  // Sinar batas: titik badan → tepi bukaan → mata. Ujung di badan dipotong
  // di lantai (0) atau di 200 cm kalau titik badannya di luar kanvas.
  const sinarBatas = [bawah, atas].map((tepi) => {
    const h = 2 * tepi - ANAK.mata
    const y = Math.max(0, Math.min(200, h))
    return { tepi, asal: { x: h === tepi ? d : (d * (y - tepi)) / (h - tepi), y } }
  })

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !diungkap ? (
          <button
            type="button"
            data-ungkap
            disabled={tebakan === null}
            onClick={() => {
              setDiungkap(true)
              setD(220)
            }}
            className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900"
          >
            {teks.tombolUngkap}
          </button>
        ) : (
          <div className="space-y-2">
            <Baris label={`${teks.labelJarak}: ${m} m`}>
              <button type="button" data-jarak="-0.1" disabled={d <= 50} onClick={() => aturD(d - 10)} className={KELAS_KENOP} aria-label={teks.dekat}>
                −
              </button>
              <button type="button" data-jarak="+0.1" disabled={d >= 300} onClick={() => aturD(d + 10)} className={KELAS_KENOP} aria-label={teks.jauh}>
                +
              </button>
            </Baris>
            <Baris label={`${teks.labelBawah}: ${bawah} cm`}>
              <button type="button" data-bawah="-1" onClick={(e) => aturBawah(bawah - langkah(e, 1))} className={KELAS_KENOP} aria-label={teks.turun}>
                ▼
              </button>
              <button type="button" data-bawah="+1" onClick={(e) => aturBawah(bawah + langkah(e, 1))} className={KELAS_KENOP} aria-label={teks.naik}>
                ▲
              </button>
            </Baris>
            <Baris label={`${teks.labelAtas}: ${atas} cm`}>
              <button type="button" data-atas="-1" onClick={(e) => aturAtas(atas - langkah(e, 1))} className={KELAS_KENOP} aria-label={teks.turun}>
                ▼
              </button>
              <button type="button" data-atas="+1" onClick={(e) => aturAtas(atas + langkah(e, 1))} className={KELAS_KENOP} aria-label={teks.naik}>
                ▲
              </button>
            </Baris>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.petunjukShift}</p>
            {selesai && <Saklar nyala={segitiga} onUbah={setSegitiga} label={teks.tunjukkanSegitiga} />}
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
            <ul className="space-y-0.5 text-sm">
              <li className={seluruh ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'}>
                {seluruh ? '✓' : '○'} {teks.seluruhBadan}
              </li>
              <li className={selesai ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'}>
                {selesai ? '✓' : '○'} {teks.sudahDiubah}
              </li>
            </ul>
          </div>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <svg
          role="img"
          aria-label={teks.label}
          viewBox={`0 0 ${LEBAR} ${Y1 - Y0}`}
          className="h-auto w-full rounded-md bg-slate-900 sm:w-2/3"
          data-selotip-cermin
          data-jarak={d}
          data-bawah={bawah}
          data-atas={atas}
          data-terlihat={`${r.dari},${r.sampai}`}
          data-seluruh={seluruh}
          data-selesai={selesai}
        >
          {/* dunia di balik cermin */}
          <rect x={0} y={0} width={ke({ x: 0, y: 0 }).x} height={Y1 - Y0} fill="#334155" fillOpacity={0.3} />
          <line x1={0} y1={ke({ x: 0, y: 0 }).y} x2={LEBAR} y2={ke({ x: 0, y: 0 }).y} stroke={WARNA.redup} strokeWidth={T * 0.8} />
          {/* cermin + selotip */}
          <line x1={ke({ x: 0, y: 0 }).x} y1={ke({ x: 0, y: 0 }).y} x2={ke({ x: 0, y: 200 }).x} y2={ke({ x: 0, y: 200 }).y} stroke={WARNA.cermin} strokeWidth={T * 2.2} />
          <rect data-selotip="bawah" x={ke({ x: 0, y: 0 }).x - T * 3} y={ke({ x: 0, y: bawah }).y} width={T * 6} height={ke({ x: 0, y: 0 }).y - ke({ x: 0, y: bawah }).y} fill="#475569" stroke="#0f172a" strokeWidth={T * 0.6} />
          <rect data-selotip="atas" x={ke({ x: 0, y: 0 }).x - T * 3} y={ke({ x: 0, y: 200 }).y} width={T * 6} height={ke({ x: 0, y: atas }).y - ke({ x: 0, y: 200 }).y} fill="#475569" stroke="#0f172a" strokeWidth={T * 0.6} />

          {/* segitiga jembatan (G22) */}
          {segitiga && (
            <g data-segitiga>
              <polygon points={[mata, { x: -d, y: 0 }, { x: -d, y: ANAK.tinggi }].map((p) => `${ke(p).x},${ke(p).y}`).join(' ')} fill={WARNA.maya} fillOpacity={0.15} />
              <line x1={ke({ x: 0, y: ANAK.mata / 2 }).x} y1={ke({ x: 0, y: ANAK.mata / 2 }).y} x2={ke({ x: 0, y: (ANAK.tinggi + ANAK.mata) / 2 }).x} y2={ke({ x: 0, y: (ANAK.tinggi + ANAK.mata) / 2 }).y} stroke={WARNA.maya} strokeWidth={T * 3} />
            </g>
          )}

          {/* kerucut medan pandang */}
          {sinarBatas.map((s) => {
            const kena = { x: 0, y: s.tepi }
            return (
              <g key={s.tepi} data-sinar-batas={s.tepi}>
                <SinarNyata a={s.asal} b={kena} ke={ke} tebal={T} panah={false} />
                <SinarNyata a={kena} b={mata} ke={ke} tebal={T} />
                <SinarMaya a={kena} b={mataBay} ke={ke} tebal={T * 0.8} />
              </g>
            )
          })}

          {/* bayangan anak */}
          <Orang x={-d} warnaBagian={ada ? { dari, sampai } : null} redup />
          {/* anak, bergeser mulus saat diungkap */}
          <g className="transition-transform duration-700 motion-reduce:transition-none" style={{ transform: `translateX(${(d - 100) * SKALA_X}px)` }}>
            <Orang x={100} warnaBagian={ada ? { dari, sampai } : null} />
          </g>
          <text x={T * 3} y={ke({ x: 0, y: -10 }).y} fill={WARNA.redup} fontSize={T * 7}>
            {teks.bayangan}
          </text>
          <text x={LEBAR - T * 3} y={ke({ x: 0, y: -10 }).y} fill={WARNA.redup} fontSize={T * 7} textAnchor="end">
            {m} m
          </text>
        </svg>
        <InsetPandang d={d} bawah={bawah} atas={atas} judul={teks.judulInset} pinggang={teks.pinggang} />
      </div>
      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{teks.labelSkala}</p>
      {segitiga && (
        <ul className="mt-1 list-disc pl-5 text-sm text-violet-700 dark:text-violet-300">
          <li>{teks.labelSegitiga}</li>
          <li>{teks.labelKongruen}</li>
        </ul>
      )}
      {diungkap && bawah === 125 && (
        <p className="mt-1 text-sm text-amber-700 dark:text-amber-300" data-label-pinggang>
          {teks.labelPinggang}
        </p>
      )}
      <p className="mt-1 text-sm tabular-nums text-slate-800 dark:text-slate-200" data-pengukur>
        {teks.pengukur.replace('{c}', String(atas - bawah)).replace('{b}', String(ANAK.tinggi))} ·{' '}
        {teks.terlihat.replace('{dari}', String(Math.max(0, r.dari))).replace('{sampai}', String(Math.min(ANAK.tinggi, r.sampai)))}
      </p>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan
          .replace('{d}', m)
          .replace('{bawah}', String(bawah))
          .replace('{atas}', String(atas))
          .replace('{dari}', String(Math.max(0, r.dari)))
          .replace('{sampai}', String(Math.min(ANAK.tinggi, r.sampai)))}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function Baris({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="min-w-0 flex-1 text-sm font-medium tabular-nums text-slate-700 dark:text-slate-300">{label}</span>
      {children}
    </div>
  )
}

function Orang({ x, warnaBagian, redup = false }: { readonly x: number; readonly warnaBagian: { dari: number; sampai: number } | null; readonly redup?: boolean }) {
  const k = (y: number) => ke({ x, y })
  const warna = redup ? '#94a3b8' : '#e2e8f0'
  const kepalaR = ke({ x: 0, y: 0 }).y - ke({ x: 0, y: 10 }).y
  return (
    <g opacity={redup ? 0.75 : 1} data-orang={redup ? 'bayangan' : 'anak'}>
      <line x1={k(0).x} y1={k(0).y} x2={k(ANAK.tinggi - 20).x} y2={k(ANAK.tinggi - 20).y} stroke={warna} strokeWidth={T * 2.4} strokeDasharray={redup ? `${T * 3} ${T * 2}` : undefined} />
      <circle cx={k(ANAK.tinggi - 10).x} cy={k(ANAK.tinggi - 10).y} r={kepalaR} fill="none" stroke={warna} strokeWidth={T * 1.4} strokeDasharray={redup ? `${T * 3} ${T * 2}` : undefined} />
      {warnaBagian && (
        <line data-bagian-terlihat x1={k(warnaBagian.dari).x} y1={k(warnaBagian.dari).y} x2={k(warnaBagian.sampai).x} y2={k(warnaBagian.sampai).y} stroke={WARNA.sinar} strokeWidth={T * 4} strokeOpacity={0.55} />
      )}
      <circle cx={k(ANAK.mata).x} cy={k(ANAK.mata).y} r={T * 1.8} fill="#38bdf8" />
    </g>
  )
}

/**
 * Inset sudut pandang: koordinat tegak u = (h − mata)/jarak × 100.
 * Bingkai di jarak d, bayangan badan di jarak 2d: keduanya ∝ 1/d.
 */
function InsetPandang({ d, bawah, atas, judul, pinggang }: { readonly d: number; readonly bawah: number; readonly atas: number; readonly judul: string; readonly pinggang: string }) {
  const u = (h: number, jarak: number) => -((h - ANAK.mata) / jarak) * 100
  const fb = u(bawah, d)
  const fa = u(atas, d)
  const bay = (h: number) => u(h, 2 * d)
  const id = `klip-inset-${d}-${bawah}-${atas}`
  return (
    <div className="sm:w-1/3" data-inset-pandang>
      <div className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <svg viewBox="-30 -30 60 90" className="mx-auto h-36 w-auto rounded-md bg-slate-950 ring-1 ring-slate-700" aria-hidden="true">
        <defs>
          <clipPath id={id}>
            <rect x={-18} y={fa} width={36} height={fb - fa} />
          </clipPath>
        </defs>
        <rect x={-30} y={-30} width={60} height={90} fill="#1e293b" />
        <rect x={-18} y={fa} width={36} height={fb - fa} fill="#0f172a" stroke="#e2e8f0" strokeWidth={0.8} />
        <g clipPath={`url(#${id})`}>
          <line x1={0} y1={bay(0)} x2={0} y2={bay(ANAK.tinggi - 20)} stroke="#e2e8f0" strokeWidth={2.4} />
          <circle cx={0} cy={bay(ANAK.tinggi - 10)} r={Math.abs(bay(10) - bay(0))} fill="none" stroke="#e2e8f0" strokeWidth={1.2} />
          <circle cx={0} cy={bay(ANAK.mata)} r={1.8} fill="#38bdf8" />
          <line x1={-8} y1={bay(100)} x2={8} y2={bay(100)} stroke={WARNA.sinar} strokeWidth={0.8} />
        </g>
      </svg>
      <div className="mt-1 text-center text-xs text-amber-700 dark:text-amber-300">▬ {pinggang}</div>
    </div>
  )
}
