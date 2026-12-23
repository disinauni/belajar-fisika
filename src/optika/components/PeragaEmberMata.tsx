import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO28En } from '../content/en/o28-kedalaman-semu.js'
import type { lessonO28 } from '../content/o28-kedalaman-semu.js'
import { DALAM_EMBER, KOIN_EMBER, lihatEmber, mataDiBusur } from '../lib/ember-koin.js'
import type { Titik } from '../lib/sinar.js'

/**
 * Peraga #19 (O28): ember 40 cm (penggaris di dinding), koin di dasar, mata
 * di busur. Dua sinar dari koin ke tepi pupil digambar; perpanjangan
 * mayanya (putus-putus) bertemu di bayangan koin. Satu kenop: posisi mata
 * 0°-75°. Selesai bila mata digeser ≥60° (tantangan "paling dangkal").
 */
type Teks = (typeof lessonO28)['peraga'] | (typeof lessonO28En)['peraga']

const SYARAT_SUDUT = 60

export function PeragaEmberMata({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [terlihat, setTerlihat] = useState(false)
  const [sudut, setSudut] = useState(0)
  const [selesai, setSelesai] = useState(false)
  const f = (x: number) => x.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 0 })
  const v = lihatEmber(sudut)

  const ubah = (s: number) => {
    setSudut(s)
    if (!selesai && s >= SYARAT_SUDUT) {
      setSelesai(true)
      onDicoba()
    }
  }
  const tepat = tebakan === 'kurang'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !terlihat ? (
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" data-lihat disabled={tebakan === null} onClick={() => setTerlihat(true)} className="min-h-11 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
              {teks.tombolLihat}
            </button>
            {tebakan === null && <span className="text-xs text-slate-500 dark:text-slate-400">{teks.belumTebak}</span>}
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <label className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              <span className="min-w-28">
                {teks.labelMata}: {sudut}°
              </span>
              <input type="range" data-posisi-mata min={0} max={75} step={1} value={sudut} onChange={(e) => ubah(Number(e.target.value))} className="h-11 min-w-0 flex-1 accent-sky-600" />
            </label>
            {!selesai && <p className="text-xs text-slate-500 dark:text-slate-400">{teks.syaratSelesai}</p>}
          </div>
        )
      }
      hasil={
        terlihat && tebakan !== null ? (
          <div className="space-y-1">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
          </div>
        ) : undefined
      }
    >
      <GambarEmber v={v} terlihat={terlihat} sudut={sudut} teks={teks} />
      {terlihat && (
        <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200" data-dalam-tampak={Math.round(v.dalamTampak)} aria-live="polite">
          {teks.tampak} {f(v.dalamTampak)} cm {teks.diBawah} ({teks.sebenarnya})
        </p>
      )}
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function GambarEmber({ v, terlihat, sudut, teks }: { v: ReturnType<typeof lihatEmber>; terlihat: boolean; sudut: number; teks: Teks }) {
  const X0 = -42
  const Y1 = 60
  const ke = (p: Titik) => ({ x: p.x - X0, y: Y1 - p.y })
  const L = (a: Titik, b: Titik, props: Record<string, unknown>) => {
    const A = ke(a)
    const B = ke(b)
    return <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} {...props} />
  }
  const D = DALAM_EMBER
  const busur = Array.from({ length: 16 }, (_, i) => ke(mataDiBusur(i * 5)))
  const m = ke(v.mata)
  const b = ke(v.bayangan)
  const k = ke(KOIN_EMBER)
  return (
    <svg viewBox="0 0 101 106" role="img" aria-label={teks.label} className="h-auto w-full max-w-md rounded-md bg-slate-900 sm:mx-auto" data-ember data-sudut-mata={sudut}>
      {/* air */}
      <rect x={ke({ x: -38, y: 0 }).x} y={ke({ x: 0, y: 0 }).y} width={76} height={D} fill="#38bdf8" fillOpacity={0.25} />
      <line x1={ke({ x: -38, y: 0 }).x} y1={ke({ x: 0, y: 0 }).y} x2={ke({ x: 38, y: 0 }).x} y2={ke({ x: 0, y: 0 }).y} stroke="#7dd3fc" strokeWidth={0.4} />
      {/* ember */}
      <path d={`M ${ke({ x: -39.5, y: 1.5 }).x} ${ke({ x: 0, y: 1.5 }).y} L ${ke({ x: -39.5, y: -D - 1.5 }).x} ${ke({ x: 0, y: -D - 1.5 }).y} L ${ke({ x: 39.5, y: -D - 1.5 }).x} ${ke({ x: 0, y: -D - 1.5 }).y} L ${ke({ x: 39.5, y: 1.5 }).x} ${ke({ x: 0, y: 1.5 }).y}`} fill="none" stroke="#cbd5e1" strokeWidth={1.4} />
      {/* penggaris */}
      {[0, 10, 20, 30, 40].map((d) => (
        <g key={d}>
          {L({ x: -38, y: -d }, { x: -35, y: -d }, { stroke: '#f8fafc', strokeWidth: 0.4 })}
          <text x={ke({ x: -34.5, y: 0 }).x} y={ke({ x: 0, y: -d }).y + 1.2} fontSize={3} fill="#e2e8f0">
            {d}
          </text>
        </g>
      ))}
      {[5, 15, 25, 35].map((d) => (
        <g key={d}>{L({ x: -38, y: -d }, { x: -36.5, y: -d }, { stroke: '#f8fafc', strokeWidth: 0.3 })}</g>
      ))}
      <text x={ke({ x: -34.5, y: 0 }).x + 4} y={ke({ x: 0, y: 0 }).y + 1.2} fontSize={2.6} fill="#e2e8f0">
        cm
      </text>
      {/* busur jalan mata */}
      <polyline points={busur.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#94a3b8" strokeOpacity={0.35} strokeWidth={0.4} strokeDasharray="1 1" />
      {/* koin */}
      <ellipse cx={k.x} cy={k.y - 0.6} rx={3} ry={0.9} fill="#facc15" stroke="#a16207" strokeWidth={0.3} />
      <text x={k.x + 4} y={k.y} fontSize={2.8} fill="#fde68a">
        {teks.labelKoin}
      </text>
      {terlihat && (
        <g data-sinar-ember>
          {v.sinar.map((s, i) => (
            <g key={i}>
              {L(KOIN_EMBER, s.P, { stroke: '#fbbf24', strokeWidth: 0.45 })}
              {L(s.P, s.mata, { stroke: '#fbbf24', strokeWidth: 0.45 })}
              {L(s.P, v.bayangan, { stroke: '#fbbf24', strokeOpacity: 0.75, strokeWidth: 0.4, strokeDasharray: '1.2 1', 'data-garis': 'maya' })}
            </g>
          ))}
          {L({ x: -38, y: v.bayangan.y }, v.bayangan, { stroke: '#f9a8d4', strokeOpacity: 0.6, strokeWidth: 0.3, strokeDasharray: '0.8 0.8' })}
          <ellipse cx={b.x} cy={b.y} rx={3} ry={0.9} fill="none" stroke="#f472b6" strokeWidth={0.4} strokeDasharray="1 0.7" data-bayangan-koin />
          <text x={b.x + 4} y={b.y - 1} fontSize={2.8} fill="#f9a8d4">
            {teks.labelBayangan}
          </text>
        </g>
      )}
      {/* mata, menghadap ke permukaan di atas koin */}
      <g transform={`rotate(${90 + sudut} ${m.x} ${m.y})`} data-mata>
        <ellipse cx={m.x} cy={m.y} rx={2.6} ry={1.5} fill="#f8fafc" stroke="#334155" strokeWidth={0.3} />
        <circle cx={m.x + 1} cy={m.y} r={0.8} fill="#0f172a" />
      </g>
    </svg>
  )
}
