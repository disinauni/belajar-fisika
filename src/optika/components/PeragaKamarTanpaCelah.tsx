import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO05 } from '../content/o05-penglihatan.js'
import type { lessonO05En } from '../content/en/o05-penglihatan.js'
import { CELAH_MAKS, celahSnap, kepekaan, LANGKAH_MENIT, MENIT_MAKS, pupilMm, terlihat, type BendaKamar } from '../lib/penglihatan.js'
import { fmt, kelasAksi } from './KenopUnit1.js'

/**
 * Peraga #5 (O05): kamar tanpa celah tampak atas. Waktu dalam gelap maju
 * dengan tombol langkah 2 menit (tanpa animasi otomatis, aman untuk
 * reduced-motion). Pupil dan meter kepekaan naik, inset "yang kamu lihat"
 * tetap hitam karena cahaya yang masuk mata nol. Sesudah 10 menit, celah
 * tirai dan panah arah terbuka (≤2 kontrol per tahap).
 * Selesai: gelas terlihat di inset dan panah arah pernah dinyalakan.
 */
type Teks = (typeof lessonO05)['peraga'] | (typeof lessonO05En)['peraga']

const CELAH_Y = 35
const GELAS = { x: 40, y: 35 }
const LANTAI = { x: 52, y: 37 }
const MATA = { x: 66, y: 55 }
const LEMARI = { x: 78, y: 4, w: 18, h: 9 }

export function PeragaKamarTanpaCelah({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [menit, setMenit] = useState(0)
  const [celah, setCelah] = useState(0)
  const [panah, setPanah] = useState(false)
  const [pernahPanah, setPernahPanah] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const siapTirai = menit >= MENIT_MAKS
  const S = kepekaan(menit)
  const tampak = (b: BendaKamar) => terlihat(b, celah, menit)
  const gelasTampak = tampak('gelas')

  const cek = (c: number, p: boolean) => {
    if (selesai || !siapTirai) return
    if (terlihat('gelas', c, MENIT_MAKS) && p) {
      setSelesai(true)
      onDicoba()
    }
  }
  const ubahCelah = (c: number) => {
    const s = celahSnap(c)
    setCelah(s)
    cek(s, pernahPanah)
  }
  const ubahPanah = (p: boolean) => {
    setPanah(p)
    const pp = pernahPanah || p
    setPernahPanah(pp)
    cek(celah, pp)
  }

  const tingkat = S < 10 ? teks.tingkat.rendah : S < 100 ? teks.tingkat.sedang : S < 1000 ? teks.tingkat.tinggi : teks.tingkat.sangatTinggi
  const status = `${teks.labelKepekaan.toLowerCase()}: ${tingkat} · ${teks.labelCahayaMasuk}: ${celah > 0 ? teks.sedikit : teks.nol}`
  const lipat = Math.round(S / (S >= 100 ? 100 : 1)) * (S >= 100 ? 100 : 1)
  const tepat = tebakan === 'tidak-ada'
  const nama = teks.nama
  const isiPandang = (['lantai', 'gelas', 'lemari'] as const).filter(tampak)

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !siapTirai ? (
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" data-tunggu disabled={tebakan === null} onClick={() => setMenit((m) => Math.min(MENIT_MAKS, m + LANGKAH_MENIT))} className={kelasAksi}>
              {teks.tombolTunggu}
            </button>
            <span className="text-sm text-slate-700 dark:text-slate-300">
              {teks.labelWaktu}: <span className="font-semibold tabular-nums" data-menit={menit}>{menit} {teks.menit}</span>
            </span>
          </div>
        ) : (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              {teks.labelCelah}: <span className="font-semibold tabular-nums" data-celah={celah}>{fmt(celah, lang)} cm</span>
              <input
                type="range"
                min={0}
                max={CELAH_MAKS}
                step={0.1}
                value={celah}
                aria-valuetext={`${fmt(celah, lang)} cm`}
                data-m11-kontrol="celah-tirai"
                onChange={(e) => ubahCelah(Number(e.target.value))}
                className="mt-1 block h-11 w-full accent-indigo-600"
              />
            </label>
            <Saklar nyala={panah} onUbah={ubahPanah} label={teks.labelPanah} />
          </div>
        )
      }
      hasil={
        siapTirai && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            {gelasTampak && (
              <p data-gelas-terlihat className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                ✓ {teks.gelasTerlihat}
              </p>
            )}
            {gelasTampak && !pernahPanah && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.nyalakanPanah}</p>}
          </div>
        ) : undefined
      }
    >
      <svg role="img" aria-label={teks.label} viewBox="-4 -2 108 76" className="h-auto w-full rounded-md bg-slate-950" data-kamar-tanpa-celah>
        <defs>
          <marker id="o05-panah" viewBox="0 0 6 6" refX={5} refY={3} markerWidth={4} markerHeight={4} orient="auto-start-reverse">
            <path d="M0 0 L6 3 L0 6 Z" fill="#fde047" />
          </marker>
          <filter id="o05-pendar" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={1.2} />
          </filter>
        </defs>
        <rect x={0} y={0} width={100} height={70} fill="#020617" stroke="#475569" strokeWidth={1} />
        {/* tirai dengan celah */}
        <rect x={-1.5} y={CELAH_Y - 9} width={3} height={9 - celah * 2} fill="#7c3aed" opacity={0.75} />
        <rect x={-1.5} y={CELAH_Y + celah * 2} width={3} height={9 - celah * 2} fill="#7c3aed" opacity={0.75} />
        <text x={2.5} y={CELAH_Y - 10} fontSize={2.8} fill="#64748b">
          {nama.tirai}
        </text>
        {/* berkas dari celah dan cahaya yang diteruskan ke mata */}
        {celah > 0 && (
          <g data-berkas-celah>
            <line x1={0} y1={CELAH_Y} x2={GELAS.x} y2={GELAS.y} stroke="#fde68a" strokeWidth={0.6 + celah * 1.6} opacity={0.55} />
            <line x1={GELAS.x} y1={GELAS.y} x2={LANTAI.x} y2={LANTAI.y} stroke="#fde68a" strokeWidth={0.4 + celah} opacity={0.35} />
            <ellipse cx={LANTAI.x} cy={LANTAI.y} rx={2 + celah} ry={1.2 + celah * 0.6} fill="#fde68a" opacity={0.35} />
            {[GELAS, LANTAI].map((p, i) => (
              <line key={i} x1={p.x} y1={p.y} x2={MATA.x - 1.5} y2={MATA.y - 1.5} stroke="#fde68a" strokeWidth={0.35} opacity={0.6} strokeDasharray={panah ? undefined : '1 1'} />
            ))}
            {panah && (
              <g data-panah-arah>
                <line x1={1} y1={CELAH_Y} x2={GELAS.x * 0.55} y2={CELAH_Y} stroke="#fde047" strokeWidth={0.5} markerEnd="url(#o05-panah)" />
                {[GELAS, LANTAI].map((p, i) => (
                  <line key={i} x1={p.x} y1={p.y} x2={(p.x + MATA.x) / 2} y2={(p.y + MATA.y) / 2} stroke="#fde047" strokeWidth={0.5} markerEnd="url(#o05-panah)" />
                ))}
              </g>
            )}
          </g>
        )}
        {/* meja + gelas */}
        <circle cx={GELAS.x} cy={GELAS.y} r={5} fill="none" stroke="#334155" strokeWidth={0.6} />
        <circle cx={GELAS.x} cy={GELAS.y} r={1.8} fill={celah > 0 ? '#bae6fd' : 'none'} fillOpacity={0.5} stroke="#94a3b8" strokeWidth={0.4} />
        <text x={GELAS.x} y={GELAS.y + 8.5} textAnchor="middle" fontSize={2.8} fill="#64748b">
          {nama.gelas}
        </text>
        {/* lemari */}
        <rect x={LEMARI.x} y={LEMARI.y} width={LEMARI.w} height={LEMARI.h} fill="none" stroke="#334155" strokeWidth={0.6} />
        <text x={LEMARI.x + LEMARI.w / 2} y={LEMARI.y + LEMARI.h / 2 + 1} textAnchor="middle" fontSize={2.8} fill="#64748b">
          {nama.lemari}
        </text>
        {/* mata pengamat, pupil sesuai adaptasi */}
        <g data-mata transform={`translate(${MATA.x} ${MATA.y}) rotate(-135)`}>
          <ellipse rx={4} ry={2.4} fill="#e2e8f0" stroke="#475569" strokeWidth={0.4} />
          <circle r={1.6} fill="#78350f" />
          <circle r={(pupilMm(menit) / 8) * 1.5} fill="#020617" data-pupil-mm={pupilMm(menit).toFixed(1)} />
        </g>
        <text x={MATA.x} y={MATA.y + 7} textAnchor="middle" fontSize={2.8} fill="#64748b">
          {nama.mata}
        </text>
      </svg>
      {/* meter kepekaan + pupil */}
      <div className="mt-2 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
        <span>{teks.labelPupil}</span>
        <span className="tabular-nums">{fmt(pupilMm(menit), lang)} mm</span>
        <span>{teks.labelKepekaan}</span>
        <span className="flex items-center gap-2">
          <span className="relative h-3 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" aria-hidden="true">
            <span className="absolute inset-y-0 left-0 rounded-full bg-indigo-500" style={{ width: `${Math.max(3, (Math.log10(S) / 4) * 100)}%` }} data-meter-kepekaan={Math.round(S)} />
          </span>
          <span className="tabular-nums">×{lipat.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}</span>
        </span>
      </div>
      {tebakan !== null && (
        <>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400" data-status-mata>
            {status}
          </p>
          <div className="mt-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{teks.judulPandang}</div>
            <div data-m11-inset-isi={isiPandang.join(',')} className="relative mt-1 h-10 rounded-md bg-black ring-1 ring-slate-700">
              {isiPandang.length === 0 && <span className="absolute inset-0 flex items-center justify-center text-xs text-slate-600">{teks.gelapTotal}</span>}
              {isiPandang.map((b, i) => (
                <span key={b} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-slate-500/60 px-1.5 py-0.5 text-[11px] font-medium text-slate-100" style={{ left: `${30 + i * 40}%` }}>
                  {nama[b]}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
      <p className="sr-only" aria-live="polite">
        {tebakan !== null ? `${teks.labelWaktu}: ${menit} ${teks.menit}. ${teks.labelPupil} ${fmt(pupilMm(menit), lang)} mm. ${status}. ${teks.judulPandang}: ${isiPandang.length ? isiPandang.map((b) => nama[b]).join(', ') : teks.gelapTotal}.` : ''}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
