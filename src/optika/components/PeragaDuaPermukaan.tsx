import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO32En } from '../content/en/o32-lensa-dua-belokan.js'
import type { lessonO32 } from '../content/o32-lensa-dua-belokan.js'
import { fPembuatLensa, poligonBikonveks } from '../lib/lensa-dua-permukaan.js'
import { berkasSejajar, titik, type Elemen } from '../lib/sinar.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #22 (O32) "Bentuk yang Sama, Isi yang Berbeda": akuarium berisi
 * air, bentuk bikonveks yang isinya bisa diganti (kaca/air/udara), berkas 7
 * sinar sejajar, Snell eksak di kedua permukaan (F5a). Tahap kedua:
 * akuarium dikuras, sakelar dua permukaan ↔ satu bidang tipis (F5).
 * Selesai: ketiga isi pernah tampil DAN sakelar model pernah dibalik.
 */
type Teks = (typeof lessonO32)['peraga'] | (typeof lessonO32En)['peraga']
type Isi = 'kaca' | 'air' | 'udara'

const N: Readonly<Record<Isi, number>> = { kaca: 1.5, air: 1.33, udara: 1.0 }
const BENTUK = { R: 8, h: 5 }
const JENDELA = [-30, -12, 40, 12] as const
const AKUARIUM = [titik(-60, 30), titik(60, 30), titik(60, -30), titik(-60, -30)]
const SINAR = berkasSejajar(titik(-29, 0), 0, 8.4, 7)
const GAYA_ISI: Readonly<Record<Isi, { fill: string; fillOpacity: number; stroke?: string }>> = {
  kaca: { fill: '#a5f3fc', fillOpacity: 0.45, stroke: '#e0f2fe' },
  air: { fill: '#38bdf8', fillOpacity: 0.18, stroke: '#7dd3fc' },
  udara: { fill: '#0f172a', fillOpacity: 0.9, stroke: '#e2e8f0' },
}

export interface PeragaDuaPermukaanProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

export function PeragaDuaPermukaan({ teks, onDicoba, lang = 'id' }: PeragaDuaPermukaanProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [isi, setIsi] = useState<Isi>('kaca')
  const [dicoba, setDicoba] = useState<ReadonlySet<Isi>>(new Set(['kaca']))
  const [kering, setKering] = useState(false)
  const [tipis, setTipis] = useState(false)
  const [modelDibalik, setModelDibalik] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const cekSelesai = (d: ReadonlySet<Isi>, m: boolean) => {
    if (!selesai && d.size === 3 && m) {
      setSelesai(true)
      onDicoba()
    }
  }

  const pilihIsi = (i: Isi) => {
    setIsi(i)
    const d = new Set([...dicoba, i])
    setDicoba(d)
    cekSelesai(d, modelDibalik)
  }

  const elemen = useMemo<Elemen[]>(() => {
    if (kering) {
      return tipis
        ? [{ jenis: 'lensa-tipis', id: 'lensa', pusat: titik(0, 0), setengahTinggi: BENTUK.h, f: fPembuatLensa(1.5, 1, BENTUK.R) }]
        : [{ jenis: 'medium', id: 'lensa', n: 1.5, titik: poligonBikonveks(BENTUK) }]
    }
    return [
      { jenis: 'medium', id: 'akuarium', n: 1.33, titik: AKUARIUM },
      { jenis: 'medium', id: 'lensa', n: N[isi], titik: poligonBikonveks(BENTUK) },
    ]
  }, [kering, tipis, isi])

  const tepat = tebakan === 'menyebar'
  const sudahUdara = dicoba.has('udara')
  const kenop = (aktif: boolean) =>
    `min-h-11 min-w-16 rounded-full border-2 px-4 text-sm font-semibold transition-colors disabled:opacity-40 ${
      aktif ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
    }`
  const ringkasan = kering ? teks.ringkasan.kering : isi === 'kaca' ? teks.ringkasan.isiKaca : isi === 'air' ? teks.ringkasan.isiAir : teks.ringkasan.isiUdara

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !kering ? (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={teks.labelIsi}>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelIsi}</span>
            {(['kaca', 'air', 'udara'] as const).map((i) => (
              <button key={i} type="button" data-isi={i} aria-pressed={isi === i} disabled={tebakan === null} onClick={() => pilihIsi(i)} className={kenop(isi === i)}>
                {teks.isi[i]}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span data-saklar-model>
              <Saklar
                nyala={tipis}
                label={teks.saklarTipis}
                onUbah={(n) => {
                  setTipis(n)
                  setModelDibalik(true)
                  cekSelesai(dicoba, true)
                }}
              />
            </span>
          </div>
        )
      }
      hasil={
        tebakan !== null ? (
          <div className="space-y-2">
            {!sudahUdara && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.ajakanUdara}</p>}
            {sudahUdara && (
              <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
              </HasilTebakan>
            )}
            {dicoba.has('air') && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.sesudahAir}</p>}
            {dicoba.size === 3 && !kering && (
              <div className="space-y-2">
                <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tahapKedua}</p>
                <button type="button" data-kuras onClick={() => setKering(true)} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-slate-900">
                  {teks.tombolKuras}
                </button>
              </div>
            )}
            {kering && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tahapKedua}</p>}
            <p data-sudah-dicoba className="text-sm text-slate-700 dark:text-slate-300">
              {teks.sudahDicoba}{' '}
              {(['kaca', 'air', 'udara'] as const).map((i) => (
                <span key={i} data-syarat={i} data-tercapai={dicoba.has(i)} className={`mr-2 inline-block ${dicoba.has(i) ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {dicoba.has(i) ? '✓' : '○'} {teks.isi[i]}
                </span>
              ))}
              <span data-syarat="model" data-tercapai={modelDibalik} className={`inline-block ${modelDibalik ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                {modelDibalik ? '✓' : '○'} {teks.sudahModel}
              </span>
            </p>
          </div>
        ) : undefined
      }
    >
      <div data-adegan={kering ? (tipis ? 'tipis' : 'kering') : isi}>
        <MejaOptik
          elemen={elemen}
          sinar={SINAR}
          jendela={JENDELA}
          berasap
          tampilkanSumbu
          judul={teks.label}
          gayaMedium={(m) => (m.id === 'lensa' ? GAYA_ISI[kering ? 'kaca' : isi] : undefined)}
          lapisan={(ke) => {
            const p = ke(titik(-28, 10.3))
            return (
              <text x={p.x} y={p.y} fontSize={2.2} fill="#94a3b8">
                {kering ? teks.namaUdara : teks.namaAir}
              </text>
            )
          }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400" data-label-model>
        {kering && tipis ? teks.labelModelTipis : teks.labelModelDua}
      </p>
      <p className="sr-only" aria-live="polite">
        {ringkasan}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
