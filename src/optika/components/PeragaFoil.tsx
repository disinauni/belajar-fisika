import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO06 } from '../content/o06-pantulan-baur.js'
import type { lessonO06En } from '../content/en/o06-pantulan-baur.js'
import { ARAH_A, ARAH_B, arahDatang, JUMLAH_FACET, kemiringan, LANGKAH, pantulFacet, samaTerang, terangMata } from '../lib/foil.js'
import { kelasKenop } from './KenopUnit1.js'

/**
 * Peraga #6 (O06): berkas sejajar 9 sinar mengenai foil (40 facet mikro).
 * Kenop: slider kekusutan (terkunci sampai tebakan) + tombol kaca
 * pembesar. Tiap mata punya inset kecil: kilau lampu (tajam) bila
 * pantulan teratur mengarah kepadanya, kusam bila pantulan baur.
 * Selesai: selisih terang A dan B < 15 % dan kaca pembesar pernah dibuka.
 */
type Teks = (typeof lessonO06)['peraga'] | (typeof lessonO06En)['peraga']

const RAD = Math.PI / 180
const LEBAR_FACET = 2
const X_FACET = Array.from({ length: JUMLAH_FACET }, (_, i) => -JUMLAH_FACET + LEBAR_FACET / 2 + i * LEBAR_FACET)
/** Sembilan sinar yang digambar mengenai facet bernomor ini. */
const FACET_SINAR = [12, 14, 16, 18, 20, 22, 24, 26, 28]
const JARAK_MATA = 44
const posMata = (deg: number) => ({ x: Math.cos(deg * RAD) * JARAK_MATA, y: Math.sin(deg * RAD) * JARAK_MATA })
const Y = (y: number) => -y

export function PeragaFoil({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [kusut, setKusut] = useState(0)
  const [perbesar, setPerbesar] = useState(false)
  const [pernahPerbesar, setPernahPerbesar] = useState(false)
  const [selesai, setSelesai] = useState(false)
  const diungkap = tebakan !== null

  const cek = (k: number, pp: boolean) => {
    if (!diungkap || selesai) return
    if (samaTerang(k) && pp) {
      setSelesai(true)
      onDicoba()
    }
  }
  const ubahKusut = (k: number) => {
    setKusut(k)
    cek(k, pernahPerbesar)
  }
  const togolPerbesar = () => {
    const b = !perbesar
    setPerbesar(b)
    if (b) {
      setPernahPerbesar(true)
      cek(kusut, true)
    }
  }

  const tilt = useMemo(() => kemiringan(kusut), [kusut])
  const tA = terangMata(kusut, ARAH_A)
  const tB = terangMata(kusut, ARAH_B)
  const sama = samaTerang(kusut)
  const tepat = tebakan === 'gelap'
  const A = posMata(ARAH_A)
  const B = posMata(ARAH_B)
  const persen = (v: number) => `${Math.round(v * 100)}%`

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            {teks.labelSlider}: <span className="font-semibold tabular-nums" data-kusut={kusut.toFixed(2)}>{kusut.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: 2 })}</span>
            <span className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">{teks.mulus}</span>
              <input
                type="range"
                min={0}
                max={1}
                step={LANGKAH}
                value={kusut}
                disabled={!diungkap}
                aria-valuetext={kusut.toFixed(2)}
                data-m11-kontrol="kekusutan"
                onChange={(e) => ubahKusut(Number(e.target.value))}
                className="mt-1 block h-11 min-w-0 flex-1 accent-indigo-600 disabled:opacity-40"
              />
              <span className="text-xs text-slate-500 dark:text-slate-400">{teks.kusut}</span>
            </span>
          </label>
          <button type="button" data-perbesar aria-pressed={perbesar} onClick={togolPerbesar} className={kelasKenop}>
            🔍 {perbesar ? teks.tombolTutupPerbesar : teks.tombolPerbesar}
          </button>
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
            {sama && (
              <p data-sama-terang className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                ✓ {teks.samaTerang}
              </p>
            )}
            {sama && !pernahPerbesar && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.bukaPerbesar}</p>}
          </div>
        ) : undefined
      }
    >
      <svg role="img" aria-label={teks.label} viewBox="-48 -52 96 62" className="h-auto w-full rounded-md bg-slate-950" data-foil>
        <defs>
          <filter id="o06-pendar" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={1.2} />
          </filter>
        </defs>
        {/* sinar datang + pantul (9 sinar contoh) */}
        {FACET_SINAR.map((i) => {
          const x = X_FACET[i] ?? 0
          const awal = { x: x - arahDatang.x * 60, y: -arahDatang.y * 60 }
          const r = pantulFacet(tilt[i] ?? 0)
          return (
            <g key={i}>
              <line x1={awal.x} y1={Y(awal.y)} x2={x} y2={0} stroke="#fbbf24" strokeWidth={0.35} opacity={0.8} />
              {r && <line x1={x} y1={0} x2={x + r.x * 34} y2={Y(r.y * 34)} stroke="#fde047" strokeWidth={0.35} opacity={0.9} data-sinar-pantul />}
            </g>
          )
        })}
        {/* foil: 40 facet */}
        <g data-facet-jumlah={JUMLAH_FACET}>
          {X_FACET.map((x, i) => {
            const th = tilt[i] ?? 0
            const dx = (Math.cos(th) * LEBAR_FACET) / 2
            const dy = (Math.sin(th) * LEBAR_FACET) / 2
            return <line key={i} x1={x - dx} y1={Y(-dy)} x2={x + dx} y2={Y(dy)} stroke="#cbd5e1" strokeWidth={0.6} strokeLinecap="round" />
          })}
        </g>
        <text x={-JUMLAH_FACET} y={6} fontSize={2.8} fill="#94a3b8">
          {teks.foil}
        </text>
        <text x={-46} y={-49} fontSize={2.8} fill="#94a3b8">
          {teks.lampu} ↘
        </text>
        {/* mata A dan B */}
        {[
          { p: A, nama: 'A', sudut: ARAH_A },
          { p: B, nama: 'B', sudut: ARAH_B },
        ].map((m) => (
          <g key={m.nama} transform={`translate(${m.p.x} ${Y(m.p.y)})`} data-mata={m.nama}>
            <g transform={`rotate(${-(m.sudut + 180)})`}>
              <ellipse rx={3} ry={1.8} fill="#e2e8f0" stroke="#475569" strokeWidth={0.3} />
              <circle cx={1} r={0.9} fill="#0f172a" />
            </g>
            <text x={4} y={1} fontSize={3.4} fontWeight={700} fill="#e2e8f0">
              {m.nama}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <InsetMata nama={teks.mataA} terang={tA} kusut={kusut} tampil label={teks} persen={persen(tA)} data="A" />
        <InsetMata nama={teks.mataB} terang={tB} kusut={kusut} tampil={diungkap} label={teks} persen={persen(tB)} data="B" />
      </div>
      {perbesar && <KacaPembesar tilt={tilt} judul={teks.judulPerbesar} />}
      <p className="sr-only" aria-live="polite">
        {diungkap ? `${teks.ringkasan.kekusutan} ${kusut.toFixed(2)}. ${teks.ringkasan.terangA} ${persen(tA)}, ${teks.ringkasan.terangB} ${persen(tB)}.` : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function InsetMata({ nama, terang, kusut, tampil, label, persen, data }: { nama: string; terang: number; kusut: number; tampil: boolean; label: Teks; persen: string; data: string }) {
  // Tampilan: latar foil kusam sebanding terang baur; kilau tajam bila pantulan teratur.
  const kilau = kusut < 0.2 && terang > 0.3
  const abu = Math.round(20 + Math.min(1, Math.sqrt(terang) * 1.6) * 200)
  const keterangan = !tampil ? '?' : terang < 0.01 ? label.gelapLabel : kilau ? label.kilau : label.kusam
  return (
    <figure data-inset-mata={data} data-terang={tampil ? terang.toFixed(3) : ''} className="rounded-md bg-slate-100 p-1.5 dark:bg-slate-900">
      <figcaption className="text-xs font-medium text-slate-600 dark:text-slate-300">
        {nama}: <span className="font-semibold">{keterangan}</span>
        {tampil && <span className="ml-1 tabular-nums text-slate-500"> · {label.terang} {persen}</span>}
      </figcaption>
      <svg viewBox="0 0 60 24" className="mt-1 h-auto w-full rounded" aria-hidden="true">
        <rect width={60} height={24} fill="#020617" />
        {tampil && (
          <>
            <rect x={6} y={6} width={48} height={12} rx={1} fill={`rgb(${abu},${abu},${Math.min(255, abu + 8)})`} opacity={kilau ? 0.15 : 1} />
            {kilau && <circle cx={30} cy={12} r={2.5 + kusut * 10} fill="#fffbeb" opacity={terang} style={{ filter: 'drop-shadow(0 0 3px #fde047)' }} />}
          </>
        )}
      </svg>
    </figure>
  )
}

/** Inset kaca pembesar: enam facet tengah, masing-masing dengan sinar datang dan pantulnya. */
function KacaPembesar({ tilt, judul }: { tilt: readonly number[]; judul: string }) {
  const idx = [17, 18, 19, 20, 21, 22]
  return (
    <figure className="mt-2 rounded-md bg-slate-100 p-1.5 dark:bg-slate-900" data-kaca-pembesar>
      <figcaption className="text-xs font-medium text-slate-600 dark:text-slate-300">{judul}</figcaption>
      <svg viewBox="-34 -22 68 28" className="mt-1 h-auto w-full rounded bg-slate-950" aria-hidden="true">
        {idx.map((i, k) => {
          const x = -25 + k * 10
          const th = tilt[i] ?? 0
          const dx = Math.cos(th) * 4.5
          const dy = Math.sin(th) * 4.5
          const r = pantulFacet(th)
          return (
            <g key={i}>
              <line x1={x - arahDatang.x * 14} y1={arahDatang.y * 14} x2={x} y2={0} stroke="#fbbf24" strokeWidth={0.5} />
              {r && <line x1={x} y1={0} x2={x + r.x * 14} y2={-r.y * 14} stroke="#fde047" strokeWidth={0.5} />}
              <line x1={x - dx} y1={dy} x2={x + dx} y2={-dy} stroke="#e2e8f0" strokeWidth={1.1} strokeLinecap="round" />
            </g>
          )
        })}
      </svg>
    </figure>
  )
}
