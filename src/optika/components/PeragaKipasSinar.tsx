import { useMemo, useRef, useState, type MouseEvent } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO34En } from '../content/en/o34-tiga-sinar.js'
import type { lessonO34 } from '../content/o34-tiga-sinar.js'
import { kipasSinar, pilihSinar, type Istimewa } from '../lib/kipas-sinar.js'
import { telusuri, titik, type Elemen, type Titik } from '../lib/sinar.js'
import { bayanganLensa } from '../lib/vergensi.js'
import { BendaLilin } from './BendaLilin.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #24 (O34) "Kipas Sinar": lilin, lensa cembung f = 8 cm, kipas
 * 1→200 sinar dari ujung nyala (F6). Sesudah 200 sinar tampil, pelajar
 * menyentuh sinar; sinar istimewa menyala dan diberi nama (mode palet di
 * atas kipas yang meredup). Kipas selalu tampil dulu, palet sesudahnya
 * (penawar palet F6). Selesai: ketiga sinar istimewa ditemukan.
 */
type Teks = (typeof lessonO34)['peraga'] | (typeof lessonO34En)['peraga']

const F = 8
const S = 20
const HB = 3
const H_LENSA = 5
const JENDELA = [-22.5, -6.5, 28, 6.5] as const
const SUSUNAN = { ujung: titik(-S, HB), h: H_LENSA, f: F }
const LENSA: Elemen[] = [{ jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: H_LENSA, f: F }]
const URUT: readonly Istimewa[] = ['sejajar', 'fokus', 'pusat']

export interface PeragaKipasSinarProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

export function PeragaKipasSinar({ teks, onDicoba, lang = 'id' }: PeragaKipasSinarProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [n, setN] = useState(1)
  const [terungkap, setTerungkap] = useState(false)
  const [dipilih, setDipilih] = useState<number | null>(null)
  const [ketemu, setKetemu] = useState<ReadonlySet<Istimewa>>(new Set())
  const [selesai, setSelesai] = useState(false)
  const bungkus = useRef<HTMLDivElement>(null)

  const kipas = useMemo(() => kipasSinar(SUSUNAN, n), [n])
  const jejak = useMemo(() => kipas.map((s) => telusuri(s, LENSA, { jangkauan: 80 }).ruas.flatMap((r) => [r.a, r.b])), [kipas])
  const bay = bayanganLensa(-S / 100, F / 100)
  const xB = bay.sAksen * 100
  const yB = bay.m * HB

  const ubahN = (v: number) => {
    setN(v)
    setDipilih(null)
    if (v === 200) setTerungkap(true)
  }

  const pilih = (i: number) => {
    setDipilih(i)
    const ist = kipas[i]?.istimewa
    if (!ist || ketemu.has(ist)) return
    const baru = new Set([...ketemu, ist])
    setKetemu(baru)
    if (!selesai && baru.size === 3) {
      setSelesai(true)
      onDicoba()
    }
  }

  const sentuh = (e: MouseEvent<HTMLDivElement>) => {
    if (!terungkap || n !== 200) return
    const svg = bungkus.current?.querySelector('svg')
    if (!svg) return
    const r = svg.getBoundingClientRect()
    const [x0, y0, x1, y1] = JENDELA
    const p = titik(x0 + ((e.clientX - r.left) / r.width) * (x1 - x0), y1 - ((e.clientY - r.top) / r.height) * (y1 - y0))
    const i = pilihSinar(p, kipas, jejak, 0.4)
    if (i >= 0) pilih(i)
  }

  const langkah = (d: number) => {
    const i = dipilih === null ? (d > 0 ? 0 : kipas.length - 1) : (dipilih + d + kipas.length) % kipas.length
    pilih(i)
  }

  const tepat = tebakan === 'tak-terhitung'
  const pal = ketemu.size > 0
  const istDipilih = dipilih !== null ? kipas[dipilih]?.istimewa : undefined
  const kenop = 'h-11 min-w-11 rounded-full border-2 border-indigo-300 bg-white px-3 text-base font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'

  const garis = (g: readonly Titik[], ke: (p: Titik) => Titik, warna: string, tebal: number, data: string) => (
    <polyline data-sorot={data} points={g.map((q) => `${ke(q).x},${ke(q).y}`).join(' ')} fill="none" stroke={warna} strokeWidth={tebal} strokeLinejoin="round" />
  )

  const lapisan = (ke: (p: Titik) => Titik) => {
    const sumbu = ke(titik(0, 0)).y
    return (
      <g>
        {pal && <rect x={0} y={0} width={JENDELA[2] - JENDELA[0]} height={JENDELA[3] - JENDELA[1]} fill="#0f172a" fillOpacity={0.55} />}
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
        {URUT.filter((u) => ketemu.has(u)).map((u) => {
          const i = kipas.findIndex((s) => s.istimewa === u)
          return i >= 0 ? <g key={u}>{garis(jejak[i]!, ke, '#fef3c7', 0.22, u)}</g> : null
        })}
        {dipilih !== null && !istDipilih && jejak[dipilih] && garis(jejak[dipilih]!, ke, '#f472b6', 0.16, 'biasa')}
        {terungkap && <circle data-titik-temu cx={ke(titik(xB, yB)).x} cy={ke(titik(xB, yB)).y} r={0.45} fill="#fef9c3" style={{ filter: 'drop-shadow(0 0 0.5px #fde047)' }} />}
      </g>
    )
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="jumlah-sinar-o34" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {teks.labelJumlah}:
            </label>
            <input
              id="jumlah-sinar-o34"
              type="range"
              data-jumlah-sinar
              min={1}
              max={200}
              value={n}
              disabled={tebakan === null}
              onChange={(e) => ubahN(Number(e.target.value))}
              className="h-11 min-w-32 flex-1 accent-indigo-600 disabled:opacity-40"
            />
            <span className="w-10 text-right font-mono text-sm text-slate-800 dark:text-slate-200" data-n={n}>
              {n}
            </span>
          </div>
          {terungkap && n === 200 && (
            <div className="flex items-center gap-2">
              <button type="button" aria-label={teks.sebelumnya} onClick={() => langkah(-1)} className={kenop}>
                ◀
              </button>
              <button type="button" aria-label={teks.berikutnya} onClick={() => langkah(1)} className={kenop}>
                ▶
              </button>
            </div>
          )}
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
            {terungkap && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.tantangan}</p>}
            {dipilih !== null && (
              <p data-pesan-sinar={istDipilih ?? 'biasa'} className={`rounded px-2 py-1 text-sm ${istDipilih ? 'bg-amber-100 font-semibold text-amber-900 dark:bg-amber-900/30 dark:text-amber-100' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                {istDipilih ? `★ ${teks.istimewa[istDipilih]}` : teks.bukanIstimewa}
              </p>
            )}
            {terungkap && (
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {teks.ditemukan}{' '}
                {URUT.map((u) => (
                  <span key={u} data-syarat={u} data-tercapai={ketemu.has(u)} className={`mr-2 inline-block ${ketemu.has(u) ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                    {ketemu.has(u) ? `✓ ${teks.istimewa[u]}` : '○ ?'}
                  </span>
                ))}
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <div ref={bungkus} onClick={sentuh} className={terungkap && n === 200 ? 'cursor-pointer' : ''} data-kipas={n} data-jendela={JENDELA.join(',')}>
        <MejaOptik elemen={LENSA} sinar={kipas} jendela={JENDELA} berasap={n <= 25} gayaSinar={{ tebal: n > 60 ? 0.3 : n > 25 ? 0.6 : 1, opacity: n > 60 ? 0.55 : 1 }} tampilkanSumbu judul={teks.judulGambar} lapisan={lapisan} />
      </div>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.jumlah} {n}. {terungkap ? teks.ringkasan.bertemu : ''} {dipilih !== null ? `${teks.ringkasan.dipilih} ${istDipilih ? teks.istimewa[istDipilih] : teks.bukanIstimewa}` : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
