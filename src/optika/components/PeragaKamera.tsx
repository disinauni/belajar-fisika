import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO42En } from '../content/en/o42-kamera.js'
import type { lessonO42 } from '../content/o42-kamera.js'
import { angka } from '../lib/angka-tampil.js'
import { bercakSensor, jarakSensor, perbesaran } from '../lib/kamera.js'
import { JendelaTampak } from './alat/JendelaTampak.js'
import { KenopGeser } from './alat/KenopGeser.js'

/**
 * Peraga #35 (O42) "Kotak Gelap dengan Lensa" (F18). Kamera = kotak lubang
 * jarum #7 dengan lensa; fokus dengan menggeser lensa.
 *   Tahap 1: cincin fokus 48–60 mm; tantangan bunga 50 cm tajam (55,6 ± 0,3 mm).
 *   Tahap 2: diafragma: foto lebih gelap, ukuran bunga tetap, gunung ikut tajam.
 *   Tahap 3: tab kamera HP (f = 4 mm): geser hanya ±32 μm; kartu jebakan.
 * Selesai bila tantangan + diafragma pernah diubah + tab HP dibuka.
 */
type Teks = (typeof lessonO42)['peraga'] | (typeof lessonO42En)['peraga']
type Tab = 'kamera' | 'hp'

const JARAK_BUNGA = 0.5
const TINGGI_BUNGA = 0.06 // m (bunga 6 cm)
const ALAT: Readonly<Record<Tab, { readonly P: number; readonly Dmaks: number }>> = {
  kamera: { P: 20, Dmaks: 0.025 },
  hp: { P: 250, Dmaks: 0.002 },
}

export function PeragaKamera({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [tab, setTab] = useState<Tab>('kamera')
  const [dMm, setDMm] = useState(50)
  const [geserUm, setGeserUm] = useState(0)
  const [bukaanRel, setBukaanRel] = useState(1)
  const [diputar, setDiputar] = useState(false)
  const [tercapai, setTercapai] = useState(false)
  const [diafragmaDiubah, setDiafragmaDiubah] = useState(false)
  const [hpDibuka, setHpDibuka] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const cekSelesai = (t: boolean, dfr: boolean, hp: boolean) => {
    if (!selesai && t && dfr && hp) {
      setSelesai(true)
      onDicoba()
    }
  }

  const alat = ALAT[tab]
  const f = 1 / alat.P
  const d = tab === 'kamera' ? dMm / 1000 : f + geserUm * 1e-6
  const D = alat.Dmaks * bukaanRel
  const xBunga = jarakSensor(alat.P, JARAK_BUNGA)
  const xGunung = jarakSensor(alat.P, Infinity)
  const bercakBunga = bercakSensor(D, d, xBunga)
  const bercakGunung = bercakSensor(D, d, xGunung)
  const tolTajam = tab === 'kamera' ? 0.0003 : 2e-6
  const bungaTajam = Math.abs(d - xBunga) <= tolTajam
  // Kabur di foto relatif terhadap ukuran foto (∝ f), jadi kamera dan HP sebanding.
  const skalaKabur = 120 / f
  const kaburBunga = bungaTajam ? 0 : bercakBunga * skalaKabur * 0.0025 * 1000
  const kaburGunung = bercakGunung * skalaKabur * 0.0025 * 1000 * (Math.abs(d - xGunung) <= tolTajam ? 0 : 1)
  const m = perbesaran(alat.P, JARAK_BUNGA)

  const putar = (v: number) => {
    setDMm(v)
    if (Math.abs(v - 50) >= 1) setDiputar(true)
    if (!tercapai && Math.abs(v / 1000 - jarakSensor(20, JARAK_BUNGA)) <= 0.0003) {
      setTercapai(true)
      cekSelesai(true, diafragmaDiubah, hpDibuka)
    }
  }
  const ubahBukaan = (b: number) => {
    setBukaanRel(b)
    if (b < 1) {
      setDiafragmaDiubah(true)
      cekSelesai(tercapai, true, hpDibuka)
    }
  }
  const pilihTab = (t: Tab) => {
    setTab(t)
    if (t === 'hp') {
      setHpDibuka(true)
      cekSelesai(tercapai, diafragmaDiubah, true)
    }
  }

  const tepat = tebakan === 'menjauh'
  const jarakTeks = tab === 'kamera' ? `${angka(dMm, lang, 1)} mm` : `${angka(d * 1000, lang, 3)} mm`
  const tombolTab = (aktif: boolean) =>
    `min-h-11 rounded-full border-2 px-3 py-1.5 text-sm font-medium ${aktif ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'}`

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          {diafragmaDiubah && (
            <div className="flex flex-wrap gap-2" role="group">
              <button type="button" data-tab="kamera" aria-pressed={tab === 'kamera'} onClick={() => pilihTab('kamera')} className={tombolTab(tab === 'kamera')}>{teks.tabKamera}</button>
              <button type="button" data-tab="hp" aria-pressed={tab === 'hp'} onClick={() => pilihTab('hp')} className={tombolTab(tab === 'hp')}>{teks.tabHp}</button>
            </div>
          )}
          {tab === 'kamera' ? (
            <KenopGeser label={teks.labelCincin} nilaiTeks={jarakTeks} min={48} max={60} step={0.1} nilai={dMm} onUbah={putar} nonaktif={tebakan === null} dataAttr="cincin-fokus" />
          ) : (
            <KenopGeser label={teks.labelCincinHp} nilaiTeks={`${geserUm} μm`} min={0} max={60} step={1} nilai={geserUm} onUbah={setGeserUm} dataAttr="geser-hp" />
          )}
          {tercapai && (
            <KenopGeser label={teks.labelDiafragma} nilaiTeks={`${angka(D * 1000, lang, tab === 'kamera' ? 1 : 2)} mm`} min={0.12} max={1} step={0.02} nilai={bukaanRel} onUbah={ubahBukaan} dataAttr="diafragma" />
          )}
        </div>
      }
      hasil={
        diputar && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            {!tercapai && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.tantangan}</p>}
            {tercapai && (
              <>
                <p data-tercapai className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">✓ {teks.tercapai}</p>
                <p className="rounded border border-indigo-200 bg-white px-2 py-1 text-sm text-slate-700 dark:border-indigo-800 dark:bg-slate-900 dark:text-slate-300" data-perbandingan>{teks.perbandingan}</p>
                <p className="text-sm text-slate-800 dark:text-slate-200">{diafragmaDiubah ? teks.diafragmaCatatan : teks.langkahDiafragma}</p>
                {diafragmaDiubah && !hpDibuka && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.langkahHp}</p>}
              </>
            )}
            {tab === 'hp' && (
              <div data-kartu-jebakan className="rounded border border-amber-300 bg-amber-50 px-2 py-1 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
                <p>{teks.hpCatatan}</p>
                <p className="mt-1 font-medium">{teks.kartuJebakan}</p>
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <GambarKamera teks={teks} tab={tab} d={d} D={D} xBunga={xBunga} xGunung={xGunung} />
      <JendelaTampak judul={teks.labelFoto} kabur={0} terang={(D / alat.Dmaks) ** 2} dataAttr={{ 'data-tampak': bungaTajam ? 'tajam' : 'kabur', 'data-ukuran-bunga': Math.abs(m).toFixed(4), 'data-terang': ((D / alat.Dmaks) ** 2).toFixed(3) }}>
        <Foto kaburBunga={kaburBunga} kaburGunung={kaburGunung} />
      </JendelaTampak>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {teks.labelUkuranBunga}: {angka(Math.abs(m) * TINGGI_BUNGA * 1000, lang, tab === 'kamera' ? 1 : 2)} mm
      </p>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.jarak} {jarakTeks}. {bungaTajam ? teks.ringkasan.bungaTajam : teks.ringkasan.bungaKabur}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function Foto({ kaburBunga, kaburGunung }: { readonly kaburBunga: number; readonly kaburGunung: number }) {
  // Foto dibalik lagi (seperti layar kamera), jadi bunga tampak tegak.
  return (
    <g>
      <rect x={0} y={0} width={100} height={60} fill="#bae6fd" />
      <g style={{ filter: kaburGunung > 0.05 ? `blur(${Math.min(6, kaburGunung) * 0.6}px)` : undefined }} data-gunung>
        <polygon points="0,50 28,14 46,34 64,10 100,46 100,60 0,60" fill="#64748b" />
        <polygon points="58,18 64,10 70,18" fill="#f8fafc" />
      </g>
      <g style={{ filter: kaburBunga > 0.05 ? `blur(${Math.min(8, kaburBunga) * 0.6}px)` : undefined }} data-bunga>
        <rect x={49} y={34} width={2} height={26} fill="#15803d" />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={50 + 6 * Math.cos((a * Math.PI) / 180)} cy={28 + 6 * Math.sin((a * Math.PI) / 180)} rx={5} ry={3.4} transform={`rotate(${a} ${50 + 6 * Math.cos((a * Math.PI) / 180)} ${28 + 6 * Math.sin((a * Math.PI) / 180)})`} fill="#ec4899" />
        ))}
        <circle cx={50} cy={28} r={3.4} fill="#facc15" />
      </g>
    </g>
  )
}

/**
 * Kamera tampak samping dalam satuan f (agar kamera dan HP sama besar di
 * layar): sensor di x = 0, lensa di x = −d/f. Sinar di dalam kotak dihitung
 * sungguhan: kipas bunga (jingga) menuju x′ bunga, kipas gunung (hijau)
 * menuju f; keduanya berhenti di sensor.
 */
function GambarKamera({ teks, tab, d, D, xBunga, xGunung }: { readonly teks: Teks; readonly tab: Tab; readonly d: number; readonly D: number; readonly xBunga: number; readonly xGunung: number }) {
  const f = 1 / ALAT[tab].P
  const s = (v: number) => v / f // satuan gambar: kelipatan f
  const X0 = -1.75
  const X1 = 0.12
  const Y = 0.42
  const ke = (x: number, y: number) => ({ x: x - X0, y: Y - y })
  const w = X1 - X0
  const t = w / 300
  const xL = -s(d)
  const a = s(D) / 2
  const kipas = (warna: string, xTemu: number, k: number) =>
    [-0.9, -0.3, 0.3, 0.9].map((u, i) => {
      const y = u * a
      // sinar utama lewat pusat lensa dengan kemiringan k (dibesarkan); semua sinar menuju (xL + s(xTemu), −k·s(xTemu))
      const tx = xL + s(xTemu)
      const ty = k * s(xTemu)
      const slope = (ty - y) / (tx - xL)
      const masukDari = ke(X0, y + (k - 0) * (X0 - xL) + (y - 0) * 0)
      const m = ke(xL, y)
      const b = ke(0, y + slope * (0 - xL))
      return (
        <g key={i}>
          <line x1={masukDari.x} y1={masukDari.y} x2={m.x} y2={m.y} stroke={warna} strokeWidth={t} strokeOpacity={0.7} />
          <line x1={m.x} y1={m.y} x2={b.x} y2={b.y} stroke={warna} strokeWidth={t} />
        </g>
      )
    })
  const kotakKiri = ke(-1.3, 0.3)
  return (
    <svg role="img" aria-label={teks.labelGambar} viewBox={`0 0 ${w} ${2 * Y}`} className="h-auto w-full select-none rounded-md bg-slate-900" data-gambar-kamera data-d-um={Math.round(d * 1e6)}>
      <rect x={kotakKiri.x} y={kotakKiri.y} width={1.3} height={0.6} fill="#020617" stroke="#475569" strokeWidth={t * 1.5} />
      <line x1={0} y1={Y} x2={w} y2={Y} stroke="#475569" strokeWidth={t * 0.6} strokeDasharray={`${t * 4} ${t * 3}`} />
      {kipas('#22c55e', xGunung, -0.06)}
      {kipas('#f97316', xBunga, -0.12)}
      {(() => {
        const p = ke(xL, 0)
        const h = Math.max(a, 0.06)
        return (
          <g data-lensa-kamera>
            <path d={`M ${p.x} ${p.y - h} Q ${p.x + 0.05} ${p.y} ${p.x} ${p.y + h} Q ${p.x - 0.05} ${p.y} ${p.x} ${p.y - h} Z`} fill="#7dd3fc" fillOpacity={0.45} stroke="#bae6fd" strokeWidth={t} />
            <rect x={p.x - t * 2} y={ke(0, 0.3).y} width={t * 4} height={0.3 - h} fill="#334155" />
            <rect x={p.x - t * 2} y={ke(0, -h).y} width={t * 4} height={0.3 - h} fill="#334155" />
            <text x={p.x} y={ke(0, 0.33).y} textAnchor="middle" fontSize={t * 11} fill="#cbd5e1">{teks.labelLensa}</text>
          </g>
        )
      })()}
      <line x1={ke(0, 0.3).x} y1={ke(0, 0.3).y} x2={ke(0, -0.3).x} y2={ke(0, -0.3).y} stroke="#f472b6" strokeWidth={t * 4} data-sensor />
      <text x={ke(0, -0.36).x} y={ke(0, -0.36).y} textAnchor="end" fontSize={t * 11} fill="#f9a8d4">{teks.labelSensor}</text>
      <text x={ke(X0 + 0.02, 0.36).x} y={ke(0, 0.36).y} fontSize={t * 10} fill="#fdba74">← {teks.bunga}</text>
      <text x={ke(X0 + 0.02, -0.36).x} y={ke(0, -0.4).y} fontSize={t * 10} fill="#86efac">← {teks.gunung}</text>
    </svg>
  )
}
