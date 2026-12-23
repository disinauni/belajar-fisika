import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO39En } from '../content/en/o39-mata.js'
import type { lessonO39 } from '../content/o39-mata.js'
import { angka } from '../lib/angka-tampil.js'
import { kekuatanMaks, lebarBercak, PENGAMAT_NORMAL, RETINA, tajam, titikTemu, vergensiBenda, V_RETINA } from '../lib/mata-model.js'
import { JendelaTampak } from './alat/JendelaTampak.js'
import { KenopGeser } from './alat/KenopGeser.js'
import { MataSamping } from './alat/MataSamping.js'
import { PengukurVergensi } from './alat/PengukurVergensi.js'

/**
 * Peraga #29 (O39) "Mata di Bangku Optik". Urutan panggung:
 *   tebak → dekatkan kartu (otot terkunci santai, huruf kabur) →
 *   otot dibuka → tantangan 1 m, 25 cm, 15 cm → pengukur vergensi (F11).
 * Selesai (`onDicoba`) bila tajam di 1 m dan 25 cm, dan 15 cm sudah dicoba
 * dengan otot sekuat-kuatnya. Angka P baru tampil di tahap 3.
 */
type Teks = (typeof lessonO39)['peraga'] | (typeof lessonO39En)['peraga']

/** Perhentian jarak kartu (cm), skala log 5 m → 10 cm. 20 cm dan 30 cm sengaja tidak ada (soal latihan). */
export const JARAK_KARTU = [500, 300, 150, 100, 70, 50, 40, 25, 15, 10] as const
const TINGGI_HURUF = 0.04 // m (kartu huruf 4 cm)
const PUPIL = 0.0044 // m, diameter pupil model
const P_MAKS = kekuatanMaks(PENGAMAT_NORMAL)

type Syarat = '100' | '25' | '15'

export function PeragaMataBangku({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [iJarak, setIJarak] = useState(0)
  const [P, setP] = useState(50)
  const [terungkap, setTerungkap] = useState(false)
  const [capai, setCapai] = useState<ReadonlySet<Syarat>>(new Set())
  const [selesai, setSelesai] = useState(false)

  const dCm = JARAK_KARTU[iJarak]!
  const d = dCm / 100
  const V = vergensiBenda(d)
  const tajamSekarang = tajam(V, P)
  const xTemu = titikTemu(V, P)

  const catat = (i: number, p: number) => {
    const dd = JARAK_KARTU[i]!
    const VV = vergensiBenda(dd / 100)
    let baru: Syarat | null = null
    if (dd === 100 && tajam(VV, p)) baru = '100'
    else if (dd === 25 && tajam(VV, p)) baru = '25'
    else if (dd === 15 && p >= P_MAKS - 1e-9) baru = '15'
    if (baru === null || capai.has(baru)) return
    const gabung = new Set([...capai, baru])
    setCapai(gabung)
    if (!selesai && gabung.size === 3) {
      setSelesai(true)
      onDicoba()
    }
  }

  const ubahJarak = (i: number) => {
    setIJarak(i)
    if (!terungkap && JARAK_KARTU[i]! <= 50) setTerungkap(true)
    if (terungkap) catat(i, P)
  }
  const ubahOtot = (p: number) => {
    setP(p)
    catat(iJarak, p)
  }

  // Kipas: ujung atas huruf (jingga) dan ujung bawah (biru). Tinggi huruf
  // dibesarkan 2,5× agar bayangan terbalik tampak; letak titik temu tidak
  // bergantung padanya.
  const kAtas = Math.max(-0.3, (-TINGGI_HURUF / 2 / d) * 2.5)
  const kipas = [
    { warna: '#f97316', V, k: kAtas },
    { warna: '#38bdf8', V, k: -kAtas },
  ]
  const bercak = lebarBercak(V, P, PUPIL)
  const tinggiBayangan = (TINGGI_HURUF * RETINA) / d
  const skala = Math.min(1.6, Math.max(0.1, 0.25 / d))
  const kabur = tajamSekarang ? 0 : (bercak / tinggiBayangan) * 40 * skala * 0.6
  const pesanTemu = tajamSekarang ? teks.temuTepat : Number.isFinite(xTemu) && xTemu > 0 && xTemu < RETINA ? teks.temuDepan : teks.temuBelakang
  const tepat = tebakan === 'cembung'
  const jarakTeks = dCm >= 100 ? `${angka(dCm / 100, lang, dCm % 100 === 0 ? 0 : 1)} m` : `${dCm} cm`
  const nama: Readonly<Record<Syarat, string>> = { '100': '1 m', '25': '25 cm', '15': '15 cm' }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-1">
          <KenopGeser label={teks.labelJarak} nilaiTeks={jarakTeks} min={0} max={JARAK_KARTU.length - 1} step={1} nilai={iJarak} onUbah={ubahJarak} nonaktif={tebakan === null} dataAttr="jarak-kartu" />
          {terungkap ? (
            <KenopGeser label={teks.labelOtot} nilaiTeks={P <= 50 ? teks.ototSantai : P >= P_MAKS ? teks.ototKuat : teks.ototBekerja} min={50} max={P_MAKS} step={0.25} nilai={P} onUbah={ubahOtot} dataAttr="otot-mata" />
          ) : (
            tebakan !== null && <p className="text-xs text-slate-500 dark:text-slate-400">{teks.ototTerkunci}</p>
          )}
        </div>
      }
      hasil={
        terungkap && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <p data-sudah-tajam className="text-sm text-slate-700 dark:text-slate-300">
              {teks.sudahTajam}{' '}
              {(['100', '25', '15'] as const).map((s) => (
                <span key={s} data-syarat={s} data-tercapai={capai.has(s)} className={`mr-2 inline-block ${capai.has(s) ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {capai.has(s) ? '✓' : '○'} {nama[s]}
                </span>
              ))}
            </p>
            {capai.has('15') && (
              <p data-titik-dekat className="rounded border border-amber-300 bg-amber-50 px-2 py-1 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
                <span className="font-semibold">{teks.titikDekat}.</span> {teks.batasLensa}
              </p>
            )}
            {selesai && (
              <PengukurVergensi judul={teks.judulVergensi} lang={lang} rentang={[-10, 56]} labelTarget={teks.labelTarget} baris={[{ label: teks.barisMata, V, P, target: V_RETINA }]} />
            )}
          </div>
        ) : undefined
      }
    >
      <Bangku dCm={dCm} teks={teks} jarakTeks={jarakTeks} tampilTitikDekat={capai.has('15')} />
      <div className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">{teks.labelMata}</div>
      <MataSamping P={P} kipas={kipas} judul={teks.labelMata} pupil={PUPIL * 50} labelLensa={teks.labelLensa} labelRetina={teks.labelRetina} />
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300" data-pesan-temu={tajamSekarang ? 'tepat' : 'kabur'}>
        {pesanTemu} {tajamSekarang && terungkap && teks.labelTerbalik}
      </p>
      <JendelaTampak judul={teks.labelTampak} kabur={kabur} skala={skala} dataAttr={{ 'data-tampak': tajamSekarang ? 'tajam' : 'kabur' }}>
        <text x={50} y={46} textAnchor="middle" fontSize={44} fontWeight={700} fill="#0f172a" className="dark:fill-slate-100">
          A
        </text>
        <rect x={38} y={8} width={24} height={4} fill="#f97316" />
        <rect x={38} y={48} width={24} height={4} fill="#38bdf8" />
      </JendelaTampak>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.jarak} {jarakTeks} {teks.ringkasan.dariMata} {tajamSekarang ? teks.ringkasan.tajam : teks.ringkasan.kabur}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

/** Bangku optik skematis: posisi kartu dipetakan log (5 m kiri, 10 cm kanan). */
function Bangku({ dCm, teks, jarakTeks, tampilTitikDekat }: { readonly dCm: number; readonly teks: Teks; readonly jarakTeks: string; readonly tampilTitikDekat: boolean }) {
  const xDari = (cm: number) => 6 + ((Math.log10(500) - Math.log10(cm)) / (Math.log10(500) - Math.log10(10))) * 74
  const x = xDari(dCm)
  const mataX = 92
  return (
    <svg role="img" aria-label={teks.labelBangku} viewBox="0 0 100 26" className="h-auto w-full select-none rounded-md bg-slate-50 dark:bg-slate-800" data-bangku data-jarak-cm={dCm}>
      <line x1={2} y1={18} x2={98} y2={18} stroke="#94a3b8" strokeWidth={0.4} />
      {tampilTitikDekat && (
        <g data-penanda-titik-dekat>
          <line x1={xDari(25)} y1={4} x2={xDari(25)} y2={20} stroke="#d97706" strokeWidth={0.4} strokeDasharray="1 0.8" />
          <text x={xDari(25)} y={24.5} textAnchor="middle" fontSize={2.6} fill="#b45309">{teks.titikDekat}</text>
        </g>
      )}
      {[0, 1, 2].map((i) => {
        const yA = 8.5
        return <line key={i} x1={x + 1.5} y1={yA} x2={mataX - 2.2} y2={11 + (i - 1) * 0.9} stroke="#f59e0b" strokeWidth={0.25} strokeOpacity={0.8} markerEnd="url(#panah-bangku)" />
      })}
      <defs>
        <marker id="panah-bangku" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#f59e0b" />
        </marker>
      </defs>
      <g data-kartu>
        <rect x={x - 3} y={6} width={6} height={12} rx={0.6} fill="#ffffff" stroke="#64748b" strokeWidth={0.3} />
        <rect x={x - 2} y={7} width={4} height={1.3} fill="#f97316" />
        <rect x={x - 2} y={15.7} width={4} height={1.3} fill="#38bdf8" />
        <text x={x} y={15} textAnchor="middle" fontSize={6.5} fontWeight={700} fill="#0f172a">A</text>
        {!tampilTitikDekat || Math.abs(x - xDari(25)) > 12 ? (
          <text x={x} y={23.5} textAnchor="middle" fontSize={2.8} className="fill-slate-700 dark:fill-slate-200">{jarakTeks}</text>
        ) : null}
      </g>
      <g data-mata-kecil>
        <circle cx={mataX + 1.5} cy={11} r={3.2} fill="#f8fafc" stroke="#334155" strokeWidth={0.35} />
        <circle cx={mataX - 0.9} cy={11} r={1.1} fill="#0f172a" />
      </g>
    </svg>
  )
}
