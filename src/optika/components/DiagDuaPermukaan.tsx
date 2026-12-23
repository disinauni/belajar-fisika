import { useState } from 'react'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO32En } from '../content/en/o32-lensa-dua-belokan.js'
import type { lessonO32 } from '../content/o32-lensa-dua-belokan.js'
import {
  jalurDuaPermukaan, periksaDuaPermukaan, poligonBikonveks, pusatKelengkungan,
  type ArahNormal, type Belokan, type PilihanDuaPermukaan, type VonisDuaPermukaan,
} from '../lib/lensa-dua-permukaan.js'
import { titik, type Titik } from '../lib/sinar.js'

/**
 * Instrumen #22 L1 (DIAG `SINAR-BIAS` dua permukaan, G1): pasang normal di
 * kedua permukaan lengkung, lalu pilih belokan di masing-masing. Mesin
 * menggambar akibat setiap pilihan (Snell untuk kandidat fisis; kandidat
 * lawannya dicerminkan), dinilai eksak per dimensi.
 */
type Teks = (typeof lessonO32)['peraga']['khusus']['diag-dua-permukaan'] | (typeof lessonO32En)['peraga']['khusus']['diag-dua-permukaan']

const BENTUK = { R: 8, h: 5 }
const Y_SINAR = 3
const X0 = -14
const X1 = 16
const Y0 = -7
const Y1 = 7
const NORMAL: readonly ArahNormal[] = ['mendatar', 'ke-pusat', 'tegak']
const BELOK: readonly Belokan[] = ['mendekati-normal', 'menjauhi-normal', 'lurus', 'tidak-ada']

export function DiagDuaPermukaan({ teks, onSelesai, lang = 'id' }: { readonly teks: Teks; readonly onSelesai: () => void; readonly lang?: Lang }) {
  const [p, setP] = useState<PilihanDuaPermukaan>({ normal1: null, normal2: null, belok1: null, belok2: null })
  const [vonis, setVonis] = useState<VonisDuaPermukaan | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.status === 'benar'

  const ubah = (k: keyof PilihanDuaPermukaan, v: string) => {
    setP((s) => ({ ...s, [k]: v }))
    setVonis(null)
  }
  const periksa = () => {
    const v = periksaDuaPermukaan(p)
    setVonis(v)
    setPercobaan((n) => n + 1)
    if (v.status === 'benar') onSelesai()
  }

  const chip = (aktif: boolean) =>
    `min-h-11 rounded-full border-2 px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-40 ${
      aktif ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
    }`
  const kecil = 'mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400'

  const kelompok = (i: 1 | 2) => {
    const kn = i === 1 ? 'normal1' : 'normal2'
    const kb = i === 1 ? 'belok1' : 'belok2'
    return (
      <fieldset key={i} data-permukaan={i} className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
        <legend className="px-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{i === 1 ? teks.permukaan1 : teks.permukaan2}</legend>
        <div>
          <div className={kecil}>{teks.labelNormal}</div>
          <div className="flex flex-wrap gap-2">
            {NORMAL.map((n) => (
              <button key={n} type="button" data-normal={`${i}:${n}`} aria-pressed={p[kn] === n} disabled={benar} onClick={() => ubah(kn, n)} className={chip(p[kn] === n)}>
                {teks.normal[n]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className={kecil}>{teks.labelBelok}</div>
          <div className="flex flex-wrap gap-2">
            {BELOK.map((b) => (
              <button key={b} type="button" data-belok={`${i}:${b}`} aria-pressed={p[kb] === b} disabled={benar} onClick={() => ubah(kb, b)} className={chip(p[kb] === b)}>
                {teks.belok[b]}
              </button>
            ))}
          </div>
        </div>
      </fieldset>
    )
  }

  return (
    <div data-diag-dua-permukaan data-status={benar ? 'benar' : 'belum'} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <Gambar p={p} judul={teks.judulGambar} />
      <div className="grid gap-3 sm:grid-cols-2">
        {kelompok(1)}
        {kelompok(2)}
      </div>
      {!benar && (
        <button type="button" data-periksa-dua onClick={periksa} className="min-h-11 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700">
          {teks.periksa}
        </button>
      )}
      {vonis && (
        <div
          role={benar ? 'status' : 'alert'}
          data-vonis-kode={vonis.status === 'benar' ? 'benar' : vonis.kode}
          className={
            benar
              ? 'rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
          }
        >
          {vonis.status === 'benar' ? teks.tepat : teks.pesan[vonis.kode]}
          <span className="ml-1 text-xs opacity-80">
            ({percobaan} {lang === 'id' ? 'percobaan' : percobaan === 1 ? 'attempt' : 'attempts'})
          </span>
        </div>
      )}
    </div>
  )
}

function Gambar({ p, judul }: { readonly p: PilihanDuaPermukaan; readonly judul: string }) {
  const ke = (q: Titik) => ({ x: q.x - X0, y: Y1 - q.y })
  const poli = poligonBikonveks(BENTUK, 0, 48)
  const { depan, belakang } = pusatKelengkungan(BENTUK)
  const jalurBenar = jalurDuaPermukaan(BENTUK, Y_SINAR, 1.5, 'mendekati-normal', 'menjauhi-normal', X0)
  const jalur = p.belok1 ? jalurDuaPermukaan(BENTUK, Y_SINAR, 1.5, p.belok1, p.belok2, X0) : null
  const p1 = jalurBenar.p1
  const p2 = jalur ? jalur.p2 : jalurBenar.p2
  const tebal = 0.12

  const garisNormal = (q: Titik, pusat: Titik, pilihan: ArahNormal | null, nama: string) => {
    if (!pilihan) return null
    const arah = pilihan === 'mendatar' ? titik(1, 0) : pilihan === 'tegak' ? titik(0, 1) : (() => {
      const dx = pusat.x - q.x
      const dy = pusat.y - q.y
      const l = Math.hypot(dx, dy)
      return titik(dx / l, dy / l)
    })()
    const a = ke(titik(q.x - arah.x * 3.2, q.y - arah.y * 3.2))
    const b = ke(titik(q.x + arah.x * 3.2, q.y + arah.y * 3.2))
    return <line data-garis-normal={nama} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#cbd5e1" strokeWidth={tebal * 0.8} strokeDasharray="0.4 0.3" />
  }

  const ruas: Titik[] = jalur ? [...jalur.titik] : [titik(X0, Y_SINAR), p1]
  if (jalur?.arahAkhir && jalur.p2) ruas.push(titik(jalur.p2.x + jalur.arahAkhir.x * 30, jalur.p2.y + jalur.arahAkhir.y * 30))
  const titikSvg = ruas.map(ke)

  return (
    <svg role="img" aria-label={judul} viewBox={`0 0 ${X1 - X0} ${Y1 - Y0}`} className="h-auto w-full rounded-md bg-slate-900" data-gambar-dua>
      <line x1={0} y1={ke(titik(0, 0)).y} x2={X1 - X0} y2={ke(titik(0, 0)).y} stroke="#475569" strokeWidth={tebal * 0.6} strokeDasharray="0.6 0.4" />
      <polygon points={poli.map((q) => `${ke(q).x},${ke(q).y}`).join(' ')} fill="#a5f3fc" fillOpacity={0.3} stroke="#e0f2fe" strokeWidth={tebal * 0.8} />
      {garisNormal(p1, depan, p.normal1, '1')}
      {p2 && garisNormal(p2, belakang, p.normal2, '2')}
      <polyline points={titikSvg.map((q) => `${q.x},${q.y}`).join(' ')} fill="none" stroke="#f59e0b" strokeWidth={tebal * 1.3} strokeLinejoin="round" />
      <circle cx={ke(p1).x} cy={ke(p1).y} r={0.22} fill="#f8fafc" />
      {p2 && <circle cx={ke(p2).x} cy={ke(p2).y} r={0.22} fill="#f8fafc" />}
    </svg>
  )
}
