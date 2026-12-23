import { useMemo, useState, type ReactNode } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO33En } from '../content/en/o33-titik-fokus.js'
import type { lessonO33 } from '../content/o33-titik-fokus.js'
import { bayanganLampu, F_KELENGKUNGAN, F_UKUR, JARAK_LAMPU_DEKAT, lebarBercak, SETENGAH_BERKAS, statistik, ulangan } from '../lib/bangku-fokus.js'
import { berkasSejajar, berkasTitik, titik, type Elemen, type Titik } from '../lib/sinar.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #23 (O33) "Bangku Fokus": berkas sejajar, lensa tipis yang
 * kelengkungannya diatur (tanpa angka), penggaris di sumbu (F10), layar
 * sebagai ALAT UKUR (F7) dengan bercak yang mengecil/membesar, tabel 5
 * ulangan + rata-rata + rentang (F20), lalu tahap kedua: lampu dibawa ke
 * 40 cm (penawar mis.f-tergantung-benda). Selesai: 5 catatan + tahap dua.
 */
type Teks = (typeof lessonO33)['peraga'] | (typeof lessonO33En)['peraga']

const H_LENSA = 4.5
const MULAI_LAYAR = [24, 7, 28, 9, 21] as const
const fmt = (n: number, lang: Lang, d = 1) => n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

export interface PeragaBangkuFokusProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

export function PeragaBangkuFokus({ teks, onDicoba, lang = 'id' }: PeragaBangkuFokusProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [k, setK] = useState(0)
  const [digeser, setDigeser] = useState(false)
  const [mengukur, setMengukur] = useState(false)
  const [layarX, setLayarX] = useState<number>(MULAI_LAYAR[0])
  const [data, setData] = useState<readonly number[]>([])
  const [dekat, setDekat] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const f = F_KELENGKUNGAN[k]!
  const u = ulangan(Math.min(data.length, 4))
  const fokusTampil = mengukur && !dekat ? u.fokus : f
  const lebar = lebarBercak(layarX, u)
  const jendela = dekat ? ([-44, -7, 38, 7] as const) : ([-13, -7, 38, 7] as const)
  const xTajam = bayanganLampu(JARAK_LAMPU_DEKAT, F_UKUR)

  const elemen = useMemo<Elemen[]>(() => {
    const e: Elemen[] = [{ jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: H_LENSA, f: fokusTampil }]
    if (mengukur && !dekat) e.push({ jenis: 'layar', id: 'layar', a: titik(layarX, -6.5), b: titik(layarX, 6.5) })
    return e
  }, [fokusTampil, mengukur, dekat, layarX])

  const sinar = useMemo(
    () =>
      dekat
        ? berkasTitik(titik(-JARAK_LAMPU_DEKAT, 0), 0, 2 * Math.atan((H_LENSA - 0.6) / JARAK_LAMPU_DEKAT), 9)
        : berkasSejajar(titik(-12.5, 0), 0, 2 * SETENGAH_BERKAS, 7),
    [dekat],
  )

  const ubahK = (n: number) => {
    const b = Math.max(0, Math.min(F_KELENGKUNGAN.length - 1, n))
    setK(b)
    if (b !== 0) setDigeser(true)
  }
  const geserLayar = (x: number) => setLayarX(Math.round(Math.max(4, Math.min(35, x)) * 10) / 10)
  const catat = () => {
    if (data.length >= 5) return
    const baru = [...data, layarX]
    setData(baru)
    if (baru.length < 5) setLayarX(MULAI_LAYAR[baru.length]!)
  }
  const bawaDekat = () => {
    setDekat(true)
    if (!selesai) {
      setSelesai(true)
      onDicoba()
    }
  }

  const tepat = tebakan === 'lebih-dekat'
  const st = statistik(data)
  const kenop = 'h-11 min-w-11 rounded-full border-2 border-indigo-300 bg-white px-3 text-lg font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
  const tampilF = digeser && (!mengukur || dekat)

  const lapisanBawah = (ke: (p: Titik) => Titik) => {
    const w = 26 / (mengukur || dekat ? F_UKUR : f)
    const a = ke(titik(0, H_LENSA))
    const b = ke(titik(0, -H_LENSA))
    return (
      <path
        data-bentuk-lensa={k}
        d={`M ${a.x} ${a.y} Q ${a.x + 2 * w} ${(a.y + b.y) / 2} ${b.x} ${b.y} Q ${a.x - 2 * w} ${(a.y + b.y) / 2} ${a.x} ${a.y} Z`}
        fill="#a5f3fc"
        fillOpacity={0.35}
        stroke="#e0f2fe"
        strokeWidth={0.12}
      />
    )
  }

  const lapisan = (ke: (p: Titik) => Titik) => {
    const sumbu = ke(titik(0, 0)).y
    const garis: ReactNode[] = []
    for (let x = 0; x <= 35; x += 5) {
      const p = ke(titik(x, 0))
      garis.push(
        <g key={x}>
          <line x1={p.x} y1={sumbu} x2={p.x} y2={sumbu + 0.6} stroke="#94a3b8" strokeWidth={0.1} />
          <text x={p.x} y={sumbu + 1.8} fontSize={1.1} fill="#94a3b8" textAnchor="middle">
            {x}
          </text>
        </g>,
      )
    }
    const fP = ke(titik(dekat ? F_UKUR : f, 0))
    const l0 = ke(titik(0, 0))
    return (
      <g>
        <g data-penggaris>{garis}</g>
        {tampilF && (
          <g data-titik-fokus={dekat ? F_UKUR : f}>
            <circle cx={fP.x} cy={fP.y} r={0.45} fill="#f8fafc" />
            <text x={fP.x} y={fP.y - 3.2} fontSize={1.5} fill="#f8fafc" textAnchor="middle">
              {teks.labelTitikF}
            </text>
            <line x1={l0.x} y1={l0.y - 2.2} x2={fP.x} y2={fP.y - 2.2} stroke="#f8fafc" strokeWidth={0.1} />
            <text x={(l0.x + fP.x) / 2} y={l0.y - 2.6} fontSize={1.4} fill="#f8fafc" textAnchor="middle" fontStyle="italic">
              {teks.labelF}
            </text>
          </g>
        )}
        {mengukur && !dekat && (
          <g>
            <ellipse cx={ke(titik(layarX, 0)).x} cy={sumbu} rx={0.35} ry={Math.max(lebar / 2, 0.08)} fill="#fde68a" style={{ filter: 'drop-shadow(0 0 0.4px #fbbf24)' }} />
            <text x={ke(titik(layarX, 0)).x} y={ke(titik(0, 6.9)).y + 1} fontSize={1.2} fill="#cbd5e1" textAnchor="middle">
              {teks.labelLayarSvg}
            </text>
          </g>
        )}
        {dekat && (
          <g>
            <circle cx={ke(titik(-JARAK_LAMPU_DEKAT, 0)).x} cy={sumbu} r={0.7} fill="#fde047" />
            <text x={ke(titik(-JARAK_LAMPU_DEKAT, 0)).x + 1} y={sumbu - 1.2} fontSize={1.4} fill="#fde68a">
              {teks.labelLampu}
            </text>
            <circle data-titik-tajam={xTajam.toFixed(1)} cx={ke(titik(xTajam, 0)).x} cy={sumbu} r={0.55} fill="#fde68a" style={{ filter: 'drop-shadow(0 0 0.6px #fbbf24)' }} />
          </g>
        )}
      </g>
    )
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !mengukur ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-full text-sm font-medium text-slate-700 dark:text-slate-300 sm:w-auto">{teks.labelKenop}:</span>
            <button type="button" aria-label={teks.lebihLandai} disabled={tebakan === null || k === 0} onClick={() => ubahK(k - 1)} className={kenop}>
              −
            </button>
            <span className="text-xs text-slate-500 dark:text-slate-400">{teks.landai}</span>
            <input
              type="range"
              data-kelengkungan
              aria-label={teks.labelKenop}
              min={0}
              max={F_KELENGKUNGAN.length - 1}
              step={1}
              value={k}
              disabled={tebakan === null}
              onChange={(e) => ubahK(Number(e.target.value))}
              className="h-11 min-w-24 flex-1 accent-indigo-600 disabled:opacity-40"
            />
            <span className="text-xs text-slate-500 dark:text-slate-400">{teks.melengkung}</span>
            <button type="button" aria-label={teks.lebihMelengkung} disabled={tebakan === null || k === F_KELENGKUNGAN.length - 1} onClick={() => ubahK(k + 1)} className={kenop}>
              +
            </button>
          </div>
        ) : !dekat ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-full text-sm font-medium text-slate-700 dark:text-slate-300 sm:w-auto">{teks.labelLayar}:</span>
            <button type="button" aria-label={teks.layarKiri} disabled={data.length >= 5} onClick={() => geserLayar(layarX - 0.1)} className={kenop}>
              ◀
            </button>
            <input
              type="range"
              data-layar
              aria-label={teks.labelLayar}
              min={4}
              max={35}
              step={0.1}
              value={layarX}
              disabled={data.length >= 5}
              onChange={(e) => geserLayar(Number(e.target.value))}
              className="h-11 min-w-24 flex-1 accent-indigo-600"
            />
            <button type="button" aria-label={teks.layarKanan} disabled={data.length >= 5} onClick={() => geserLayar(layarX + 0.1)} className={kenop}>
              ▶
            </button>
            <button type="button" data-catat disabled={data.length >= 5} onClick={catat} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
              {teks.catat}
            </button>
          </div>
        ) : undefined
      }
      hasil={
        tebakan !== null ? (
          <div className="space-y-2">
            {!digeser && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.ajakanGeser}</p>}
            {digeser && (
              <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
              </HasilTebakan>
            )}
            {digeser && !mengukur && k !== F_KELENGKUNGAN.length - 1 && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.ajakanMaks}</p>}
            {digeser && k === F_KELENGKUNGAN.length - 1 && (
              <div className="space-y-2">
                <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
                {!mengukur && (
                  <button type="button" data-mulai-ukur onClick={() => setMengukur(true)} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-slate-900">
                    {teks.tombolMulai}
                  </button>
                )}
              </div>
            )}
            {mengukur && (
              <>
                <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
                <TabelUkur data={data} teks={teks} lang={lang} />
                {st && data.length >= 2 && (
                  <p data-statistik className="text-sm text-slate-800 dark:text-slate-200">
                    {teks.rata}: <strong>{fmt(st.rata, lang, 2)} cm</strong> · {teks.rentang}: <strong>{fmt(st.rentang, lang, 1)} cm</strong>
                  </p>
                )}
              </>
            )}
            {data.length >= 5 && (
              <div className="space-y-2">
                <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tahapKedua}</p>
                {!dekat ? (
                  <button type="button" data-lampu-dekat onClick={bawaDekat} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-slate-900">
                    {teks.tombolDekat}
                  </button>
                ) : (
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.sesudahDekat}</p>
                )}
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-bangku data-lebar-bercak={mengukur && !dekat ? lebar.toFixed(3) : ''} data-ulangan={data.length}>
        <MejaOptik elemen={elemen} sinar={sinar} jendela={jendela} berasap tampilkanSumbu judul={teks.judulGambar} lapisanBawah={lapisanBawah} lapisan={lapisan} />
        {mengukur && !dekat && (
          <div className="mt-2 flex items-center gap-3">
            <svg viewBox="0 0 40 40" className="h-16 w-16 shrink-0 rounded bg-slate-100 dark:bg-slate-800" aria-hidden="true">
              <circle cx={20} cy={20} r={Math.min(18, Math.max(lebar * 4, 1.5))} fill="#f59e0b" fillOpacity={Math.min(1, 0.25 + 1.5 / (lebar * 3.5 + 1))} />
            </svg>
            <span className="text-xs text-slate-600 dark:text-slate-400">
              {teks.judulBercak} · {teks.ulanganKe} {Math.min(data.length + 1, 5)}/5 · {fmt(layarX, lang)} cm
            </span>
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {dekat ? teks.ringkasan.dekat : mengukur ? `${teks.ringkasan.layar} ${fmt(lebar, lang, 2)} cm` : teks.ringkasan.kumpul}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function TabelUkur({ data, teks, lang }: { readonly data: readonly number[]; readonly teks: Teks; readonly lang: Lang }) {
  if (data.length === 0) return null
  return (
    <table className="w-full max-w-xs text-sm text-slate-800 dark:text-slate-200">
      <thead>
        <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
          <th className="py-0.5 font-medium">{teks.kolomUlangan}</th>
          <th className="py-0.5 font-medium">{teks.kolomJarak}</th>
        </tr>
      </thead>
      <tbody>
        {data.map((x, i) => (
          <tr key={i} data-baris-ukur={x}>
            <td className="py-0.5">{i + 1}</td>
            <td className="py-0.5 font-mono">{fmt(x, lang)} cm</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
