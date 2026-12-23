import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO16En } from '../content/en/o16-cermin-lengkung.js'
import type { lessonO16 } from '../content/o16-cermin-lengkung.js'
import { angka } from '../lib/angka-tampil.js'
import { jenisSinarIstimewa, pantulIdeal, tinggiIstimewa, type SinarIstimewa } from '../lib/cermin-ideal.js'
import { KenopGeser } from './alat/KenopGeser.js'

/**
 * Peraga #32 (O16 ⊕ O17) "Berkas Sejajar ke Cermin Cekung" (F14 ideal).
 *   Tahap 1: tebak → kenop R (21–59 cm, ganjil: R = 40 cm milik L2 tak
 *     tercapai) → berkas sejajar 9 sinar berkumpul di F = R/2; normal di
 *     titik kena sinar teratas selalu menuju C.
 *   Tahap 2: R = 30 cm (angka disembunyikan), lilin di 4 posisi; kipas sinar
 *     dari ujung nyala; kenop "pilih sinar" (titik kena di cermin). Sinar
 *     yang arah pantulnya bisa diramal menyala dan diberi nama.
 * Selesai: ketiga sinar istimewa ditemukan DAN lilin pernah di ≥ 2 posisi.
 */
type Teks = (typeof lessonO16)['peraga'] | (typeof lessonO16En)['peraga']

const R2 = 30
const LILIN = [40, 45, 55, 70] as const
const H = 3
const BUKAAN = 10

export function PeragaCerminLengkung({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [R, setR] = useState(51)
  const [diubah, setDiubah] = useState(false)
  const [tahap2, setTahap2] = useState(false)
  const [iLilin, setILilin] = useState(1)
  const [lilinDicoba, setLilinDicoba] = useState<ReadonlySet<number>>(new Set([1]))
  const [yPilih, setYPilih] = useState(6)
  const [ditemukan, setDitemukan] = useState<ReadonlySet<SinarIstimewa>>(new Set())
  const [selesai, setSelesai] = useState(false)

  const s = LILIN[iLilin]!
  const jenis = tahap2 ? jenisSinarIstimewa(R2, s, H, yPilih) : null

  const cekSelesai = (d: ReadonlySet<SinarIstimewa>, l: ReadonlySet<number>) => {
    if (!selesai && d.has('sejajar') && d.has('fokus') && d.has('pusat') && l.size >= 2) {
      setSelesai(true)
      onDicoba()
    }
  }
  const pilihSinar = (y: number) => {
    // Kenop melompat ke sinar istimewa terdekat bila cukup dekat (sasaran 44 px tidak mungkin di garis tipis).
    const dekat = (['sejajar', 'fokus', 'pusat', 'puncak'] as const).map((j) => ({ j, y: tinggiIstimewa(R2, s, H, j) })).find((c) => Math.abs(c.y - y) <= 0.35)
    const yBaru = dekat ? dekat.y : y
    setYPilih(yBaru)
    const j = jenisSinarIstimewa(R2, s, H, yBaru)
    if (j && !ditemukan.has(j)) {
      const d = new Set(ditemukan).add(j)
      setDitemukan(d)
      cekSelesai(d, lilinDicoba)
    }
  }
  const pilihLilin = (i: number) => {
    setILilin(i)
    const l = new Set(lilinDicoba).add(i)
    setLilinDicoba(l)
    cekSelesai(ditemukan, l)
  }

  const tepat = tebakan === 'kumpul-depan'
  const tombol = (aktif: boolean) =>
    `min-h-11 min-w-11 rounded-full border-2 px-3 py-1.5 text-sm font-medium ${aktif ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'}`

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !tahap2 ? (
          <KenopGeser
            label={teks.labelR}
            nilaiTeks={diubah ? teks.penggaris.replace('{R}', angka(R, lang, 0)).replace('{f}', angka(R / 2, lang, 1)) : ''}
            min={21}
            max={59}
            step={2}
            nilai={R}
            onUbah={(v) => { setR(v); setDiubah(true) }}
            nonaktif={tebakan === null}
            dataAttr="jari-jari"
          />
        ) : (
          <div className="space-y-2">
            <div>
              <div className="mb-1 text-sm font-medium text-slate-800 dark:text-slate-200">{teks.labelLilin}</div>
              <div className="flex flex-wrap items-center gap-2" role="group">
                <span className="text-xs text-slate-500 dark:text-slate-400">{teks.lilinDekat}</span>
                {LILIN.map((_, i) => (
                  <button key={i} type="button" data-lilin={i} aria-pressed={iLilin === i} aria-label={`${teks.labelLilin} ${i + 1}`} onClick={() => pilihLilin(i)} className={tombol(iLilin === i)}>
                    {i + 1}
                  </button>
                ))}
                <span className="text-xs text-slate-500 dark:text-slate-400">{teks.lilinJauh}</span>
              </div>
            </div>
            <KenopGeser label={teks.labelPilihSinar} nilaiTeks={jenis ? '★' : ''} min={-BUKAAN} max={BUKAAN} step={0.05} nilai={yPilih} onUbah={pilihSinar} dataAttr="pilih-sinar" />
          </div>
        )
      }
      hasil={
        diubah && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-700 dark:text-slate-300">{teks.normalKeC}</p>
            {!tahap2 ? (
              <button type="button" data-ke-tahap-2 onClick={() => setTahap2(true)} className="min-h-11 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700">
                {teks.tahap2}
              </button>
            ) : (
              <>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.tahap2}</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
                <p data-jenis-sinar={jenis ?? 'biasa'} className={`rounded px-2 py-1 text-sm ${jenis ? 'bg-amber-50 font-semibold text-amber-900 dark:bg-amber-900/20 dark:text-amber-200' : 'text-slate-600 dark:text-slate-400'}`}>
                  {jenis ? teks.namaSinar[jenis] : teks.sinarBiasa}
                </p>
                <ul className="text-sm text-slate-700 dark:text-slate-300" data-ditemukan={[...ditemukan].sort().join(',')}>
                  <li className="font-medium">{teks.ditemukan}</li>
                  {(['sejajar', 'fokus', 'pusat', 'puncak'] as const).filter((j) => ditemukan.has(j)).map((j) => (
                    <li key={j}>✓ {teks.namaSinar[j]}</li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500 dark:text-slate-400" data-lilin-dicoba={lilinDicoba.size}>
                  {teks.lilinDicoba} {lilinDicoba.size}
                </p>
              </>
            )}
          </div>
        ) : undefined
      }
    >
      {tahap2 ? (
        <GambarLilin teks={teks} s={s} yPilih={yPilih} jenis={jenis} />
      ) : (
        <GambarBerkas teks={teks} R={R} tampakF={diubah && tebakan !== null} />
      )}
      <p className="sr-only" aria-live="polite">
        {tahap2 ? `${teks.ringkasan.terpilih} ${jenis ? teks.namaSinar[jenis] : teks.sinarBiasa}` : `${teks.ringkasan.R} ${angka(R, lang, 0)} cm`}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

/** Busur cermin cekung (pusat C di x = −R, menghadap kiri) setinggi ±a. */
function busur(ke: (x: number, y: number) => { x: number; y: number }, R: number, a: number) {
  const xa = -R + Math.sqrt(R * R - a * a)
  const p = ke(xa, a)
  const q = ke(xa, -a)
  return `M ${p.x} ${p.y} A ${R} ${R} 0 0 1 ${q.x} ${q.y}`
}
const xBusur = (R: number, y: number) => -R + Math.sqrt(R * R - y * y)

function GambarBerkas({ teks, R, tampakF }: { readonly teks: Teks; readonly R: number; readonly tampakF: boolean }) {
  const X0 = -66
  const X1 = 4
  const Y = 16
  const ke = (x: number, y: number) => ({ x: x - X0, y: Y - y })
  const w = X1 - X0
  const t = w / 300
  const a = 12
  const ys = [-10, -7.5, -5, -2.5, 0, 2.5, 5, 7.5, 10]
  const c = ke(-R, 0)
  const F = ke(-R / 2, 0)
  const yAtas = ys[ys.length - 1]!
  const hAtas = ke(xBusur(R, yAtas), yAtas)
  return (
    <svg role="img" aria-label={teks.labelGambar} viewBox={`0 0 ${w} ${2 * Y}`} className="h-auto w-full select-none rounded-md bg-slate-950" data-gambar-cermin-lengkung data-jari-jari-r={R}>
      <line x1={0} y1={Y} x2={w} y2={Y} stroke="#475569" strokeWidth={t * 0.6} strokeDasharray={`${t * 4} ${t * 3}`} />
      {ys.map((y) => {
        const xh = xBusur(R, y)
        const a1 = ke(X0, y)
        const b = ke(xh, y)
        const out = pantulIdeal(R, y, 0)
        const e = ke(X0, y + out * (X0 - xh) * -1)
        return (
          <g key={y}>
            <line x1={a1.x} y1={a1.y} x2={b.x} y2={b.y} stroke="#fbbf24" strokeWidth={t * 1.1} strokeOpacity={0.8} />
            <line x1={b.x} y1={b.y} x2={e.x} y2={e.y} stroke="#fbbf24" strokeWidth={t * 1.1} strokeOpacity={0.55} />
          </g>
        )
      })}
      <line x1={hAtas.x} y1={hAtas.y} x2={c.x} y2={c.y} stroke="#a5b4fc" strokeWidth={t} strokeDasharray={`${t * 3} ${t * 2}`} data-normal />
      <path d={busur(ke, R, a)} fill="none" stroke="#e2e8f0" strokeWidth={t * 2.4} strokeLinecap="round" data-elemen="cermin-cekung" />
      <circle cx={c.x} cy={c.y} r={t * 2.5} fill="#94a3b8" />
      <text x={c.x} y={c.y + t * 12} textAnchor="middle" fontSize={t * 10} fill="#cbd5e1">{teks.labelC}</text>
      {tampakF && (
        <g data-titik-f>
          <circle cx={F.x} cy={F.y} r={t * 2.8} fill="#f472b6" />
          <text x={F.x} y={F.y + t * 12} textAnchor="middle" fontSize={t * 10} fill="#f9a8d4">{teks.labelF}</text>
        </g>
      )}
    </svg>
  )
}

function GambarLilin({ teks, s, yPilih, jenis }: { readonly teks: Teks; readonly s: number; readonly yPilih: number; readonly jenis: SinarIstimewa | null }) {
  const R = R2
  const X0 = -76
  const X1 = 4
  const Y = 14
  const ke = (x: number, y: number) => ({ x: x - X0, y: Y - y })
  const w = X1 - X0
  const t = w / 300
  const a = BUKAAN + 1
  const sinar = (y: number, warna: string, tebal: number, op: number, data?: string) => {
    const xh = xBusur(R, y)
    const u = (y - H) / s
    const out = pantulIdeal(R, y, u)
    const p0 = ke(-s, H)
    const p1 = ke(xh, y)
    const p2 = ke(X0, y + out * (xh - X0))
    return (
      <g key={`${y}-${data ?? ''}`} {...(data ? { 'data-sinar-pilih': data } : {})}>
        <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={warna} strokeWidth={t * tebal} strokeOpacity={op} />
        <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={warna} strokeWidth={t * tebal} strokeOpacity={op * 0.85} />
      </g>
    )
  }
  const kipas = Array.from({ length: 41 }, (_, i) => -BUKAAN + (i * 2 * BUKAAN) / 40)
  const c = ke(-R, 0)
  const F = ke(-R / 2, 0)
  const nyala = ke(-s, H)
  const kaki = ke(-s, 0)
  const hPilih = ke(xBusur(R, yPilih), yPilih)
  return (
    <svg role="img" aria-label={teks.labelGambar} viewBox={`0 0 ${w} ${2 * Y}`} className="h-auto w-full select-none rounded-md bg-slate-950" data-gambar-lilin data-s={s}>
      <line x1={0} y1={Y} x2={w} y2={Y} stroke="#475569" strokeWidth={t * 0.6} strokeDasharray={`${t * 4} ${t * 3}`} />
      {kipas.map((y) => sinar(y, '#fbbf24', 0.6, 0.22))}
      {jenis === 'pusat' && <line x1={hPilih.x} y1={hPilih.y} x2={c.x} y2={c.y} stroke="#a5b4fc" strokeWidth={t} strokeDasharray={`${t * 3} ${t * 2}`} data-normal />}
      {sinar(yPilih, jenis ? '#22d3ee' : '#f8fafc', 1.8, 1, jenis ?? 'biasa')}
      <path d={busur(ke, R, a)} fill="none" stroke="#e2e8f0" strokeWidth={t * 2.4} strokeLinecap="round" data-elemen="cermin-cekung" />
      <rect x={kaki.x - t * 3} y={nyala.y + t * 4} width={t * 6} height={kaki.y - nyala.y - t * 4} fill="#fef3c7" />
      <ellipse cx={nyala.x} cy={nyala.y} rx={t * 3} ry={t * 5} fill="#f97316" />
      <circle cx={c.x} cy={c.y} r={t * 2.5} fill="#94a3b8" />
      <text x={c.x} y={c.y + t * 12} textAnchor="middle" fontSize={t * 10} fill="#cbd5e1">{teks.labelC}</text>
      <circle cx={F.x} cy={F.y} r={t * 2.5} fill="#f472b6" data-titik-f />
      <text x={F.x} y={F.y + t * 12} textAnchor="middle" fontSize={t * 10} fill="#f9a8d4">{teks.labelF}</text>
    </svg>
  )
}
