import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO41En } from '../content/en/o41-lup.js'
import type { lessonO41 } from '../content/o41-lup.js'
import { angka } from '../lib/angka-tampil.js'
import { lup, ukuranTampak } from '../lib/mata-model.js'
import { JendelaTampak } from './alat/JendelaTampak.js'
import { KenopGeser } from './alat/KenopGeser.js'

/**
 * Peraga #31 (O41) "Satu Lup, Tiga Pasang Mata". Jalur A: mata santai.
 *   Tahap 1: pilih pengamat (adik 10 cm, dewasa 25 cm, nenek 50 cm);
 *            huruf 2 mm diletakkan di titik dekatnya; batang ukuran tampak.
 *   Tahap 2: lup +20 D dipasang; kenop posisi huruf (2,0–8,0 cm).
 *            Tantangan: tajam bagi mata santai (huruf di F ± 2 mm,
 *            sinar keluar sejajar). Lalu perbesaran tiap pengamat: 2×, 5×, 10×.
 */
type Teks = (typeof lessonO41)['peraga'] | (typeof lessonO41En)['peraga']
type IdPengamat = 'adik' | 'dewasa' | 'nenek'

const TITIK_DEKAT: Readonly<Record<IdPengamat, number>> = { adik: 0.1, dewasa: 0.25, nenek: 0.5 }
const URUT: readonly IdPengamat[] = ['adik', 'dewasa', 'nenek']
const H = 0.002 // m, huruf 2 mm
const P_LUP = 20

export function PeragaLup({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [pengamat, setPengamat] = useState<IdPengamat | null>(null)
  const [dilihat, setDilihat] = useState<ReadonlySet<IdPengamat>>(new Set())
  const [sCm, setSCm] = useState(8)
  const [tercapai, setTercapai] = useState(false)

  const tahap2 = dilihat.size === 3
  const l = lup(P_LUP, sCm / 100, H)

  const pilih = (id: IdPengamat) => {
    setPengamat(id)
    setDilihat((d) => new Set([...d, id]))
  }
  const geser = (s: number) => {
    setSCm(s)
    if (!tercapai && lup(P_LUP, s / 100, H).sejajar) {
      setTercapai(true)
      onDicoba()
    }
  }

  const tepat = tebakan === 'nenek'
  const tampakTanpa = pengamat ? ukuranTampak(H, TITIK_DEKAT[pengamat]) : 0
  const tampakSekarang = tahap2 ? l.ukuranTampak : tampakTanpa
  // Kabur untuk mata santai: sebanding dengan vergensi berkas keluar.
  const kabur = tahap2 ? (l.sejajar ? 0 : Math.min(9, Math.abs(l.VAksen) * 1.2)) : 0
  const tombol = (aktif: boolean) =>
    `min-h-11 rounded-full border-2 px-3 py-1.5 text-sm font-medium disabled:opacity-40 ${aktif ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'}`

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          {!tahap2 && (
            <div>
              <div className="mb-1 text-sm font-medium text-slate-800 dark:text-slate-200">{teks.labelPengamat}</div>
              <div className="flex flex-wrap gap-2">
                {URUT.map((id) => (
                  <button key={id} type="button" data-pengamat={id} disabled={tebakan === null} aria-pressed={pengamat === id} onClick={() => pilih(id)} className={tombol(pengamat === id)}>
                    {teks.pengamat[id]}
                  </button>
                ))}
              </div>
            </div>
          )}
          {tahap2 && <KenopGeser label={teks.labelPosisi} nilaiTeks={`${angka(sCm, lang, 1)} cm`} min={2} max={8} step={0.1} nilai={sCm} onUbah={geser} dataAttr="posisi-huruf" />}
        </div>
      }
      hasil={
        tebakan !== null && dilihat.size > 0 ? (
          <div className="space-y-2">
            {tercapai && (
              <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
              </HasilTebakan>
            )}
            {tahap2 && !tercapai && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>}
            {!tahap2 && <p className="text-xs text-slate-500 dark:text-slate-400">{teks.dicobaSemua}</p>}
            <BatangUkuran teks={teks} lang={lang} dilihat={dilihat} denganLup={tercapai} />
          </div>
        ) : undefined
      }
    >
      {!tahap2 ? (
        <GambarTanpaLup teks={teks} dMeter={pengamat ? TITIK_DEKAT[pengamat] : null} />
      ) : (
        <>
          <p className="mb-1 text-xs text-slate-600 dark:text-slate-300">{teks.tahap2}</p>
          <GambarLup teks={teks} sCm={sCm} />
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300" data-sejajar={l.sejajar}>{l.sejajar ? teks.sejajar : teks.belumSejajar}</p>
        </>
      )}
      <JendelaTampak judul={teks.labelTampak} kabur={kabur} skala={Math.max(0.05, tampakSekarang / 0.04)} dataAttr={{ 'data-tampak': kabur > 0 ? 'kabur' : 'tajam', 'data-ukuran-tampak': tampakSekarang.toFixed(4) }}>
        <text x={50} y={46} textAnchor="middle" fontSize={44} fontWeight={700} fill="#0f172a">a</text>
      </JendelaTampak>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.ukuran} {angka(tampakSekarang, lang, 3)}. {kabur > 0 ? teks.ringkasan.kabur : teks.ringkasan.tajam}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function BatangUkuran({ teks, lang, dilihat, denganLup }: { readonly teks: Teks; readonly lang: Lang; readonly dilihat: ReadonlySet<IdPengamat>; readonly denganLup: boolean }) {
  const lebar = (n: number) => `${Math.min(100, (n / 0.045) * 100)}%`
  return (
    <div data-batang-ukuran className="rounded-lg border border-violet-200 p-2 text-xs text-slate-700 dark:border-violet-900 dark:text-slate-300">
      <div className="mb-1 font-semibold">{teks.judulUkuran}</div>
      {URUT.filter((id) => dilihat.has(id)).map((id) => {
        const tanpa = ukuranTampak(H, TITIK_DEKAT[id])
        const dengan = H / (1 / P_LUP)
        return (
          <div key={id} className="mb-1.5" data-baris-pengamat={id}>
            <div className="font-medium">{teks.namaPendek[id]}</div>
            <div className="flex items-center gap-2">
              <span className="w-24 shrink-0">{teks.tanpaLup}</span>
              <div className="h-2.5 flex-1 rounded bg-slate-100 dark:bg-slate-800"><div className="h-2.5 rounded bg-violet-400" style={{ width: lebar(tanpa) }} /></div>
              <span className="w-12 text-right font-mono tabular-nums">{angka(tanpa, lang, 3)}</span>
            </div>
            {denganLup && (
              <div className="flex items-center gap-2">
                <span className="w-24 shrink-0">{teks.denganLup}</span>
                <div className="h-2.5 flex-1 rounded bg-slate-100 dark:bg-slate-800"><div className="h-2.5 rounded bg-violet-600" style={{ width: lebar(dengan) }} /></div>
                <span className="w-12 text-right font-mono tabular-nums">{angka(dengan, lang, 3)}</span>
              </div>
            )}
            {denganLup && (
              <div className="text-right" data-perbesaran={id}>
                {teks.perbesaran}: {angka(dengan, lang, 3)} ÷ {angka(tanpa, lang, 3)} = <span className="font-semibold">{angka(dengan / tanpa, lang, 0)}×</span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** Tahap 1: mata di kanan, huruf di titik dekat (jarak linear, tinggi huruf dibesarkan 12×), kerucut ukuran tampak. */
function GambarTanpaLup({ teks, dMeter }: { readonly teks: Teks; readonly dMeter: number | null }) {
  const mataX = 92
  const sumbu = 16
  const x = dMeter === null ? null : mataX - 2 - (dMeter / 0.5) * 82
  const tinggi = 4 // satuan gambar (2 mm × 12)
  return (
    <svg role="img" aria-label={teks.labelGambarTanpa} viewBox="0 0 100 28" className="h-auto w-full select-none rounded-md bg-slate-50 dark:bg-slate-800" data-gambar-tanpa-lup>
      <line x1={2} y1={sumbu} x2={98} y2={sumbu} stroke="#94a3b8" strokeWidth={0.3} strokeDasharray="1 0.8" />
      {x !== null && (
        <g>
          <polygon points={`${mataX - 1.5},${sumbu} ${x},${sumbu - tinggi / 2} ${x},${sumbu + tinggi / 2}`} fill="#a78bfa" fillOpacity={0.3} stroke="#7c3aed" strokeWidth={0.25} />
          <line x1={x} y1={sumbu - tinggi / 2} x2={x} y2={sumbu + tinggi / 2} stroke="#0f172a" strokeWidth={0.9} className="dark:stroke-slate-100" />
          <text x={x} y={sumbu + tinggi / 2 + 4} textAnchor="middle" fontSize={2.6} className="fill-slate-700 dark:fill-slate-200">{teks.labelHuruf} · {Math.round((dMeter ?? 0) * 100)} cm</text>
        </g>
      )}
      <circle cx={mataX + 1.5} cy={sumbu} r={3} fill="#f8fafc" stroke="#334155" strokeWidth={0.35} />
      <circle cx={mataX - 0.8} cy={sumbu} r={1} fill="#0f172a" />
    </svg>
  )
}

/** Tahap 2: lup di x = 0 (cm), huruf di −s, sinar dari ujung huruf, perpanjangan putus-putus bila menyebar. */
function GambarLup({ teks, sCm }: { readonly teks: Teks; readonly sCm: number }) {
  const X0 = -9
  const X1 = 4
  const Y1 = 2.2
  const ke = (x: number, y: number) => ({ x: x - X0, y: Y1 - y })
  const h = 0.6 // tinggi huruf digambar (dibesarkan 3×)
  const f = 100 / P_LUP
  const tinggiLensa = 1.7
  const VA = -1 / (sCm / 100) + P_LUP
  const xBayangan = Math.abs(VA) < 1e-9 ? -Infinity : 100 / VA // cm
  const sinar = [-1.2, -0.4, 0.4, 1.2].map((y) => {
    const sMasuk = (y - h) / sCm
    const sKeluar = sMasuk - (y / 100) * P_LUP
    return { y, sKeluar }
  })
  const L = ke(0, 0)
  const tebal = 0.04
  return (
    <svg role="img" aria-label={teks.labelGambarLup} viewBox={`0 0 ${X1 - X0} ${2 * Y1}`} className="h-auto w-full select-none rounded-md bg-slate-900" data-gambar-lup data-s={sCm.toFixed(1)}>
      <line x1={0} y1={L.y} x2={X1 - X0} y2={L.y} stroke="#475569" strokeWidth={tebal * 0.6} strokeDasharray="0.15 0.12" />
      {[-f, f].map((x) => {
        const p = ke(x, 0)
        return (
          <g key={x}>
            <circle cx={p.x} cy={p.y} r={0.07} fill="#e2e8f0" />
            <text x={p.x} y={p.y + 0.35} textAnchor="middle" fontSize={0.3} fill="#cbd5e1">{x < 0 ? teks.labelF : `${teks.labelF}′`}</text>
          </g>
        )
      })}
      <path d={`M ${L.x} ${L.y - tinggiLensa} Q ${L.x + 0.5} ${L.y} ${L.x} ${L.y + tinggiLensa} Q ${L.x - 0.5} ${L.y} ${L.x} ${L.y - tinggiLensa} Z`} fill="#7dd3fc" fillOpacity={0.35} stroke="#bae6fd" strokeWidth={tebal * 0.8} />
      {sinar.map(({ y, sKeluar }, i) => {
        const a = ke(-sCm, h)
        const m = ke(0, y)
        const b = ke(X1, y + sKeluar * X1)
        const maya = sKeluar !== 0 && Number.isFinite(xBayangan) && xBayangan < 0
        const xBalik = Math.max(X0, maya ? xBayangan : X0)
        const c = ke(xBalik, y + sKeluar * xBalik)
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={m.x} y2={m.y} stroke="#f59e0b" strokeWidth={tebal} />
            <line x1={m.x} y1={m.y} x2={b.x} y2={b.y} stroke="#f59e0b" strokeWidth={tebal} />
            {(maya || !Number.isFinite(xBayangan)) && <line x1={m.x} y1={m.y} x2={c.x} y2={c.y} stroke="#fbbf24" strokeOpacity={0.6} strokeWidth={tebal * 0.8} strokeDasharray="0.12 0.1" data-garis="maya" />}
          </g>
        )
      })}
      {(() => {
        const a = ke(-sCm, 0)
        const b = ke(-sCm, h)
        return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#f8fafc" strokeWidth={0.12} data-huruf />
      })()}
      <g>
        <circle cx={ke(2.8, 0).x} cy={ke(2.8, 0).y} r={0.55} fill="#f8fafc" stroke="#334155" strokeWidth={0.05} />
        <circle cx={ke(2.4, 0).x} cy={ke(2.4, 0).y} r={0.2} fill="#0f172a" />
      </g>
    </svg>
  )
}
