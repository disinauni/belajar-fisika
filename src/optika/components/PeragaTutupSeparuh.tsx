import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO35En } from '../content/en/o35-tutup-separuh.js'
import type { lessonO35 } from '../content/o35-tutup-separuh.js'
import { kipasSinar } from '../lib/kipas-sinar.js'
import { telusuri, titik, type Elemen, type Titik } from '../lib/sinar.js'
import { bayanganLensa } from '../lib/vergensi.js'
import { BendaLilin } from './BendaLilin.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #25 (O35) "Karton di Depan Lensa": lilin s = 30 cm, lensa cembung
 * f = 10 cm, layar di bayangan tajam (15 cm). Mula-mula hanya tiga sinar
 * istimewa (gaya buku). Karton turun dari atas lensa (F8a) dan memotong
 * sinar SECARA FISIS di mesin; inset "di layar" tetap menampilkan lilin
 * utuh dengan kecerahan = bagian kipas yang lolos. Sakelar "semua sinar"
 * menampilkan kipas (F6). Tahap kedua: cabut layar (F7), titik temu tetap
 * menyala di udara dan mata di belakangnya melihat lilin terbalik.
 * Selesai: karton ≥ 50 % DAN layar pernah dicabut.
 */
type Teks = (typeof lessonO35)['peraga'] | (typeof lessonO35En)['peraga']

const F = 10
const S = 30
const HB = 3
const H_LENSA = 5
const X_MATA = 21
const JENDELA = [-33, -6.5, 24, 6.5] as const
const SUSUNAN = { ujung: titik(-S, HB), h: H_LENSA, f: F, lebih: 0.98 }
const BAY = bayanganLensa(-S / 100, F / 100)
const XB = BAY.sAksen * 100
const MB = BAY.m

export interface PeragaTutupSeparuhProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

export function PeragaTutupSeparuh({ teks, onDicoba, lang = 'id' }: PeragaTutupSeparuhProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [tutup, setTutup] = useState(0)
  const [terungkap, setTerungkap] = useState(false)
  const [semua, setSemua] = useState(false)
  const [dicabut, setDicabut] = useState(false)
  const [pernahCabut, setPernahCabut] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const batasKarton = H_LENSA - (2 * H_LENSA * tutup) / 100
  const elemen = useMemo<Elemen[]>(() => {
    const e: Elemen[] = [{ jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: H_LENSA, f: F }]
    if (tutup > 0) e.push({ jenis: 'penghalang', id: 'karton', a: titik(-0.35, H_LENSA + 0.6), b: titik(-0.35, batasKarton) })
    if (!dicabut) e.push({ jenis: 'layar', id: 'layar', a: titik(XB, -4.5), b: titik(XB, 4.5) })
    return e
  }, [tutup, dicabut, batasKarton])

  const kipas = useMemo(() => kipasSinar(SUSUNAN, 41), [])
  const istimewa = kipas.filter((s) => s.istimewa)
  const lolos = kipas.filter((s) => s.tinggi <= batasKarton + 1e-9).length / kipas.length
  const tampilSinar = semua ? kipas : istimewa

  const cek = (capai50: boolean, cabut: boolean) => {
    if (!selesai && capai50 && cabut) {
      setSelesai(true)
      onDicoba()
    }
  }
  const ubahTutup = (t: number) => {
    setTutup(t)
    const capai = terungkap || t >= 50
    setTerungkap(capai)
    cek(capai, pernahCabut)
  }
  const cabut = () => {
    setDicabut((d) => !d)
    setPernahCabut(true)
    cek(terungkap, true)
  }

  const tepat = tebakan === 'utuh-redup'
  const persen = Math.round(lolos * 100)
  const kenop = 'h-11 min-w-11 rounded-full border-2 border-indigo-300 bg-white px-3 text-lg font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'

  const lapisan = (ke: (p: Titik) => Titik) => {
    const sumbu = ke(titik(0, 0)).y
    const k0 = ke(titik(-0.35, H_LENSA + 0.6))
    const k1 = ke(titik(-0.35, batasKarton))
    return (
      <g>
        {[
          [-F, 'F'],
          [F, 'F′'],
        ].map(([x, l]) => (
          <g key={l as string}>
            <circle cx={ke(titik(x as number, 0)).x} cy={sumbu} r={0.22} fill="#cbd5e1" />
            <text x={ke(titik(x as number, 0)).x} y={sumbu + 1.3} fontSize={1} fill="#cbd5e1" textAnchor="middle">
              {l}
            </text>
          </g>
        ))}
        <BendaLilin ke={ke} x={-S} tinggi={HB} label={teks.labelLilin} ukuranHuruf={1} />
        {semua &&
          istimewa
            .filter((s) => s.tinggi > batasKarton + 1e-9)
            .map((s, i) => {
              const r = telusuri(s, elemen.filter((e) => e.id !== 'karton'), { jangkauan: 80 }).ruas
              const pts = r.flatMap((q) => [q.a, q.b]).map(ke)
              return (
                <g key={i} data-sinar-tertutup>
                  <polyline points={pts.map((q) => `${q.x},${q.y}`).join(' ')} fill="none" stroke="#fde68a" strokeOpacity={0.3} strokeWidth={0.12} strokeDasharray="0.5 0.35" />
                </g>
              )
            })}
        {semua && istimewa.some((s) => s.tinggi > batasKarton + 1e-9) && (
          <text x={ke(titik(-15, 0)).x} y={ke(titik(0, 5.7)).y} fontSize={1.05} fill="#fde68a" textAnchor="middle" data-label-tertutup>
            {teks.tertutup}
          </text>
        )}
        {tutup > 0 && <rect data-karton={tutup} x={k0.x - 0.45} y={k0.y} width={0.9} height={k1.y - k0.y} fill="#a16207" stroke="#fbbf24" strokeWidth={0.08} rx={0.1} />}
        {!dicabut && (
          <text x={ke(titik(XB, 0)).x} y={ke(titik(0, -4.5)).y + 1.2} fontSize={1} fill="#cbd5e1" textAnchor="middle">
            {teks.labelLayar}
          </text>
        )}
        {dicabut && (
          <g>
            <circle data-titik-udara cx={ke(titik(XB, MB * HB)).x} cy={ke(titik(XB, MB * HB)).y} r={0.5} fill="#fef9c3" opacity={0.3 + 0.7 * lolos} style={{ filter: 'drop-shadow(0 0 0.6px #fde047)' }} />
            <g data-mata>
              <ellipse cx={ke(titik(X_MATA, -1)).x} cy={ke(titik(X_MATA, -1)).y} rx={0.6} ry={1} fill="#f8fafc" stroke="#334155" strokeWidth={0.1} />
              <circle cx={ke(titik(X_MATA, -1)).x - 0.25} cy={ke(titik(X_MATA, -1)).y} r={0.32} fill="#0f172a" />
              <text x={ke(titik(X_MATA, -1)).x} y={ke(titik(X_MATA, -1)).y + 2} fontSize={1} fill="#cbd5e1" textAnchor="middle">
                {teks.labelMata}
              </text>
            </g>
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
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="karton-o35" className="w-full text-sm font-medium text-slate-700 dark:text-slate-300 sm:w-auto">
              {teks.labelKarton}:
            </label>
            <button type="button" aria-label="−" disabled={tebakan === null || tutup === 0} onClick={() => ubahTutup(Math.max(0, tutup - 10))} className={kenop}>
              −
            </button>
            <input
              id="karton-o35"
              type="range"
              data-karton-kenop
              min={0}
              max={90}
              step={5}
              value={tutup}
              disabled={tebakan === null}
              onChange={(e) => ubahTutup(Number(e.target.value))}
              className="h-11 min-w-24 flex-1 accent-indigo-600 disabled:opacity-40"
            />
            <button type="button" aria-label="+" disabled={tebakan === null || tutup === 90} onClick={() => ubahTutup(Math.min(90, tutup + 10))} className={kenop}>
              +
            </button>
            <span className="w-12 text-right font-mono text-sm text-slate-800 dark:text-slate-200">{tutup}%</span>
          </div>
          {terungkap && (
            <div className="flex flex-wrap items-center gap-3">
              <span data-saklar-semua>
                <Saklar nyala={semua} onUbah={setSemua} label={teks.saklarSemua} />
              </span>
              <button type="button" data-cabut-layar onClick={cabut} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-slate-900">
                {dicabut ? `↺ ${teks.labelLayar}` : teks.tombolCabut}
              </button>
            </div>
          )}
        </div>
      }
      hasil={
        tebakan !== null ? (
          <div className="space-y-2">
            {!terungkap && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.ajakanKarton}</p>}
            {terungkap && (
              <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
              </HasilTebakan>
            )}
            {terungkap && !pernahCabut && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tahapKedua}</p>}
            {pernahCabut && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.sesudahCabut}</p>}
            {terungkap && (
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {teks.sudahDicoba}{' '}
                <span data-syarat="karton" className="mr-2 inline-block font-semibold text-emerald-700 dark:text-emerald-300">
                  ✓ {teks.syaratKarton}
                </span>
                <span data-syarat="layar" data-tercapai={pernahCabut} className={`inline-block ${pernahCabut ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {pernahCabut ? '✓' : '○'} {teks.syaratLayar}
                </span>
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <MejaOptik elemen={elemen} sinar={tampilSinar} jendela={JENDELA} berasap={!semua || dicabut} gayaSinar={semua ? { tebal: 0.55, opacity: 0.8 } : {}} tampilkanSumbu judul={teks.judulGambar} lapisan={lapisan} />
      <div className="mt-2 flex items-center gap-3" data-inset data-kecerahan={persen} data-utuh="true">
        <svg viewBox="-6 -6 12 12" className="h-20 w-20 shrink-0 rounded bg-slate-950" aria-hidden="true">
          <BendaLilin ke={(p) => ({ x: p.x, y: -p.y - 2.4 })} x={0} tinggi={HB * 1.6} skala={-1} opacity={0.12 + 0.88 * lolos} />
        </svg>
        <div className="text-xs text-slate-600 dark:text-slate-400">
          <div className="font-medium text-slate-800 dark:text-slate-200">{dicabut ? teks.judulInsetMata : teks.judulInsetLayar}</div>
          <div>
            {teks.kecerahan}: {persen}%
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {dicabut ? teks.ringkasan.dicabut : `${teks.ringkasan.karton} ${tutup} ${teks.ringkasan.persen} ${persen}%.`}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
