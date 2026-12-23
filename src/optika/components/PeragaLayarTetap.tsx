import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO36En } from '../content/en/o36-persamaan-vergensi.js'
import type { lessonO36 } from '../content/o36-persamaan-vergensi.js'
import { kipasSinar, majukanKeJendela } from '../lib/kipas-sinar.js'
import { titik, type Elemen, type Titik } from '../lib/sinar.js'
import { bayanganLensa } from '../lib/vergensi.js'
import { BendaLilin } from './BendaLilin.js'
import { MejaOptik } from './MejaOptik.js'
import { PengukurVergensi } from './PengukurVergensi.js'

/**
 * Peraga #27 (O36 ⊕ O19) "Layar yang Tidak Boleh Dipindah": lensa +10 D di
 * nol sumbu bertanda, layar tetap di +25 cm, lilin diseret −100…−5 cm.
 * Kipas sinar dari ujung nyala (F6); titik temu menyala; di dalam F,
 * perpanjangan putus-putus bertemu di kiri (F9). Sesudah tebakan
 * terungkap, pengukur vergensi (F11) muncul. Tantangan: tajam di layar
 * (x′ = +25 ± 0,3 cm, lilin ≈ −16,7 cm). Selesai: tantangan tercapai DAN
 * V′ negatif pernah terlihat.
 */
type Teks = (typeof lessonO36)['peraga'] | (typeof lessonO36En)['peraga']

const P = 10
const F_CM = 10
const HB = 3
const H_LENSA = 5
const X_LAYAR = 25
const JENDELA = [-46, -11, 33, 11] as const
const LENSA: Elemen[] = [{ jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: H_LENSA, f: F_CM }]

export interface PeragaLayarTetapProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

export function PeragaLayarTetap({ teks, onDicoba, lang = 'id' }: PeragaLayarTetapProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [x, setX] = useState(-40)
  const [terungkap, setTerungkap] = useState(false)
  const [tajamPernah, setTajamPernah] = useState(false)
  const [dalamFPernah, setDalamFPernah] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const h = bayanganLensa(x / 100, F_CM / 100)
  const xA = h.sAksen * 100
  const yA = Number.isFinite(h.m) ? h.m * HB : 0
  const tajam = Number.isFinite(xA) && Math.abs(xA - X_LAYAR) <= 0.3
  const loc = lang === 'id' ? 'id-ID' : 'en-US'
  const fmt = (n: number, d = 1) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })

  const geser = (v: number) => {
    const b = Math.round(Math.max(-100, Math.min(-5, v)) * 10) / 10
    setX(b)
    const hb = bayanganLensa(b / 100, F_CM / 100)
    const ung = terungkap || b >= -30
    if (ung) setTerungkap(true)
    const t = tajamPernah || (ung && Number.isFinite(hb.sAksen) && Math.abs(hb.sAksen * 100 - X_LAYAR) <= 0.3)
    const d = dalamFPernah || (ung && hb.VAksen < 0)
    setTajamPernah(t)
    setDalamFPernah(d)
    if (!selesai && t && d) {
      setSelesai(true)
      onDicoba()
    }
  }

  const sinar = useMemo(() => majukanKeJendela(kipasSinar({ ujung: titik(x, HB), h: H_LENSA, f: F_CM, lebih: 0.95 }, 13), JENDELA[0] + 0.5), [x])

  const perpanjangan = useMemo(() => {
    if (!(h.VAksen < 0)) return []
    return kipasSinar({ ujung: titik(x, HB), h: H_LENSA, f: F_CM, lebih: 0.95 }, 13).map((s) => {
      const a = titik(0, s.tinggi)
      if (xA >= JENDELA[0]) return { a, b: titik(xA, yA) }
      const t = (JENDELA[0] - 0) / (xA - 0)
      return { a, b: titik(JENDELA[0], s.tinggi + (yA - s.tinggi) * t) }
    })
  }, [x, h.VAksen, xA, yA])

  const lapisanBawah = (ke: (p: Titik) => Titik) => {
    const a = ke(titik(X_LAYAR, 6))
    const b = ke(titik(X_LAYAR, -6))
    return <line data-layar-tetap x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={tajam ? '#86efac' : '#e2e8f0'} strokeOpacity={0.8} strokeWidth={0.5} />
  }

  const lapisan = (ke: (p: Titik) => Titik) => {
    const sumbu = ke(titik(0, 0)).y
    const nyata = Number.isFinite(xA) && xA > 0
    const terlihat = (q: number) => q >= JENDELA[0] && q <= JENDELA[2]
    return (
      <g>
        {[
          [-F_CM, 'F'],
          [F_CM, 'F′'],
        ].map(([q, l]) => (
          <g key={l as string}>
            <circle cx={ke(titik(q as number, 0)).x} cy={sumbu} r={0.3} fill="#cbd5e1" />
            <text x={ke(titik(q as number, 0)).x} y={sumbu + 1.7} fontSize={1.4} fill="#cbd5e1" textAnchor="middle">
              {l}
            </text>
          </g>
        ))}
        {x >= JENDELA[0] + 1 ? (
          <BendaLilin ke={ke} x={x} tinggi={HB} />
        ) : (
          <text x={0.5} y={sumbu - 0.6} fontSize={1.5} fill="#fde68a">
            ← {teks.keJauh} ({fmt(x)} cm)
          </text>
        )}
        <text x={ke(titik(X_LAYAR, 0)).x} y={ke(titik(0, -6)).y + 1.6} fontSize={1.4} fill="#cbd5e1" textAnchor="middle">
          {teks.labelLayar}
        </text>
        {nyata && terlihat(xA) && (
          <circle data-titik-temu={xA.toFixed(2)} cx={ke(titik(xA, yA)).x} cy={ke(titik(xA, yA)).y} r={0.6} fill="#fef9c3" style={{ filter: 'drop-shadow(0 0 0.6px #fde047)' }} />
        )}
        {nyata && !terlihat(xA) && (
          <text data-titik-temu={xA.toFixed(2)} x={JENDELA[2] - JENDELA[0] - 0.5} y={sumbu - 0.6} fontSize={1.5} fill="#fef3c7" textAnchor="end">
            {fmt(xA)} cm →
          </text>
        )}
        {!nyata && Number.isFinite(xA) && terlihat(xA) && (
          <circle data-titik-semu={xA.toFixed(2)} cx={ke(titik(xA, yA)).x} cy={ke(titik(xA, yA)).y} r={0.6} fill="none" stroke="#fde68a" strokeWidth={0.2} strokeDasharray="0.4 0.3" />
        )}
        {tajam && (
          <text x={ke(titik(X_LAYAR, 0)).x} y={ke(titik(0, 6.8)).y} fontSize={1.6} fill="#86efac" textAnchor="middle" data-tajam>
            {teks.tajam}
          </text>
        )}
      </g>
    )
  }

  const tepat = tebakan === 'menjauh'
  const kenop = 'h-11 min-w-11 rounded-full border-2 border-indigo-300 bg-white px-3 text-lg font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
  const ringkasan = !Number.isFinite(xA) ? teks.ringkasan.sejajar : xA > 0 ? `${teks.ringkasan.nyata} ${fmt(xA)} cm.` : `${teks.ringkasan.maya} ${fmt(xA)} cm.`

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="lilin-o36" className="w-full text-sm font-medium text-slate-700 dark:text-slate-300 sm:w-auto">
            {teks.labelLilin}: <span className="font-mono">x = {fmt(x)} cm</span>
          </label>
          <button type="button" aria-label={teks.geserKiri} disabled={tebakan === null || x <= -100} onClick={() => geser(x - 0.1)} className={kenop}>
            {'◀\uFE0E'}
          </button>
          <input
            id="lilin-o36"
            type="range"
            data-posisi-lilin
            min={-100}
            max={-5}
            step={0.1}
            value={x}
            disabled={tebakan === null}
            onChange={(e) => geser(Number(e.target.value))}
            className="h-11 min-w-24 flex-1 accent-indigo-600 disabled:opacity-40"
          />
          <button type="button" aria-label={teks.geserKanan} disabled={tebakan === null || x >= -5} onClick={() => geser(x + 0.1)} className={kenop}>
            {'▶\uFE0E'}
          </button>
        </div>
      }
      hasil={
        tebakan !== null ? (
          <div className="space-y-2">
            {!terungkap && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.ajakanGeser}</p>}
            {terungkap && (
              <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
              </HasilTebakan>
            )}
            {terungkap && <PengukurVergensi V={h.V} P={P} teks={teks.meter} lang={lang} skala={22} />}
            {terungkap && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.tantangan}</p>}
            {terungkap && (
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {teks.sudahDicoba}{' '}
                <span data-syarat="tajam" data-tercapai={tajamPernah} className={`mr-2 inline-block ${tajamPernah ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {tajamPernah ? '✓' : '○'} {teks.syaratTajam}
                </span>
                <span data-syarat="dalam-f" data-tercapai={dalamFPernah} className={`inline-block ${dalamFPernah ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {dalamFPernah ? '✓' : '○'} {teks.syaratDalamF}
                </span>
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <MejaOptik
        elemen={LENSA}
        sinar={sinar}
        jendela={JENDELA}
        berasap
        gayaSinar={{ tebal: 0.8 }}
        tampilkanSumbu
        judul={teks.judulGambar}
        perpanjangan={perpanjangan}
        lapisanBawah={lapisanBawah}
        lapisan={lapisan}
      />
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.lilin} {fmt(x)} cm. {ringkasan}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
