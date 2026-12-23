import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO43En } from '../content/en/o43-teleskop.js'
import type { lessonO43 } from '../content/o43-teleskop.js'
import { angka } from '../lib/angka-tampil.js'
import { BATAS_MATA, lewatTeleskop, perbesaranBerguna, perbesaranTeleskop, sebaranKeluar, sudutBercak } from '../lib/teleskop.js'
import { KenopGeser } from './alat/KenopGeser.js'

/**
 * Peraga #36 (O43, PENUTUP) "Dua Lup Jadi Teleskop".
 *   Tahap 1: objektif f = 50 cm (+2 D), okuler f = 5 cm (lup #31); kenop
 *     jarak antar lensa 40–70 cm. Tajam bila |L − 55| ≤ 0,5 cm: sinar
 *     keluar sejajar, menara tampak 10× lebih besar dan terbalik.
 *   Tahap 2: okuler 5 / 2,5 / 1 / 0,5 cm (10×–100×, L diatur ulang ke
 *     f_ob + f_ok) dan diameter objektif 2 / 5 / 10 cm. Lapisan F19:
 *     dua lampu menara sebagai bercak Airy bercincin (gaya berbeda, label
 *     "di luar model sinar"); panel #7 lubang 0,2 mm.
 * Selesai: tantangan + ≥ 3 okuler + diameter pernah diubah + panel #7.
 */
type Teks = (typeof lessonO43)['peraga'] | (typeof lessonO43En)['peraga']

const F_OB = 50
const OKULER = [5, 2.5, 1, 0.5] as const
const DIAMETER = [2, 5, 10] as const
const U_MENARA = -0.05 // kemiringan sinar dari puncak menara (dibesarkan untuk gambar)
const PISAH_LAMPU = 1.0e-5 // rad: dua lampu merah di puncak menara

export function PeragaTeleskop({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [L, setL] = useState(45)
  const [diubah, setDiubah] = useState(false)
  const [tercapai, setTercapai] = useState(false)
  const [iOk, setIOk] = useState(0)
  const [okDicoba, setOkDicoba] = useState<ReadonlySet<number>>(new Set([0]))
  const [iD, setID] = useState(1)
  const [dDiubah, setDDiubah] = useState(false)
  const [panel7, setPanel7] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const cek = (t: boolean, o: ReadonlySet<number>, d: boolean, p: boolean) => {
    if (!selesai && t && o.size >= 3 && d && p) {
      setSelesai(true)
      onDicoba()
    }
  }
  const geserL = (v: number) => {
    setL(v)
    setDiubah(true)
    if (!tercapai && Math.abs(v - 55) <= 0.5) {
      setTercapai(true)
      cek(true, okDicoba, dDiubah, panel7)
    }
  }
  const pilihOk = (i: number) => {
    setIOk(i)
    const o = new Set(okDicoba).add(i)
    setOkDicoba(o)
    cek(tercapai, o, dDiubah, panel7)
  }
  const pilihD = (i: number) => {
    setID(i)
    if (i !== 1) {
      setDDiubah(true)
      cek(tercapai, okDicoba, true, panel7)
    }
  }
  const bukaPanel = () => {
    setPanel7(true)
    cek(tercapai, okDicoba, dDiubah, true)
  }

  const f2 = tercapai ? OKULER[iOk]! : 5
  const Lpakai = tercapai ? F_OB + f2 : L
  const D = tercapai ? DIAMETER[iD]! : 5
  const M = perbesaranTeleskop(F_OB, f2)
  const tajam = Math.abs(Lpakai - (F_OB + f2)) <= 0.5
  const sebaran = sebaranKeluar(F_OB, f2, Lpakai, D, U_MENARA)
  const terungkap = diubah && tebakan !== null
  const tepat = tebakan === 'lup'
  const tombol = (aktif: boolean) =>
    `min-h-11 min-w-11 rounded-full border-2 px-3 py-1.5 text-sm font-medium ${aktif ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'}`

  // F19: dua lampu sebagai bercak Airy di "layar mata"
  const Dm = D / 100
  const rAiry = sudutBercak(Dm) * M
  const pisahTampak = PISAH_LAMPU * M
  const terpisah = PISAH_LAMPU >= sudutBercak(Dm) && pisahTampak >= BATAS_MATA
  const kosong = M > perbesaranBerguna(Dm) * 1.2

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !tercapai ? (
          <KenopGeser label={teks.labelJarak} nilaiTeks={`${angka(L, lang, 1)} cm`} min={40} max={70} step={0.5} nilai={L} onUbah={geserL} nonaktif={tebakan === null} dataAttr="jarak-lensa" />
        ) : (
          <div className="space-y-2">
            <div>
              <div className="mb-1 text-sm font-medium text-slate-800 dark:text-slate-200">{teks.labelOkuler}</div>
              <div className="flex flex-wrap gap-2" role="group">
                {OKULER.map((f, i) => (
                  <button key={f} type="button" data-okuler={i} aria-pressed={iOk === i} onClick={() => pilihOk(i)} className={tombol(iOk === i)}>
                    f {angka(f, lang, f < 1 ? 1 : f % 1 ? 1 : 0)} cm · {perbesaranTeleskop(F_OB, f)}×
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1 text-sm font-medium text-slate-800 dark:text-slate-200">{teks.labelDiameter}</div>
              <div className="flex flex-wrap gap-2" role="group">
                {DIAMETER.map((d, i) => (
                  <button key={d} type="button" data-diameter={i} aria-pressed={iD === i} onClick={() => pilihD(i)} className={tombol(iD === i)}>
                    {d} cm
                  </button>
                ))}
              </div>
            </div>
          </div>
        )
      }
      hasil={
        terungkap ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            {!tercapai ? (
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            ) : (
              <>
                <p data-tercapai className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">✓ {teks.tercapai}</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.langkah2}</p>
                <p data-lampu={terpisah ? 'terpisah' : 'menyatu'} className="text-sm text-slate-700 dark:text-slate-300">
                  {terpisah ? teks.lampuTerpisah : teks.lampuMenyatu}
                </p>
                {kosong && <p data-perbesaran-kosong className="rounded bg-amber-50 px-2 py-1 text-sm text-amber-900 dark:bg-amber-900/20 dark:text-amber-200">{teks.perbesaranKosong}</p>}
                {!panel7 ? (
                  <button type="button" data-buka-panel-7 onClick={bukaPanel} className="min-h-11 rounded-lg border-2 border-indigo-300 px-4 text-sm font-medium text-indigo-700 dark:border-indigo-700 dark:text-indigo-200">
                    {teks.bukaPanel7}
                  </button>
                ) : (
                  <Panel7 teks={teks} />
                )}
              </>
            )}
          </div>
        ) : undefined
      }
    >
      <GambarTeleskop teks={teks} L={Lpakai} f2={f2} D={D} />
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <div className="rounded-md border border-slate-200 p-2 text-xs dark:border-slate-700">
          <div className="mb-1 font-semibold text-slate-600 dark:text-slate-300">{teks.judulUkuran}</div>
          {([[teks.tanpaTeleskop, 1], [teks.denganTeleskop, terungkap && tajam ? M : null]] as const).map(([l, k]) => (
            <div key={l} className="flex items-center gap-2">
              <span className="w-28 shrink-0 text-slate-700 dark:text-slate-300">{l}</span>
              <span className="inline-block h-3 rounded bg-sky-500" style={{ width: `${k === null ? 0 : Math.min(100, k * 8)}%` }} />
              {k !== null && k > 1 && <span className="font-mono" data-ukuran-tampak={k}>{teks.perbandingan.replace('{M}', String(k))}</span>}
            </div>
          ))}
        </div>
        {tercapai ? (
          <LampuMenara teks={teks} rAiry={rAiry} pisah={pisahTampak} />
        ) : (
          <Menara teks={teks} kabur={terungkap ? Math.min(6, sebaran * 40) : 4} tajam={terungkap && tajam} />
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.jarak} {angka(Lpakai, lang, 1)} cm. {tajam ? teks.ringkasan.tajam : teks.ringkasan.kabur}
      </p>
      <span hidden data-lang={lang} data-tajam={tajam ? 'ya' : 'tidak'} />
    </PanggungPeraga>
  )
}

function GambarTeleskop({ teks, L, f2, D }: { readonly teks: Teks; readonly L: number; readonly f2: number; readonly D: number }) {
  const W = 300
  const H = 100
  const SX = 3.3
  const SY = 5
  const X0 = 22
  const Y0 = 50
  const ke = (x: number, y: number) => ({ x: X0 + x * SX, y: Y0 - y * SY })
  const ys = [-D / 2, 0, D / 2]
  // Okuler kuat: sudut menara diperkecil untuk gambar supaya sinar keluar tetap di dalam panggung (sudut akhir = sudut 10×).
  const u = U_MENARA * Math.min(1, f2 / 5)
  const xAntara = F_OB
  const yAntara = u * F_OB
  const ujungKeluar = L + 18
  return (
    <svg role="img" aria-label={teks.labelGambar} viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none rounded-md bg-slate-950" data-gambar-teleskop data-jarak={L}>
      <line x1={0} y1={Y0} x2={W} y2={Y0} stroke="#475569" strokeWidth={0.5} strokeDasharray="3 2" />
      {ys.map((y, i) => {
        const r = lewatTeleskop({ y, u }, F_OB, f2, L)
        const a = ke(-6, y - u * 6)
        const b = ke(0, y)
        const c = ke(L, r.yOk)
        const e = ke(ujungKeluar, r.yOk + r.uAkhir * (ujungKeluar - L))
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fbbf24" strokeWidth={0.9} />
            <line x1={b.x} y1={b.y} x2={c.x} y2={c.y} stroke="#fbbf24" strokeWidth={0.9} strokeOpacity={0.85} />
            <line x1={c.x} y1={c.y} x2={e.x} y2={e.y} stroke="#fbbf24" strokeWidth={0.9} strokeOpacity={0.85} />
          </g>
        )
      })}
      {(() => {
        const p = ke(xAntara, yAntara)
        const q = ke(xAntara, 0)
        return (
          <g data-bayangan-antara>
            <line x1={q.x} y1={q.y} x2={p.x} y2={p.y} stroke="#a7f3d0" strokeWidth={1.2} />
            <circle cx={p.x} cy={p.y} r={1.6} fill="#a7f3d0" />
            <text x={p.x} y={H - 4} textAnchor="middle" fontSize={7} fill="#a7f3d0">{teks.bayanganAntara}</text>
          </g>
        )
      })()}
      {[
        [0, D / 2 + 0.6, teks.objektif],
        [L, 2.2, teks.okuler],
      ].map(([x, h, l]) => {
        const a = ke(x as number, h as number)
        const b = ke(x as number, -(h as number))
        return (
          <g key={l as string}>
            <ellipse cx={a.x} cy={(a.y + b.y) / 2} rx={2.2} ry={(b.y - a.y) / 2} fill="#7dd3fc" fillOpacity={0.4} stroke="#bae6fd" strokeWidth={0.6} />
            <text x={a.x} y={a.y - 3} textAnchor="middle" fontSize={7} fill="#cbd5e1">{l as string}</text>
          </g>
        )
      })}
      {(() => {
        const m = ke(L + 12, 0)
        return (
          <g>
            <ellipse cx={m.x} cy={m.y} rx={5} ry={7} fill="none" stroke="#e2e8f0" strokeWidth={0.8} />
            <text x={m.x} y={m.y - 10} textAnchor="middle" fontSize={7} fill="#cbd5e1">{teks.mata}</text>
          </g>
        )
      })()}
    </svg>
  )
}

/** Inset tahap 1: menara tanpa dan dengan teleskop (terbalik, 10×), kabur menurut sebaran sinar keluar. */
function Menara({ teks, kabur, tajam }: { readonly teks: Teks; readonly kabur: number; readonly tajam: boolean }) {
  const ikon = (s: number, balik: boolean) => (
    <g transform={`translate(0 ${balik ? 0 : 0}) scale(${s} ${balik ? -s : s})`}>
      <rect x={-2} y={-10} width={4} height={20} fill="#94a3b8" />
      <circle cx={-1} cy={-10.5} r={0.9} fill="#ef4444" />
      <circle cx={1} cy={-10.5} r={0.9} fill="#ef4444" />
    </g>
  )
  return (
    <div className="rounded-md border border-slate-200 p-2 text-xs dark:border-slate-700" data-inset-menara={tajam ? 'tajam' : 'kabur'}>
      <div className="mb-1 font-semibold text-slate-600 dark:text-slate-300">{teks.labelInset}</div>
      <svg viewBox="0 0 120 60" className="h-auto w-full rounded bg-sky-100 dark:bg-sky-950" aria-hidden="true">
        <g transform="translate(20 34)">{ikon(0.4, false)}</g>
        <g transform="translate(75 30)" style={{ filter: kabur > 0.05 ? `blur(${kabur}px)` : undefined }}>{ikon(2.4, true)}</g>
        <text x={20} y={56} textAnchor="middle" fontSize={6} fill="#334155">{teks.tanpaTeleskop}</text>
        <text x={75} y={56} textAnchor="middle" fontSize={6} fill="#334155">{teks.denganTeleskop}</text>
      </svg>
    </div>
  )
}

/** Inset tahap 2 (F19): dua lampu sebagai bercak bercincin. 1 mrad tampak = 25 px. */
function LampuMenara({ teks, rAiry, pisah }: { readonly teks: Teks; readonly rAiry: number; readonly pisah: number }) {
  const PX = 25000
  const r = Math.min(40, Math.max(BATAS_MATA / 2, rAiry) * PX)
  const dx = (pisah * PX) / 2
  const cincin = rAiry > BATAS_MATA / 2
  const lampu = (cx: number) => (
    <g key={cx}>
      <circle cx={cx} cy={35} r={r} fill="url(#airy)" />
      {cincin && [1.65, 2.25].map((k) => <circle key={k} cx={cx} cy={35} r={r * k} fill="none" stroke="#fca5a5" strokeOpacity={0.35} strokeWidth={r * 0.18} />)}
    </g>
  )
  return (
    <div className="rounded-md border-2 border-dashed border-fuchsia-400 p-2 text-xs dark:border-fuchsia-600" data-inset-lampu data-r={r.toFixed(1)}>
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="font-semibold text-slate-600 dark:text-slate-300">{teks.labelInset}</span>
        <span className="rounded bg-fuchsia-100 px-1.5 py-0.5 font-medium text-fuchsia-800 dark:bg-fuchsia-900/40 dark:text-fuchsia-200" data-di-luar-model>{teks.diLuarModel}</span>
      </div>
      <svg viewBox="0 0 160 70" className="h-auto w-full rounded bg-slate-950" aria-hidden="true">
        <defs>
          <radialGradient id="airy">
            <stop offset="0%" stopColor="#fff1f2" />
            <stop offset="45%" stopColor="#ef4444" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g style={{ mixBlendMode: 'screen' }}>{[80 - dx, 80 + dx].map(lampu)}</g>
      </svg>
    </div>
  )
}

/** Panel #7: lubang jarum 0,2 mm memberi bercak bercincin yang sama (±1 mm di layar 15 cm). */
function Panel7({ teks }: { readonly teks: Teks }) {
  return (
    <div data-panel-7 className="rounded-md border-2 border-dashed border-fuchsia-400 p-2 text-sm dark:border-fuchsia-600">
      <div className="mb-1 font-semibold text-slate-700 dark:text-slate-200">{teks.judulPanel7}</div>
      <svg viewBox="0 0 120 50" className="h-auto w-full max-w-xs rounded bg-slate-950" aria-hidden="true">
        <defs>
          <radialGradient id="airy7">
            <stop offset="0%" stopColor="#fefce8" />
            <stop offset="45%" stopColor="#facc15" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#facc15" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={60} cy={25} r={9} fill="url(#airy7)" />
        {[1.65, 2.25].map((k) => <circle key={k} cx={60} cy={25} r={9 * k} fill="none" stroke="#fde68a" strokeOpacity={0.35} strokeWidth={1.6} />)}
      </svg>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{teks.labelBercak7}</p>
      <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">{teks.kalimatPanel7}</p>
    </div>
  )
}
