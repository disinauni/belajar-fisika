import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO37En } from '../content/en/o37-lensa-cekung.js'
import type { lessonO37 } from '../content/o37-lensa-cekung.js'
import { kipasSinar, majukanKeJendela } from '../lib/kipas-sinar.js'
import { titik, type Elemen, type Titik } from '../lib/sinar.js'
import { bayanganLensa } from '../lib/vergensi.js'
import { BendaLilin } from './BendaLilin.js'
import { MejaOptik } from './MejaOptik.js'
import { PengukurVergensi } from './PengukurVergensi.js'

/**
 * Peraga #28 (O37) "Cari Bayangannya": lensa cekung −4 D (f = −25 cm) di
 * nol sumbu; lilin pada skala log 2…300 cm di kiri; layar di kanan dengan
 * tombol "cari otomatis" (F7) yang menyapu 0–300 cm dan, untuk lensa
 * cekung, selalu melapor "tidak ada titik tajam". Perpanjangan putus-putus
 * selalu bertemu di kiri antara F dan lensa (bayangan maya digambar
 * putus-putus). Pengungkapan: pencarian pertama. Selesai: pencarian sudah
 * dicoba dengan lilin di tiga daerah (< |f|, |f|…2|f|, > 2|f|).
 */
type Teks = (typeof lessonO37)['peraga'] | (typeof lessonO37En)['peraga']
type Daerah = 'dalam-F' | 'F-2F' | 'luar-2F'

const P = -4
const F_CM = -25
const HB = 3
const H_LENSA = 5.5
const JENDELA = [-56, -11, 40, 11] as const
const LENSA: Elemen[] = [{ jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: H_LENSA, f: F_CM }]
const LANGKAH = 1000
const S_MIN = 2
const S_MAKS = 300
const LAMA_SAPU = 900

/** Kenop log: 0…1000 ↦ 2…300 cm. */
export const jarakDariKenop = (k: number): number => S_MIN * Math.pow(S_MAKS / S_MIN, k / LANGKAH)
export const kenopDariJarak = (s: number): number => Math.round((LANGKAH * Math.log(s / S_MIN)) / Math.log(S_MAKS / S_MIN))
export const daerahLilin = (s: number): Daerah => (s < -F_CM ? 'dalam-F' : s < -2 * F_CM ? 'F-2F' : 'luar-2F')

export interface PeragaCariBayanganProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

export function PeragaCariBayangan({ teks, onDicoba, lang = 'id' }: PeragaCariBayanganProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [kenop, setKenop] = useState(() => kenopDariJarak(40))
  const [sapu, setSapu] = useState<number | null>(null)
  const [dicari, setDicari] = useState<readonly Daerah[]>([])
  const [hasilCari, setHasilCari] = useState(false)
  const [selesai, setSelesai] = useState(false)
  const raf = useRef<number | null>(null)

  const s = jarakDariKenop(kenop)
  const x = -s
  const h = bayanganLensa(x / 100, F_CM / 100)
  const xA = h.sAksen * 100
  const loc = lang === 'id' ? 'id-ID' : 'en-US'
  const fmt = (n: number, d = 1) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })

  useEffect(() => () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current)
  }, [])

  const geser = (k: number) => {
    setKenop(Math.max(0, Math.min(LANGKAH, k)))
    setHasilCari(false)
  }

  const cari = () => {
    if (sapu !== null) return
    const mulai = performance.now()
    const daerah = daerahLilin(s)
    const langkah = (t: number) => {
      const u = Math.min(1, (t - mulai) / LAMA_SAPU)
      setSapu(u)
      if (u < 1) {
        raf.current = requestAnimationFrame(langkah)
        return
      }
      raf.current = null
      setSapu(null)
      setHasilCari(true)
      const baru = dicari.includes(daerah) ? dicari : [...dicari, daerah]
      setDicari(baru)
      if (!selesai && baru.length >= 3) {
        setSelesai(true)
        onDicoba()
      }
    }
    raf.current = requestAnimationFrame(langkah)
  }

  const kipas = useMemo(() => kipasSinar({ ujung: titik(x, HB), h: H_LENSA, f: F_CM, lebih: 0.95 }, 13), [x])
  const sinar = useMemo(() => majukanKeJendela(kipas, JENDELA[0] + 0.5), [kipas])
  const yA = h.m * HB
  const perpanjangan = useMemo(() => kipas.filter((_, i) => i % 2 === 0).map((k) => ({ a: titik(0, k.tinggi), b: titik(xA, yA) })), [kipas, xA, yA])

  const xLayar = sapu === null ? 30 : 1 + sapu * (JENDELA[2] - 2)

  const lapisanBawah = (ke: (p: Titik) => Titik) => {
    const a = ke(titik(xLayar, 7))
    const b = ke(titik(xLayar, -7))
    return <line data-layar-sapu x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#e2e8f0" strokeOpacity={0.85} strokeWidth={0.5} />
  }

  const lapisan = (ke: (p: Titik) => Titik) => {
    const sumbu = ke(titik(0, 0)).y
    return (
      <g>
        {[
          [F_CM, 'F'],
          [2 * F_CM, '2F'],
          [-F_CM, 'F′'],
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
            ← {teks.keJauh} ({fmt(x, 0)} cm)
          </text>
        )}
        {tebakan !== null && (
          <g data-bayangan-maya={xA.toFixed(2)}>
            <BendaLilin ke={ke} x={xA} tinggi={HB} skala={h.m} putus />
            <circle cx={ke(titik(xA, yA)).x} cy={ke(titik(xA, yA)).y} r={0.55} fill="none" stroke="#fef08a" strokeWidth={0.18} />
            <text x={ke(titik(xA, 0)).x} y={ke(titik(0, -2.4)).y} fontSize={1.2} fill="#fde68a" textAnchor="middle">
              {teks.labelSemu}
            </text>
          </g>
        )}
        <text x={ke(titik(xLayar, 0)).x} y={ke(titik(0, -7)).y + 1.6} fontSize={1.4} fill="#cbd5e1" textAnchor="middle">
          {teks.labelLayar}
        </text>
      </g>
    )
  }

  const tepat = tebakan === 'tidak-ada'
  const tombol = 'h-11 min-w-11 rounded-full border-2 border-indigo-300 bg-white px-3 text-lg font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
  const terkunci = tebakan === null || sapu !== null

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="lilin-o37" className="w-full text-sm font-medium text-slate-700 dark:text-slate-300 sm:w-auto">
              {teks.labelLilin}: <span className="font-mono">{fmt(s, s < 10 ? 1 : 0)} cm</span>
            </label>
            <button type="button" aria-label={teks.geserKiri} disabled={terkunci || kenop >= LANGKAH} onClick={() => geser(kenop + 10)} className={tombol}>
              {'◀\uFE0E'}
            </button>
            <input
              id="lilin-o37"
              type="range"
              data-kenop-lilin
              min={0}
              max={LANGKAH}
              step={1}
              value={LANGKAH - kenop}
              aria-valuetext={`${fmt(s, 0)} cm`}
              disabled={terkunci}
              onChange={(e) => geser(LANGKAH - Number(e.target.value))}
              className="h-11 min-w-24 flex-1 accent-indigo-600 disabled:opacity-40"
            />
            <button type="button" aria-label={teks.geserKanan} disabled={terkunci || kenop <= 0} onClick={() => geser(kenop - 10)} className={tombol}>
              {'▶\uFE0E'}
            </button>
          </div>
          <button
            type="button"
            data-cari-otomatis
            disabled={terkunci}
            onClick={cari}
            className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900"
          >
            {teks.cari}
          </button>
        </div>
      }
      hasil={
        tebakan !== null ? (
          <div className="space-y-2">
            <p aria-live="polite" data-status-cari={sapu !== null ? 'menyapu' : hasilCari ? 'tidak-ada' : 'diam'} className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {sapu !== null ? teks.menyapu : hasilCari ? teks.tidakAda : dicari.length === 0 ? teks.ajakanCari : ''}
            </p>
            {dicari.length > 0 && (
              <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
              </HasilTebakan>
            )}
            {dicari.length > 0 && <PengukurVergensi V={h.V} P={P} teks={teks.meter} lang={lang} skala={60} />}
            {dicari.length > 0 && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.tantangan}</p>}
            {dicari.length > 0 && (
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {teks.sudahDicoba}{' '}
                {(['dalam-F', 'F-2F', 'luar-2F'] as const).map((d) => {
                  const ok = dicari.includes(d)
                  return (
                    <span key={d} data-daerah={d} data-tercapai={ok} className={`mr-2 inline-block ${ok ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                      {ok ? '✓' : '○'} {teks.daerah[d]}
                    </span>
                  )
                })}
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
        perpanjangan={tebakan !== null ? perpanjangan : []}
        lapisanBawah={lapisanBawah}
        lapisan={lapisan}
      />
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.lilin} {fmt(x, 0)} cm. {teks.ringkasan.maya} {fmt(xA)} cm.
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
