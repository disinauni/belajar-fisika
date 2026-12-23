import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO40En } from '../content/en/o40-kacamata.js'
import type { lessonO40 } from '../content/o40-kacamata.js'
import { angka, angkaBertanda } from '../lib/angka-tampil.js'
import { lebarBercak, rantaiKacamata, RETINA, titikTemu, ukuranTampak, vergensiBenda, V_RETINA, type Pengamat } from '../lib/mata-model.js'
import { JendelaTampak } from './alat/JendelaTampak.js'
import { KenopGeser } from './alat/KenopGeser.js'
import { MataSamping } from './alat/MataSamping.js'
import { PengukurVergensi } from './alat/PengukurVergensi.js'

/**
 * Peraga #30 (O40) "Mata yang Terlalu Kuat". Kenop tunggal: kekuatan
 * kacamata dari rak resep (−4,00 … +4,00 D, per 0,25 D).
 *   Tahap 1: mata rabun jauh (P santai 52 D, otot terkunci), pohon jauh
 *            (V = 0). Tajam tepat di −2,00 D: bayangan kacamata di titik
 *            jauh 50 cm (F12, benda antara).
 *   Tahap 2: mata kakek (titik dekat 100 cm, otot bekerja), koran 25 cm.
 *            Kacamata paling lemah yang cukup: +3,00 D; ukuran tampak
 *            koran dan bayangannya sama (F21).
 */
type Teks = (typeof lessonO40)['peraga'] | (typeof lessonO40En)['peraga']

const RABUN: Pengamat = { titikDekat: 0.1, titikJauh: 0.5 }
const KAKEK: Pengamat = { titikDekat: 1.0, titikJauh: Infinity }
const PUPIL = 0.0044
const TINGGI_KORAN = 0.01 // m (tinggi baris huruf koran, tampilan ukuran tampak)

export function PeragaKacamata({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [Pk, setPk] = useState(0)
  const [diubah, setDiubah] = useState(false)
  const [tahap, setTahap] = useState<1 | 2>(1)
  const [tercapai1, setTercapai1] = useState(false)
  const [tercapai2, setTercapai2] = useState(false)

  const pengamat = tahap === 1 ? RABUN : KAKEK
  const V = tahap === 1 ? 0 : vergensiBenda(0.25)
  const r = rantaiKacamata(pengamat, V, Pk, tahap === 1)

  const ubah = (p: number) => {
    setPk(p)
    setDiubah(true)
    if (tahap === 1 && !tercapai1 && rantaiKacamata(RABUN, 0, p, true).tajam) setTercapai1(true)
    if (tahap === 2 && !tercapai2 && Math.abs(p - 3) < 1e-9) {
      setTercapai2(true)
      onDicoba()
    }
  }
  const keTahap2 = () => {
    setTahap(2)
    setPk(0)
  }

  // Kipas: ujung atas (jingga) dan bawah (biru) benda; kemiringan sinar
  // utama dibesarkan agar bayangan terbalik terlihat.
  const kAtas = tahap === 1 ? -0.12 : -0.1
  const kipas = [
    { warna: '#f97316', V: r.V2, k: kAtas },
    { warna: '#38bdf8', V: r.V2, k: -kAtas },
  ]
  const xTemu = titikTemu(r.V2, r.Pmata)
  const pesanTemu = r.tajam ? teks.temuTepat : Number.isFinite(xTemu) && xTemu > 0 && xTemu < RETINA ? teks.temuDepan : teks.temuBelakang
  const bercak = lebarBercak(r.V2, r.Pmata, PUPIL)
  const kabur = r.tajam ? 0 : Math.min(10, bercak * 1400)
  const tepat = tebakan === 'minus'
  const PkTeks = Pk === 0 ? teks.tanpaKacamata : `${angkaBertanda(Pk, lang)} D`
  const lebihLemah = tahap === 2 && r.tajam && Pk > 3

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={<KenopGeser label={teks.labelKacamata} nilaiTeks={PkTeks} min={-4} max={4} step={0.25} nilai={Pk} onUbah={ubah} nonaktif={tebakan === null} dataAttr="kekuatan-kacamata" />}
      hasil={
        diubah && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-800 dark:text-slate-200">{tahap === 1 ? teks.tantangan1 : teks.tantangan2}</p>
            {tercapai1 && (
              <p data-tercapai-1 className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">✓ {teks.tercapai1}</p>
            )}
            {tercapai1 && tahap === 1 && (
              <button type="button" data-ke-tahap-2 onClick={keTahap2} className="min-h-11 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white">
                {teks.tahap2Judul} →
              </button>
            )}
            {lebihLemah && <p data-lebih-lemah className="text-sm text-amber-800 dark:text-amber-200">{teks.tajamLemahkan}</p>}
            {tercapai2 && <p data-tercapai-2 className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">✓ {teks.tercapai2}</p>}
            {tahap === 2 && tercapai2 && Pk === 3 && <UkuranTampak teks={teks} lang={lang} />}
            <PengukurVergensi
              judul={teks.judulVergensi}
              lang={lang}
              rentang={[-6, 56]}
              labelTarget={teks.labelTarget}
              baris={[
                { label: teks.barisKacamata, V, P: Pk },
                { label: teks.barisMata, V: r.V2, P: r.Pmata, target: V_RETINA },
              ]}
            />
          </div>
        ) : undefined
      }
    >
      {tahap === 2 && <div className="mb-1 text-sm font-semibold text-indigo-700 dark:text-indigo-300" data-tahap-peraga="2">{teks.tahap2Judul}</div>}
      <p className="mb-2 text-xs text-slate-600 dark:text-slate-300">{tahap === 1 ? teks.tahap1Label : teks.tahap2Label}</p>
      <BangkuKacamata teks={teks} tahap={tahap} Pk={Pk} xKacamata={r.xKacamata} />
      <div className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">{teks.labelMata}</div>
      <MataSamping P={r.Pmata} kipas={kipas} judul={teks.labelMata} pupil={PUPIL * 50} labelLensa={teks.labelLensa} labelRetina={teks.labelRetina} />
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300" data-pesan-temu={r.tajam ? 'tepat' : 'kabur'}>{pesanTemu}</p>
      <JendelaTampak judul={teks.labelTampak} kabur={kabur} dataAttr={{ 'data-tampak': r.tajam ? 'tajam' : 'kabur' }}>
        {tahap === 1 ? (
          <g>
            <rect x={47} y={34} width={6} height={20} fill="#92400e" />
            <circle cx={50} cy={24} r={16} fill="#16a34a" />
            <circle cx={40} cy={30} r={9} fill="#15803d" />
            <circle cx={60} cy={30} r={9} fill="#15803d" />
          </g>
        ) : (
          <g>
            <rect x={18} y={8} width={64} height={44} fill="#f8fafc" stroke="#94a3b8" />
            <text x={50} y={24} textAnchor="middle" fontSize={8} fontWeight={700} fill="#0f172a">{teks.koran.toUpperCase()}</text>
            {[30, 36, 42].map((y) => <rect key={y} x={24} y={y} width={52} height={2.4} fill="#475569" />)}
          </g>
        )}
      </JendelaTampak>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.kacamata} {PkTeks}. {r.tajam ? teks.ringkasan.tajam : teks.ringkasan.kabur}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function UkuranTampak({ teks, lang }: { readonly teks: Teks; readonly lang: Lang }) {
  const a = ukuranTampak(TINGGI_KORAN, 0.25)
  const b = ukuranTampak(4 * TINGGI_KORAN, 1)
  const baris = (label: string, n: number) => (
    <div className="flex items-center gap-2">
      <span className="w-32 shrink-0 sm:w-44">{label}</span>
      <div className="h-3 flex-1 rounded bg-slate-100 dark:bg-slate-800">
        <div className="h-3 rounded bg-violet-500" style={{ width: `${(n / 0.05) * 100}%` }} />
      </div>
      <span className="w-12 text-right font-mono tabular-nums">{angka(n, lang, 3)}</span>
    </div>
  )
  return (
    <div data-ukuran-tampak className="rounded-lg border border-violet-200 p-2 text-xs text-slate-700 dark:border-violet-900 dark:text-slate-300">
      <div className="mb-1 font-semibold">{teks.judulUkuran}</div>
      {baris(teks.ukuranKoran, a)}
      {baris(teks.ukuranBayangan, b)}
      <p className="mt-1">{teks.sama}</p>
    </div>
  )
}

/** Bangku skematis: benda (pohon/koran), bayangan kacamata (titik-titik), kacamata, mata. Posisi log 10 cm … 5 m. */
function BangkuKacamata({ teks, tahap, Pk, xKacamata }: { readonly teks: Teks; readonly tahap: 1 | 2; readonly Pk: number; readonly xKacamata: number }) {
  const xDari = (cm: number) => 6 + ((Math.log10(500) - Math.log10(Math.min(500, Math.max(10, cm)))) / (Math.log10(500) - Math.log10(10))) * 70
  const kacaX = 83
  const mataX = 92
  const bendaX = tahap === 1 ? 5 : xDari(25)
  const jarakBayangan = -xKacamata * 100 // cm, positif bila maya di depan mata
  const tampilBayangan = Pk !== 0 && Number.isFinite(jarakBayangan) && jarakBayangan > 0 && jarakBayangan <= 500
  const bx = xDari(jarakBayangan)
  return (
    <svg role="img" aria-label={teks.labelBangku} viewBox="0 0 100 30" className="h-auto w-full select-none rounded-md bg-slate-50 dark:bg-slate-800" data-bangku-kacamata>
      <line x1={2} y1={20} x2={98} y2={20} stroke="#94a3b8" strokeWidth={0.4} />
      {tahap === 1 ? (
        <g data-benda="pohon">
          <rect x={bendaX - 0.6} y={13} width={1.2} height={7} fill="#92400e" />
          <circle cx={bendaX} cy={11} r={3.5} fill="#16a34a" />
          <text x={bendaX + 4.5} y={27} fontSize={2.6} className="fill-slate-700 dark:fill-slate-200">{teks.pohon}</text>
        </g>
      ) : (
        <g data-benda="koran">
          <rect x={bendaX - 1.5} y={13} width={3} height={7} fill="#f8fafc" stroke="#64748b" strokeWidth={0.3} />
          <text x={bendaX} y={27} fontSize={2.6} textAnchor="middle" className="fill-slate-700 dark:fill-slate-200">{teks.koran} 25 cm</text>
        </g>
      )}
      {tampilBayangan && (
        <g data-benda-antara={Math.round(jarakBayangan)}>
          <line x1={bx} y1={20} x2={bx} y2={tahap === 1 ? 9 : 5} stroke="#a855f7" strokeWidth={0.5} strokeDasharray="0.6 0.6" />
          <path d={`M ${bx - 1} ${(tahap === 1 ? 9 : 5) + 1.5} L ${bx} ${tahap === 1 ? 9 : 5} L ${bx + 1} ${(tahap === 1 ? 9 : 5) + 1.5}`} fill="none" stroke="#a855f7" strokeWidth={0.5} />
          <text x={bx} y={3} fontSize={2.4} textAnchor="middle" fill="#9333ea">{teks.labelBendaAntara}</text>
          <text x={bx + 1.5} y={tahap === 1 ? 12 : 8} fontSize={2.4} fill="#9333ea">{Math.round(jarakBayangan)} cm</text>
        </g>
      )}
      <line x1={bendaX + 2} y1={tahap === 1 ? 11 : 15} x2={kacaX - 0.5} y2={16} stroke="#f59e0b" strokeWidth={0.25} />
      <g data-kacamata>
        <rect x={kacaX - 0.7} y={11} width={1.4} height={10} rx={0.7} fill={Pk === 0 ? 'none' : Pk < 0 ? '#7dd3fc' : '#fcd34d'} fillOpacity={0.6} stroke="#64748b" strokeWidth={0.3} strokeDasharray={Pk === 0 ? '0.6 0.5' : undefined} />
      </g>
      <line x1={kacaX + 0.7} y1={16} x2={mataX - 2.2} y2={16} stroke="#f59e0b" strokeWidth={0.25} />
      <g>
        <circle cx={mataX + 1.5} cy={16} r={3.2} fill="#f8fafc" stroke="#334155" strokeWidth={0.35} />
        <circle cx={mataX - 0.9} cy={16} r={1.1} fill="#0f172a" />
      </g>
    </svg>
  )
}
