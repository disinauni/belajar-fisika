import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO14En } from '../content/en/o14-maya-nyata.js'
import type { lessonO14 } from '../content/o14-maya-nyata.js'
import {
  bayanganDunia1,
  DUNIA1,
  lebarBercakDinding,
  pandanganDunia1,
  SKALA_TEGAK,
  tangkapanDunia1,
  tangkapanDunia2,
  xMataDunia1,
  type PandanganMata,
  type PosisiLayarD2,
  type TangkapanLayar,
} from '../lib/dua-dunia.js'
import { normalkan, type Elemen, type Sinar, type Titik, type Warna } from '../lib/sinar.js'
import { KELAS_PILIH, WARNA } from './diagram/cermin-svg.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #13 (O14): dua dunia bertab (M11-31) dengan benda yang sama,
 * panah bercahaya (ujung A jingga, pangkal B biru, M11-20). Dunia 1:
 * kaca pembesar kotak hitam f = 10 cm, layar di 30 cm, dinding 80 cm.
 * Dunia 2: cermin datar, layar di balik cermin (tepat di bayangan) atau
 * di depan cermin. Tinggi digambar 3× (transformasi afin y yang tetap
 * menjaga lensa tipis ideal), jarak mendatar sebenarnya.
 * Tanpa asap, berkas tidak digambar (M11-12): hanya yang jatuh di layar,
 * dinding, dan mata.
 */
type Teks = (typeof lessonO14)['peraga'] | (typeof lessonO14En)['peraga']

const K = SKALA_TEGAK
const H_PANAH = DUNIA1.tinggiPanah * K
const R_LENSA = (DUNIA1.diameter / 2) * K

function kipas(asal: Titik, ke: readonly Titik[], warna: Warna): Sinar[] {
  return ke.map((p) => ({ asal, arah: normalkan({ x: p.x - asal.x, y: p.y - asal.y }), warna }))
}

export function PeragaDuaDunia({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [diungkap, setDiungkap] = useState(false)
  const [dunia, setDunia] = useState<1 | 2>(1)
  const [layar1, setLayar1] = useState(true)
  const [asap1, setAsap1] = useState(false)
  const [jarak, setJarak] = useState(15)
  const [mata1, setMata1] = useState(false)
  const [layar2, setLayar2] = useState<PosisiLayarD2>('tidak')
  const [asap2, setAsap2] = useState(false)
  const [mata2, setMata2] = useState(false)
  const [syarat, setSyarat] = useState<{ balik: boolean; depan: boolean; lima: boolean }>({ balik: false, depan: false, lima: false })
  const [selesai, setSelesai] = useState(false)

  const catat = (tambah: Partial<typeof syarat>) => {
    const baru = { ...syarat, ...tambah }
    setSyarat(baru)
    if (!selesai && baru.balik && baru.depan && baru.lima) {
      setSelesai(true)
      onDicoba()
    }
  }
  const ungkap = () => {
    setDiungkap(true)
    setLayar1(false)
    setAsap1(true)
    setMata1(true)
  }
  const aturJarak = (j: number) => {
    setJarak(j)
    if (j === 5 && mata1) catat({ lima: true })
  }
  const aturMata1 = (v: boolean) => {
    setMata1(v)
    if (v && jarak === 5) catat({ lima: true })
  }
  const aturLayar2 = (p: PosisiLayarD2) => {
    setLayar2(p)
    if (p !== 'tidak') catat({ [p]: true })
  }

  const tepat = tebakan === 'tetap-ada'
  const umpan = teks.umpanBalikTebakan as Readonly<Record<string, string>>
  const pandang: PandanganMata = dunia === 1 ? pandanganDunia1(jarak, layar1) : 'tegakCermin'
  const tangkap: TangkapanLayar | null = dunia === 1 ? (layar1 ? tangkapanDunia1(jarak) : null) : layar2 === 'tidak' ? null : tangkapanDunia2(layar2)
  const mataTerbuka = dunia === 1 ? mata1 : mata2

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !diungkap ? (
          <button type="button" data-ungkap disabled={tebakan === null} onClick={ungkap} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
            {teks.tombolUngkap}
          </button>
        ) : dunia === 1 ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <Saklar nyala={layar1} onUbah={setLayar1} label={teks.layarMasuk} />
              <Saklar nyala={asap1} onUbah={setAsap1} label={teks.asap} />
              <Saklar nyala={mata1} onUbah={aturMata1} label={teks.mata} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-full text-sm font-medium text-slate-700 sm:w-auto dark:text-slate-300">{teks.jarakPanah}:</span>
              {[15, 5].map((j) => (
                <button key={j} type="button" data-jarak-panah={j} aria-pressed={jarak === j} onClick={() => aturJarak(j)} className={KELAS_PILIH(jarak === j)}>
                  {j} cm
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-full text-sm font-medium text-slate-700 dark:text-slate-300">{teks.posisiLayar}:</span>
              {(['tidak', 'balik', 'depan'] as const).map((p) => (
                <button key={p} type="button" data-layar-d2={p} aria-pressed={layar2 === p} onClick={() => aturLayar2(p)} className={KELAS_PILIH(layar2 === p)}>
                  {p === 'tidak' ? teks.layarTidak : p === 'balik' ? teks.layarBalik : teks.layarDepan}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Saklar nyala={asap2} onUbah={setAsap2} label={teks.asap} />
              <Saklar nyala={mata2} onUbah={setMata2} label={teks.mata} />
            </div>
          </div>
        )
      }
      hasil={
        diungkap && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {umpan[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <p className="text-sm text-slate-700 dark:text-slate-300" data-syarat-d14={`${syarat.balik ? 'balik' : ''},${syarat.depan ? 'depan' : ''},${syarat.lima ? 'lima' : ''}`}>
              {teks.sudahDicoba}{' '}
              {(['balik', 'depan', 'lima'] as const).map((s) => (
                <span key={s} className={`mr-2 inline-block ${syarat[s] ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {syarat[s] ? '✓' : '○'} {teks.syarat[s]}
                </span>
              ))}
            </p>
          </div>
        ) : undefined
      }
    >
      <div role="tablist" aria-label={teks.label} className="mb-2 grid grid-cols-2 gap-1">
        {([1, 2] as const).map((d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={dunia === d}
            data-tab-dunia={d}
            disabled={!diungkap && d === 2}
            onClick={() => setDunia(d)}
            className={`min-h-11 rounded-t-md border-b-2 px-2 text-xs leading-tight font-medium sm:text-sm disabled:opacity-40 ${dunia === d ? 'border-indigo-600 text-indigo-700 dark:text-indigo-300' : 'border-transparent text-slate-500 dark:text-slate-400'}`}
          >
            {d === 1 ? teks.dunia1 : teks.dunia2}
          </button>
        ))}
      </div>
      <div data-dunia={dunia} data-layar={dunia === 1 ? (layar1 ? 'masuk' : 'keluar') : layar2} data-tangkap={tangkap ?? ''} data-pandang={mataTerbuka ? pandang : ''} data-jarak={jarak}>
        {dunia === 1 ? <Dunia1 teks={teks} jarak={jarak} layar={layar1} asap={asap1} /> : <Dunia2 teks={teks} layar={layar2} asap={asap2} />}
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{teks.labelSkala}</p>
        {tangkap && (
          <p data-tangkapan={tangkap} className="mt-1 rounded border border-slate-200 px-2 py-1 text-sm text-slate-800 dark:border-slate-700 dark:text-slate-200">
            {teks.layarTerima[tangkap]}
          </p>
        )}
        {mataTerbuka && <InsetMata pandang={pandang} judul={teks.judulMata} keterangan={teks.lihat[pandang]} />}
      </div>
      <p className="sr-only" aria-live="polite">
        {diungkap ? `${dunia === 1 ? teks.dunia1 : teks.dunia2}. ${tangkap ? teks.layarTerima[tangkap] : ''} ${mataTerbuka ? teks.lihat[pandang] : ''}` : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function Panah({ ke, x, ujung, t, garis = 'penuh' }: { readonly ke: (p: Titik) => Titik; readonly x: number; readonly ujung: number; readonly t: number; readonly garis?: 'penuh' | 'putus' }) {
  const a = ke({ x, y: 0 })
  const b = ke({ x, y: ujung })
  const arah = Math.sign(b.y - a.y) || 1
  return (
    <g data-panah={garis}>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#e2e8f0" strokeWidth={t * 1.6} strokeDasharray={garis === 'putus' ? `${t * 3} ${t * 2}` : undefined} />
      <polygon points={`${b.x},${b.y} ${b.x - t * 3},${b.y - arah * t * 5} ${b.x + t * 3},${b.y - arah * t * 5}`} fill="#f97316" />
      <circle cx={a.x} cy={a.y} r={t * 2.2} fill="#3b82f6" />
    </g>
  )
}

function Dunia1({ teks, jarak, layar, asap }: { readonly teks: Teks; readonly jarak: number; readonly layar: boolean; readonly asap: boolean }) {
  const bay = bayanganDunia1(jarak)
  const xMata = xMataDunia1(jarak)
  const jendela = [-20, -22, 88, 22] as const
  const elemen = useMemo<Elemen[]>(() => {
    const e: Elemen[] = [
      { jenis: 'lensa-tipis', id: 'lup', pusat: { x: 0, y: 0 }, setengahTinggi: R_LENSA, f: DUNIA1.f },
      { jenis: 'penghalang', id: 'dinding', a: { x: DUNIA1.xDinding, y: -22 }, b: { x: DUNIA1.xDinding, y: 22 } },
    ]
    if (layar) e.push({ jenis: 'layar', id: 'layar', a: { x: DUNIA1.xLayar, y: -18 }, b: { x: DUNIA1.xLayar, y: 18 } })
    return e
  }, [layar])
  const titikLensa = [-0.875, -0.45, 0, 0.45, 0.875].map((u) => ({ x: 0, y: u * R_LENSA }))
  const sinar = asap ? [...kipas({ x: -jarak, y: H_PANAH }, titikLensa, 'jingga'), ...kipas({ x: -jarak, y: 0 }, titikLensa, 'biru')] : []
  const lebarBercak = bay.nyata ? lebarBercakDinding(bay.x) : null
  return (
    <MejaOptik
      elemen={elemen}
      sinar={sinar}
      jendela={jendela}
      berasap={asap}
      tampilkanSumbu
      judul={teks.dunia1}
      lapisan={(ke) => {
        const t = (jendela[2] - jendela[0]) / 300
        return (
          <g>
            <Panah ke={ke} x={-jarak} ujung={H_PANAH} t={t} />
            <text x={ke({ x: 0, y: R_LENSA + 2 }).x} y={ke({ x: 0, y: R_LENSA + 2 }).y} fontSize={t * 8} fill={WARNA.redup} textAnchor="middle">
              {teks.lensa}
            </text>
            <text x={ke({ x: DUNIA1.xDinding - 1, y: 19 }).x} y={ke({ x: 0, y: 19 }).y} fontSize={t * 8} fill={WARNA.redup} textAnchor="end">
              {teks.dinding}
            </text>
            {/* gambar tajam di layar (bayangan nyata tepat di layar) */}
            {layar && bay.nyata && Math.abs(bay.x - DUNIA1.xLayar) < 0.5 && <Panah ke={ke} x={DUNIA1.xLayar + 1.2} ujung={bay.tinggi * K} t={t} />}
            {/* bercak kabur di layar saat bayangan maya */}
            {layar && !bay.nyata && <rect x={ke({ x: DUNIA1.xLayar + 0.6, y: 0 }).x} y={ke({ x: 0, y: 17 }).y} width={t * 4} height={ke({ x: 0, y: -17 }).y - ke({ x: 0, y: 17 }).y} fill="#fde68a" fillOpacity={0.35} />}
            {/* bercak kabur di dinding saat layar keluar */}
            {!layar && lebarBercak !== null && (
              <g data-bercak-dinding={lebarBercak.toFixed(1)}>
                <rect x={ke({ x: DUNIA1.xDinding - 1.4, y: 0 }).x} y={ke({ x: 0, y: (lebarBercak / 2) * K }).y} width={t * 4} height={ke({ x: 0, y: -(lebarBercak / 2) * K }).y - ke({ x: 0, y: (lebarBercak / 2) * K }).y} fill="#fde68a" fillOpacity={0.45} />
                <text x={ke({ x: DUNIA1.xDinding - 2.5, y: 0 }).x} y={ke({ x: 0, y: -19 }).y} fontSize={t * 8} fill="#fde68a" textAnchor="end">
                  {teks.bercakDinding.replace('{w}', String(Math.round(lebarBercak)))}
                </text>
              </g>
            )}
            {/* bayangan maya: perpanjangan putus-putus ungu ke titik seolah-asal */}
            {!bay.nyata && asap &&
              titikLensa.slice(0, 5).map((p, i) => {
                const q = ke(p)
                const v = ke({ x: bay.x, y: bay.tinggi * K })
                return <line key={i} x1={q.x} y1={q.y} x2={v.x} y2={v.y} stroke={WARNA.maya} strokeWidth={t} strokeDasharray={`${t * 6} ${t * 4}`} data-garis="maya" />
              })}
            {!bay.nyata && asap && <Panah ke={ke} x={bay.x} ujung={bay.tinggi * K} t={t} garis="putus" />}
            <Mata ke={ke} p={{ x: xMata, y: 0 }} t={t} />
          </g>
        )
      }}
    />
  )
}

function Dunia2({ teks, layar, asap }: { readonly teks: Teks; readonly layar: PosisiLayarD2; readonly asap: boolean }) {
  const jendela = [-26, -16, 50, 28] as const
  const xPanah = 15
  const elemen = useMemo<Elemen[]>(() => {
    const e: Elemen[] = [{ jenis: 'cermin-datar', id: 'cermin', a: { x: 0, y: 24 }, b: { x: 0, y: -12 } }]
    if (layar === 'balik') e.push({ jenis: 'layar', id: 'layar', a: { x: -xPanah, y: -10 }, b: { x: -xPanah, y: 14 } })
    if (layar === 'depan') e.push({ jenis: 'layar', id: 'layar', a: { x: 26, y: 8 }, b: { x: 26, y: 22 } })
    return e
  }, [layar])
  const titikCermin = [-9, -3, 3, 9, 15, 21].map((y) => ({ x: 0, y }))
  const sinar = asap ? [...kipas({ x: xPanah, y: H_PANAH }, titikCermin, 'jingga'), ...kipas({ x: xPanah, y: 0 }, titikCermin, 'biru')] : []
  return (
    <MejaOptik
      elemen={elemen}
      sinar={sinar}
      jendela={jendela}
      berasap={asap}
      judul={teks.dunia2}
      lapisan={(ke) => {
        const t = (jendela[2] - jendela[0]) / 300
        return (
          <g>
            <rect x={0} y={0} width={ke({ x: 0, y: 0 }).x} height={ke({ x: 0, y: -16 }).y} fill="#334155" fillOpacity={0.3} />
            <Panah ke={ke} x={xPanah} ujung={H_PANAH} t={t} />
            <text x={ke({ x: 1, y: 26 }).x} y={ke({ x: 0, y: 26 }).y} fontSize={t * 8} fill={WARNA.redup}>
              {teks.cermin}
            </text>
            {asap &&
              titikCermin.map((p, i) => {
                const q = ke(p)
                const v = ke({ x: -xPanah, y: H_PANAH })
                return <line key={i} x1={q.x} y1={q.y} x2={v.x} y2={v.y} stroke={WARNA.maya} strokeWidth={t} strokeDasharray={`${t * 6} ${t * 4}`} data-garis="maya" />
              })}
            {asap && <Panah ke={ke} x={-xPanah} ujung={H_PANAH} t={t} garis="putus" />}
            {layar === 'depan' && <rect x={ke({ x: 26.6, y: 0 }).x} y={ke({ x: 0, y: 21.5 }).y} width={t * 4} height={ke({ x: 0, y: 8.5 }).y - ke({ x: 0, y: 21.5 }).y} fill="#fde68a" fillOpacity={0.45} />}
            <Mata ke={ke} p={{ x: 44, y: 4 }} t={t} />
          </g>
        )
      }}
    />
  )
}

function Mata({ ke, p, t }: { readonly ke: (q: Titik) => Titik; readonly p: Titik; readonly t: number }) {
  const q = ke(p)
  return (
    <g data-mata-benda>
      <ellipse cx={q.x} cy={q.y} rx={t * 4} ry={t * 2.6} fill="#f8fafc" stroke="#334155" strokeWidth={t * 0.6} />
      <circle cx={q.x - t * 1.4} cy={q.y} r={t * 1.4} fill="#0f172a" />
    </g>
  )
}

function InsetMata({ pandang, judul, keterangan }: { readonly pandang: PandanganMata; readonly judul: string; readonly keterangan: string }) {
  const tinggi = pandang === 'terbalikMelayang' ? -16 : pandang === 'tegakBesar' ? 24 : pandang === 'tegakCermin' ? 12 : 0
  return (
    <div className="mt-2 flex items-center gap-3" data-inset-mata={pandang}>
      <svg viewBox="-20 -30 40 60" className="h-20 w-14 shrink-0 rounded-md bg-slate-950 ring-1 ring-slate-700" aria-hidden="true">
        {pandang === 'terhalang' ? (
          <rect x={-14} y={-24} width={28} height={48} fill="#e2e8f0" fillOpacity={0.15} />
        ) : (
          <g>
            <line x1={0} y1={-tinggi / 2 + (tinggi > 0 ? tinggi : 0)} x2={0} y2={tinggi > 0 ? -tinggi / 2 : tinggi / 2 * -1 + tinggi} stroke="#e2e8f0" strokeWidth={2} />
            <circle cx={0} cy={tinggi > 0 ? tinggi / 2 : -tinggi / 2 + tinggi} r={2.4} fill="#3b82f6" />
            <polygon points={tinggi > 0 ? `0,${-tinggi / 2 - 4} -3.5,${-tinggi / 2 + 2} 3.5,${-tinggi / 2 + 2}` : `0,${-tinggi / 2 + 4} -3.5,${-tinggi / 2 - 2} 3.5,${-tinggi / 2 - 2}`} fill="#f97316" />
          </g>
        )}
      </svg>
      <div>
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
        <p className="text-sm text-slate-800 dark:text-slate-200">{keterangan}</p>
      </div>
    </div>
  )
}
