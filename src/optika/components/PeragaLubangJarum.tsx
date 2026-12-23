import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO07 } from '../content/o07-lubang-jarum.js'
import type { lessonO07En } from '../content/en/o07-lubang-jarum.js'
import {
  AMBANG_BESAR,
  AMBANG_KECIL,
  BENTUK,
  JARAK_BENDA,
  kabur,
  LAYAR_AWAL,
  LAYAR_MAKS,
  LAYAR_MIN,
  LUBANG_AWAL,
  PANAH_TINGGI,
  perbesaran,
  poligonLubang,
  tahap3Tercapai,
  UKURAN_LUBANG,
  type BentukLubang,
} from '../lib/lubang-jarum.js'
import { fmt, kelasAksi, kelasKenop } from './KenopUnit1.js'

/**
 * Peraga #7 (O07): kamera lubang jarum. Tiga tahap kontrol (≤2 aktif):
 *   1. tebak -> pasang lubang bintang (kotak dibuka, layar terlihat);
 *   2. bentuk + ukuran lubang (0,2–10 mm, langkah log): bercak berbentuk
 *      lubang per titik panah, kabur difraksi sebagai suku model;
 *   3. jarak layar + sinar dari ujung panah (segitiga kembar, pengukur
 *      "berapa kali").
 * Selesai: lubang pernah ≥ 5 mm dan ≤ 0,3 mm, lalu layar 30 ± 0,5 cm.
 * Layar digambar sebagai kumpulan bercak berbentuk lubang (bukan foto):
 * gambar = penjumlahan bercak, sehingga "bentuk lubang kalah oleh bentuk
 * benda" terlihat langsung, dan perbesaran memperlihatkan bintang mungil.
 */
type Teks = (typeof lessonO07)['peraga'] | (typeof lessonO07En)['peraga']

const H = PANAH_TINGGI / 2
const OREN = [249, 115, 22] as const
const BIRU = [59, 130, 246] as const
const warnaTitik = (y: number) => {
  const t = (y + H) / (2 * H) // 1 = ujung A (atas), 0 = ujung B
  const c = OREN.map((o, i) => Math.round(o * t + (BIRU[i] ?? 0) * (1 - t)))
  return `rgb(${c[0]},${c[1]},${c[2]})`
}

/** Titik-titik panah (cm): batang + dua sisi kepala di ujung A. */
function titikPanah(langkah: number): { x: number; y: number }[] {
  const t: { x: number; y: number }[] = []
  const n = Math.round((2 * H) / langkah)
  for (let i = 0; i <= n; i++) t.push({ x: 0, y: -H + (i * 2 * H) / n })
  const nk = Math.max(2, Math.round(1.6 / langkah))
  for (let i = 1; i <= nk; i++) {
    const f = i / nk
    t.push({ x: -1.1 * f, y: H - 1.1 * f }, { x: 1.1 * f, y: H - 1.1 * f })
  }
  return t
}

export function PeragaLubangJarum({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [dibuka, setDibuka] = useState(false)
  const [bentuk, setBentuk] = useState<BentukLubang>('bulat')
  const [iUkuran, setIUkuran] = useState<number>(UKURAN_LUBANG.indexOf(LUBANG_AWAL))
  const [layar, setLayar] = useState(LAYAR_AWAL)
  const [sinar, setSinar] = useState(false)
  const [perbesar, setPerbesar] = useState(false)
  const [pernahBesar, setPernahBesar] = useState(false)
  const [pernahKecil, setPernahKecil] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const d = UKURAN_LUBANG[iUkuran] ?? LUBANG_AWAL
  const tahap3 = pernahBesar && pernahKecil
  const k = kabur(d, layar)
  const m = perbesaran(layar)

  const ubahUkuran = (i: number) => {
    setIUkuran(i)
    const v = UKURAN_LUBANG[i] ?? LUBANG_AWAL
    if (v >= AMBANG_BESAR) setPernahBesar(true)
    if (v <= AMBANG_KECIL) setPernahKecil(true)
  }
  const ubahLayar = (s: number) => {
    setLayar(s)
    if (tahap3 && !selesai && tahap3Tercapai(s)) {
      setSelesai(true)
      onDicoba()
    }
  }

  const tepat = tebakan === 'panah-terbalik'
  const nf = (n: number, dg = 1) => fmt(n, lang, dg)
  const kali = (n: number) => `×${n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 })}`
  const bentukTeks = teks.bentuk as Readonly<Record<BentukLubang, string>>

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !dibuka ? (
          <button
            type="button"
            data-buka-kotak
            disabled={tebakan === null}
            onClick={() => {
              setBentuk('bintang')
              setDibuka(true)
            }}
            className={kelasAksi}
          >
            {teks.tombolBuka}
          </button>
        ) : !tahap3 ? (
          <div className="space-y-2" data-tahap-peraga="2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelBentuk}:</span>
              {BENTUK.map((b) => (
                <button key={b} type="button" data-bentuk={b} aria-pressed={bentuk === b} onClick={() => setBentuk(b)} className={bentuk === b ? 'inline-flex h-11 min-w-11 items-center justify-center rounded-full border-2 border-indigo-600 bg-indigo-600 px-3 text-sm font-semibold text-white' : kelasKenop}>
                  {bentukTeks[b]}
                </button>
              ))}
            </div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              {teks.labelUkuran}: <span className="font-semibold tabular-nums" data-ukuran-lubang={d}>{d.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} mm</span>
              <input
                type="range"
                min={0}
                max={UKURAN_LUBANG.length - 1}
                step={1}
                value={iUkuran}
                aria-valuetext={`${d} mm`}
                data-m11-kontrol="ukuran-lubang"
                onChange={(e) => ubahUkuran(Number(e.target.value))}
                className="mt-1 block h-11 w-full accent-indigo-600"
              />
            </label>
          </div>
        ) : (
          <div className="space-y-2" data-tahap-peraga="3">
            <p className="text-xs text-slate-500 dark:text-slate-400" data-ukuran-lubang={d}>
              {teks.labelBentuk}: {bentukTeks[bentuk]} · {teks.labelUkuran}: {d.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} mm
            </p>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              {teks.labelLayar}: <span className="font-semibold tabular-nums" data-jarak-layar={layar}>{nf(layar)} cm</span>
              <input
                type="range"
                min={LAYAR_MIN}
                max={LAYAR_MAKS}
                step={0.5}
                value={layar}
                aria-valuetext={`${nf(layar)} cm`}
                data-m11-kontrol="jarak-layar"
                onChange={(e) => ubahLayar(Number(e.target.value))}
                className="mt-1 block h-11 w-full accent-indigo-600"
              />
            </label>
            <Saklar nyala={sinar} onUbah={setSinar} label={teks.labelSinar} />
          </div>
        )
      }
      hasil={
        dibuka && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
            {!tahap3 ? (
              <>
                <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan2}</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {teks.sudahDicoba}{' '}
                  {(
                    [
                      ['besar', pernahBesar, teks.syarat2.besar],
                      ['kecil', pernahKecil, teks.syarat2.kecil],
                    ] as const
                  ).map(([id, ok, t]) => (
                    <span key={id} data-syarat-lubang={id} data-tercapai={ok} className={`mr-2 inline-block ${ok ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                      {ok ? '✓' : '○'} {t}
                    </span>
                  ))}
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan3}</p>
            )}
            {tahap3 && tahap3Tercapai(layar) && (
              <p data-tahap3-tercapai className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                ✓ {teks.tercapai3}
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <TampakSamping teks={teks} dibuka={dibuka} d={d} layar={layar} sinar={tahap3 && sinar} />
      {tahap3 && (
        <p className="mt-1 text-center text-sm font-medium text-slate-800 dark:text-slate-200" data-pengukur={m.toFixed(3)}>
          {teks.pengukurLayar} {kali(m)} {teks.pengukurJarakPanah} · {teks.pengukurGambar} {kali(m)} {teks.pengukurPanah}
          {sinar && <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">{teks.bentukSama}</span>}
        </p>
      )}
      <div className="mt-2 flex flex-wrap items-start gap-3">
        <figure className="min-w-0 flex-[1_1_10rem]">
          <figcaption className="text-xs font-medium text-slate-500 dark:text-slate-400">{teks.judulLayar}</figcaption>
          {dibuka ? (
            <GambarLayar bentuk={bentuk} d={d} layar={layar} jendela={[-9, -9, 18, 18]} />
          ) : (
            <div className="mt-1 flex aspect-square max-w-56 items-center justify-center rounded bg-slate-900 text-xs text-slate-500">{teks.layarTertutup}</div>
          )}
        </figure>
        {dibuka && perbesar && (
          <figure className="min-w-0 flex-[1_1_10rem]" data-layar-diperbesar>
            <figcaption className="text-xs font-medium text-slate-500 dark:text-slate-400">{teks.judulPerbesar}</figcaption>
            <GambarLayar bentuk={bentuk} d={d} layar={layar} jendela={[-0.9, -H * m - 0.6, 1.8, 1.8]} />
          </figure>
        )}
      </div>
      {dibuka && (
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button type="button" data-perbesar-layar aria-pressed={perbesar} onClick={() => setPerbesar((p) => !p)} className={kelasKenop}>
            🔍 {perbesar ? teks.tombolTutupPerbesar : teks.tombolPerbesar}
          </button>
          <p className="text-xs text-slate-600 dark:text-slate-400" data-kabur={k.dominan}>
            {teks.labelKabur}: <span className="font-semibold tabular-nums">{nf(k.lebarMm, 2)} mm</span> ({k.dominan === 'difraksi' ? teks.kaburDifraksi : teks.kaburGeometri})
            {k.geometriMm >= 7 && <span className="block">{teks.bentukMenang}</span>}
          </p>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {dibuka
          ? `${teks.ringkasan.bentuk} ${bentukTeks[bentuk]}, ${teks.ringkasan.ukuran} ${d} mm. ${teks.ringkasan.layar} ${nf(layar)} cm. ${teks.ringkasan.gambar} ${nf(PANAH_TINGGI * m)} cm. ${teks.labelKabur} ${nf(k.lebarMm, 2)} mm.`
          : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function TampakSamping({ teks, dibuka, d, layar, sinar }: { teks: Teks; dibuka: boolean; d: number; layar: number; sinar: boolean }) {
  const Y = (y: number) => -y
  const s = JARAK_BENDA
  const m = perbesaran(layar)
  const k = kabur(d, layar)
  const celah = Math.max(0.5, d / 10)
  const tebalGambar = Math.max(0.35, k.lebarMm / 10)
  return (
    <svg role="img" aria-label={teks.label} viewBox="-36 -15 86 30" className="h-auto w-full rounded-md bg-slate-950" data-lubang-jarum data-dibuka={dibuka}>
      <defs>
        <linearGradient id="o07-panah" gradientUnits="userSpaceOnUse" x1={0} y1={-H} x2={0} y2={H}>
          <stop offset="0" stopColor="rgb(249,115,22)" />
          <stop offset="1" stopColor="rgb(59,130,246)" />
        </linearGradient>
        <linearGradient id="o07-gambar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(59,130,246)" />
          <stop offset="1" stopColor="rgb(249,115,22)" />
        </linearGradient>
      </defs>
      {/* segitiga kembar */}
      {sinar && (
        <g data-segitiga-kembar>
          <polygon points={`${-s},${Y(H)} ${-s},${Y(-H)} 0,0`} fill="#818cf8" opacity={0.2} />
          <polygon points={`0,0 ${layar},${Y(-H * m)} ${layar},${Y(H * m)}`} fill="#818cf8" opacity={0.2} />
          <line x1={-s} y1={Y(H)} x2={layar} y2={Y(-H * m)} stroke="rgb(249,115,22)" strokeWidth={0.3} />
          <line x1={-s} y1={Y(-H)} x2={layar} y2={Y(H * m)} stroke="rgb(59,130,246)" strokeWidth={0.3} />
        </g>
      )}
      {/* kotak gelap: pelat berlubang di x = 0, layar di x = s′ */}
      <rect x={0} y={-12} width={layar} height={24} fill={dibuka ? 'none' : '#1e293b'} stroke="#475569" strokeWidth={0.4} />
      <line x1={0} y1={-12} x2={0} y2={-celah / 2} stroke="#cbd5e1" strokeWidth={0.8} />
      <line x1={0} y1={celah / 2} x2={0} y2={12} stroke="#cbd5e1" strokeWidth={0.8} />
      <line x1={layar} y1={-12} x2={layar} y2={12} stroke="#f1f5f9" strokeWidth={0.6} opacity={0.7} data-layar-x={layar} />
      {/* gambar di layar (tampak samping): terbalik */}
      {dibuka && <rect x={layar - 0.9} y={Y(H * m) - tebalGambar / 2} width={0.8} height={2 * H * m + tebalGambar} fill="url(#o07-gambar)" opacity={0.95} data-gambar-samping />}
      {/* panah bercahaya */}
      <line x1={-s} y1={Y(-H)} x2={-s} y2={Y(H)} stroke="url(#o07-panah)" strokeWidth={0.8} />
      <path d={`M ${-s - 1.1} ${Y(H - 1.1)} L ${-s} ${Y(H)} L ${-s + 1.1} ${Y(H - 1.1)}`} fill="none" stroke="rgb(249,115,22)" strokeWidth={0.7} />
      <text x={-s - 2.4} y={Y(H) + 1} fontSize={2.6} fontWeight={700} fill="rgb(249,115,22)">
        A
      </text>
      <text x={-s - 2.4} y={Y(-H) + 1} fontSize={2.6} fontWeight={700} fill="rgb(96,165,250)">
        B
      </text>
      <text x={-s} y={Y(-H) + 4.5} textAnchor="middle" fontSize={2.2} fill="#94a3b8">
        {teks.labelPanah}
      </text>
      <text x={0} y={14} textAnchor="middle" fontSize={2.2} fill="#94a3b8">
        {teks.labelPelat}
      </text>
      <text x={layar} y={14} textAnchor="middle" fontSize={2.2} fill="#94a3b8">
        {teks.labelLayarPendek}
      </text>
    </svg>
  )
}

/**
 * Layar dilihat dari belakang kotak: setiap titik panah menjadi satu bercak
 * berbentuk lubang (lebar = kabur geometris), terbalik kiri-kanan dan
 * atas-bawah; kabur difraksi ditambahkan sebagai Gauss. `jendela` =
 * [x, y, lebar, tinggi] dalam cm layar (y ke atas).
 */
function GambarLayar({ bentuk, d, layar, jendela }: { bentuk: BentukLubang; d: number; layar: number; jendela: readonly [number, number, number, number] }) {
  const m = perbesaran(layar)
  const k = kabur(d, layar)
  const D = k.geometriMm / 10 // cm
  const sigma = k.difraksiMm / 10 / 2.5
  const langkah = Math.min(0.25, Math.max(0.02, D / (2 * m)))
  const titik = useMemo(() => titikPanah(langkah), [langkah])
  const poli = poligonLubang(bentuk)
  const kecerahan = Math.min(1, 0.35 + (0.65 * Math.log10(d / 0.2)) / Math.log10(50))
  const [x0, y0, w, h] = jendela
  const id = `o07-kabur-${w > 5 ? 'L' : 'S'}`
  return (
    <svg viewBox={`${x0} ${-(y0 + h)} ${w} ${h}`} className="mt-1 aspect-square h-auto w-full max-w-56 rounded bg-black" data-gambar-layar={bentuk} aria-hidden="true">
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={sigma} />
        </filter>
      </defs>
      <g opacity={kecerahan} filter={`url(#${id})`}>
        {titik.map((p, i) => {
          const cx = -p.x * m
          const cy = -p.y * m
          const pts = poli.map(([u, v]) => `${(cx + u * D).toFixed(4)},${(-(cy + v * D)).toFixed(4)}`).join(' ')
          return <polygon key={i} points={pts} fill={warnaTitik(p.y)} />
        })}
      </g>
    </svg>
  )
}
