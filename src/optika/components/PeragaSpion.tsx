import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO18En } from '../content/en/o18-cermin-vergensi.js'
import type { lessonO18 } from '../content/o18-cermin-vergensi.js'
import { angka } from '../lib/angka-tampil.js'
import { bayanganCermin, pantulIdeal } from '../lib/cermin-ideal.js'
import { KenopGeser } from './alat/KenopGeser.js'
import { PengukurVergensi } from './alat/PengukurVergensi.js'

/**
 * Peraga #33 (O18 ⊕ O20 ⊕ O21 ⊕ O22) "Spion dan Lampu Motor".
 *   Tahap 1: spion cembung R = −1,2 m; kenop jarak mobil (2–30 m, skala
 *     log di depan cermin, skala cm di balik cermin). Bayangan dan
 *     perpanjangan putus-putus baru tampak sesudah mobil digeser.
 *   Tahap 2: sakelar balik cermin → cekung R = 40 cm (skala cm sungguhan);
 *     tantangan bohlam di F (20 ± 0,3 cm) → V′ = 0; lalu bebas.
 * Selesai: mobil di ≥ 3 jarak, tantangan bohlam, dan benda di dalam F.
 */
type Teks = (typeof lessonO18)['peraga'] | (typeof lessonO18En)['peraga']

const R_SPION = -1.2
const R_CEKUNG = 0.4
const JARAK = [2, 3, 4, 6, 9, 13, 20, 30] as const
const MATA = 0.5

export function PeragaSpion({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [iJarak, setIJarak] = useState(3)
  const [dicoba, setDicoba] = useState<ReadonlySet<number>>(new Set([3]))
  const [cekung, setCekung] = useState(false)
  const [sCm, setSCm] = useState(50)
  const [tercapai, setTercapai] = useState(false)
  const [dalamF, setDalamF] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const cek = (d: ReadonlySet<number>, t: boolean, f: boolean) => {
    if (!selesai && d.size >= 3 && t && f) {
      setSelesai(true)
      onDicoba()
    }
  }
  const geserMobil = (i: number) => {
    setIJarak(i)
    const d = new Set(dicoba).add(i)
    setDicoba(d)
    cek(d, tercapai, dalamF)
  }
  const geserBenda = (s: number) => {
    setSCm(s)
    let t = tercapai
    let f = dalamF
    if (!t && Math.abs(s - 20) <= 0.3) {
      t = true
      setTercapai(true)
    }
    if (t && s < 19.5) {
      f = true
      setDalamF(true)
    }
    cek(dicoba, t, f)
  }

  const terungkap = tebakan !== null && dicoba.size >= 2
  const d = JARAK[iJarak]!
  const spion = bayanganCermin(R_SPION, d)
  const ukSpion = spion.m / (MATA + Math.abs(spion.xAksen))
  const ukDatar = 1 / (MATA + d)
  const tampakSeperti = 1 / ukSpion - MATA
  const s = sCm / 100
  const V = cekung ? -1 / s : -1 / d
  const P = cekung ? 2 / R_CEKUNG : 2 / R_SPION
  const VA = V + P
  const sejajar = cekung && Math.abs(VA) < 0.08
  const tepat = tebakan === 'dekat'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          {!cekung ? (
            <KenopGeser label={teks.labelJarakMobil} nilaiTeks={`${angka(d, lang, 0)} m`} min={0} max={JARAK.length - 1} step={1} nilai={iJarak} onUbah={geserMobil} nonaktif={tebakan === null} dataAttr="jarak-mobil" />
          ) : (
            <KenopGeser label={teks.labelPosisiBenda} nilaiTeks={`${angka(sCm, lang, 1)} cm`} min={5} max={60} step={0.5} nilai={sCm} onUbah={geserBenda} dataAttr="posisi-benda" />
          )}
          {terungkap && dicoba.size >= 3 && <Saklar nyala={cekung} onUbah={setCekung} label={teks.labelBalik} />}
        </div>
      }
      hasil={
        terungkap ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            {!cekung ? (
              <>
                <p className="text-sm text-slate-700 dark:text-slate-300" data-bayangan-spion={(spion.xAksen * 100).toFixed(1)}>
                  {teks.bayanganDi.replace('{x}', angka(Math.abs(spion.xAksen) * 100, lang, 1)).replace('{m}', angka(spion.m, lang, 3))}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{teks.tidakLewatF}</p>
                {dicoba.size >= 3 && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.langkahBalik}</p>}
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{tercapai ? teks.langkahBebas : teks.tantangan}</p>
                {tercapai && <p data-tercapai className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">✓ {teks.tercapai}</p>}
                <p data-sifat-cermin={sejajar ? 'sejajar' : VA > 0 ? 'nyata' : 'maya'} className="text-sm text-slate-700 dark:text-slate-300">
                  {sejajar ? teks.sifat.sejajar : VA > 0 ? teks.sifat.nyata : teks.sifat.maya}
                </p>
              </>
            )}
          </div>
        ) : undefined
      }
    >
      {cekung ? <GambarCekung teks={teks} sCm={sCm} /> : <GambarSpion teks={teks} d={d} tampakBayangan={terungkap} />}
      {!cekung && terungkap && (
        <div className="mt-2 rounded-md border border-slate-200 p-2 text-xs dark:border-slate-700" data-inset-spion>
          <div className="mb-1 font-semibold text-slate-600 dark:text-slate-300">{teks.insetJudul}</div>
          {([[teks.insetSpion, ukSpion], [teks.insetDatar, ukDatar]] as const).map(([lbl, u]) => (
            <div key={lbl} className="flex items-center gap-2">
              <span className="w-28 shrink-0 text-slate-700 dark:text-slate-300">{lbl}</span>
              <span className="inline-block h-3 rounded bg-sky-500" style={{ width: `${Math.min(100, (u / 0.5) * 100)}%` }} />
            </div>
          ))}
          <p className="mt-1 text-slate-700 dark:text-slate-300" data-tampak-seperti={tampakSeperti.toFixed(1)}>
            {teks.tampakSeperti.replace('{d}', angka(Math.round(tampakSeperti), lang, 0))}
          </p>
        </div>
      )}
      {terungkap && <PengukurVergensi judul={teks.judulVergensi} lang={lang} rentang={cekung ? [-21, 6] : [-3, 1]} baris={[{ label: teks.barisCermin, V, P }]} />}
      <p className="sr-only" aria-live="polite">
        {cekung ? `${teks.ringkasan.benda} ${angka(sCm, lang, 1)} cm` : `${teks.ringkasan.mobil} ${angka(d, lang, 0)} m`}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

const W = 300
const H = 120
const XM = 205
const SUMBU = 70

function GambarSpion({ teks, d, tampakBayangan }: { readonly teks: Teks; readonly d: number; readonly tampakBayangan: boolean }) {
  const xDepan = (m: number) => XM - 8 - ((Math.log(m) - Math.log(1.5)) / (Math.log(40) - Math.log(1.5))) * (XM - 20)
  const xBelakang = (cm: number) => XM + cm * 1.25
  const { xAksen, m } = bayanganCermin(R_SPION, d)
  const tinggi = 34
  const xMobil = xDepan(d)
  const xBay = xBelakang(Math.abs(xAksen) * 100)
  const yBay = SUMBU - m * tinggi
  const titikCermin = [SUMBU - tinggi * 0.6, SUMBU]
  return (
    <svg role="img" aria-label={teks.labelGambar} viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none rounded-md bg-slate-950" data-gambar-spion data-jarak={d}>
      <line x1={0} y1={SUMBU} x2={W} y2={SUMBU} stroke="#475569" strokeWidth={0.5} strokeDasharray="3 2" />
      {[2, 5, 10, 20].map((m2) => (
        <g key={m2}>
          <line x1={xDepan(m2)} y1={SUMBU + 2} x2={xDepan(m2)} y2={SUMBU + 5} stroke="#64748b" strokeWidth={0.6} />
          <text x={xDepan(m2)} y={SUMBU + 12} textAnchor="middle" fontSize={8} fill="#94a3b8">{m2} m</text>
        </g>
      ))}
      {[20, 40, 60].map((cm) => (
        <text key={cm} x={xBelakang(cm)} y={SUMBU + 12} textAnchor="middle" fontSize={7.5} fill="#94a3b8">{cm}</text>
      ))}
      <text x={6} y={H - 6} fontSize={8} fill="#94a3b8">← {teks.skalaDepan}</text>
      <text x={W - 4} y={H - 6} textAnchor="end" fontSize={8} fill="#94a3b8">{teks.skalaBelakang} →</text>
      <circle cx={xBelakang(60)} cy={SUMBU} r={1.6} fill="#f472b6" />
      <text x={xBelakang(60)} y={SUMBU - 4} textAnchor="middle" fontSize={8} fill="#f9a8d4">{teks.labelF}</text>
      {/* mobil */}
      <g data-mobil>
        <line x1={xMobil} y1={SUMBU} x2={xMobil} y2={SUMBU - tinggi} stroke="#f8fafc" strokeWidth={1.6} />
        <polygon points={`${xMobil},${SUMBU - tinggi - 3} ${xMobil - 2.5},${SUMBU - tinggi + 2} ${xMobil + 2.5},${SUMBU - tinggi + 2}`} fill="#f8fafc" />
        <text x={xMobil} y={SUMBU - tinggi - 6} textAnchor="middle" fontSize={8.5} fill="#f8fafc">{teks.mobil}</text>
      </g>
      {tampakBayangan &&
        titikCermin.map((y, i) => {
          const dx = XM - xBay
          const dy = y - yBay
          const ujung = { x: XM + dx * 6, y: y + dy * 6 }
          return (
            <g key={i}>
              <line x1={xMobil} y1={SUMBU - tinggi} x2={XM} y2={y} stroke="#fbbf24" strokeWidth={0.8} />
              <line x1={XM} y1={y} x2={ujung.x} y2={ujung.y} stroke="#fbbf24" strokeWidth={0.8} strokeOpacity={0.8} />
              <line x1={XM} y1={y} x2={xBay} y2={yBay} stroke="#fbbf24" strokeWidth={0.6} strokeDasharray="2 1.5" data-perpanjangan-spion />
            </g>
          )
        })}
      <path d={`M ${XM - 4} ${SUMBU - 50} Q ${XM + 4} ${SUMBU} ${XM - 4} ${SUMBU + 50}`} fill="none" stroke="#e2e8f0" strokeWidth={2.2} data-elemen="cermin-cembung" />
      {tampakBayangan && (
        <g data-bayangan>
          <line x1={xBay} y1={SUMBU} x2={xBay} y2={yBay} stroke="#a7f3d0" strokeWidth={1.4} strokeDasharray="2 1.2" />
          <text x={xBay} y={yBay - 3} textAnchor="middle" fontSize={7.5} fill="#a7f3d0">{teks.bayangan}</text>
        </g>
      )}
    </svg>
  )
}

/** Cermin cekung R = 40 cm dalam skala cm sungguhan (1 cm = 2,2 satuan). */
function GambarCekung({ teks, sCm }: { readonly teks: Teks; readonly sCm: number }) {
  const K = 2.2
  const R = R_CEKUNG * 100
  const h = 4
  const ke = (x: number, y: number) => ({ x: XM + x * K, y: SUMBU - y * K })
  const { xAksen, m } = bayanganCermin(R_CEKUNG, sCm / 100)
  const xa = xAksen * 100 // + = di depan (kiri)
  const hingga = Number.isFinite(xa) && Math.abs(xa) < 400
  const sinar = (yKena: number, u: number, i: number) => {
    const uA = pantulIdeal(R, yKena, u)
    const a = ke(-sCm, h)
    const b = ke(0, yKena)
    const c = ke(-70, yKena + uA * 70)
    const e = ke(40, yKena - uA * 40)
    return (
      <g key={i}>
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fbbf24" strokeWidth={0.9} />
        <line x1={b.x} y1={b.y} x2={c.x} y2={c.y} stroke="#fbbf24" strokeWidth={0.9} strokeOpacity={0.85} />
        {hingga && xa < 0 && <line x1={b.x} y1={b.y} x2={e.x} y2={e.y} stroke="#fbbf24" strokeWidth={0.6} strokeDasharray="2 1.5" />}
      </g>
    )
  }
  const benda = ke(-sCm, 0)
  const ujung = ke(-sCm, h)
  const bay = ke(-xa, 0)
  const bayUjung = ke(-xa, m * h)
  return (
    <svg role="img" aria-label={teks.labelGambar} viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none rounded-md bg-slate-950" data-gambar-cekung data-s={sCm}>
      <line x1={0} y1={SUMBU} x2={W} y2={SUMBU} stroke="#475569" strokeWidth={0.5} strokeDasharray="3 2" />
      {sinar(h, 0, 0)}
      {sinar(0, -h / sCm, 1)}
      <path d={`M ${XM + 4} ${SUMBU - 45} Q ${XM - 4} ${SUMBU} ${XM + 4} ${SUMBU + 45}`} fill="none" stroke="#e2e8f0" strokeWidth={2.2} data-elemen="cermin-cekung" />
      {[
        [R / 2, teks.labelF, '#f472b6'],
        [R, teks.labelC, '#94a3b8'],
      ].map(([x, l, w]) => {
        const p = ke(-(x as number), 0)
        return (
          <g key={l as string}>
            <circle cx={p.x} cy={p.y} r={1.6} fill={w as string} />
            <text x={p.x} y={p.y + 8} textAnchor="middle" fontSize={8} fill={w as string}>{l as string}</text>
          </g>
        )
      })}
      <line x1={benda.x} y1={benda.y} x2={ujung.x} y2={ujung.y} stroke="#fde68a" strokeWidth={1.6} />
      <circle cx={ujung.x} cy={ujung.y} r={1.8} fill="#f97316" />
      <text x={ujung.x} y={ujung.y - 4} textAnchor="middle" fontSize={8} fill="#fde68a">{teks.benda}</text>
      {hingga && (
        <g data-bayangan>
          <line x1={bay.x} y1={bay.y} x2={bayUjung.x} y2={bayUjung.y} stroke="#a7f3d0" strokeWidth={1.4} strokeDasharray={xa < 0 ? '2 1.2' : undefined} />
          <text x={bayUjung.x} y={bayUjung.y + (m > 0 ? -3 : 7)} textAnchor="middle" fontSize={7.5} fill="#a7f3d0">{teks.bayangan}</text>
        </g>
      )}
    </svg>
  )
}
