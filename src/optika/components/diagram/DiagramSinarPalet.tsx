import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import {
  adalahLensa, bayanganKunci, fBertanda, geometriSinar, paletUntuk, periksaSinar,
  type KodeSalahSinar, type Keluar, type Masuk, type P2, type SifatBayangan, type SinarSiswa, type SpekDiagram, type VonisSinar, type Wilayah,
} from '../../lib/diagram-sinar.js'

/**
 * Instrumen diagram sinar kelas A (M12, 05 §2.5), generik untuk palet
 * aturan produksi lensa dan cermin lengkung. Dipasang lewat slot `khusus`
 * LatihanBergerbang. Pelajar tidak menggambar: ia memilih "sinar datang"
 * dan "sinar keluar" dari palet tertutup (termasuk pengecoh), mesin
 * menggambar garisnya apa adanya, termasuk akibat pilihan yang salah.
 *
 * Semua kalimat berasal dari konten (`teks` bersama + `umpanBalik` per
 * soal). Urutan cari pesan salah: id miskonsepsi → `kode.dimensi` /
 * `wilayah-salah.<wilayah dipilih>` → kode.
 */
export interface TeksDiagramSinar {
  readonly masuk: Readonly<Record<Masuk, string>>
  readonly keluar: Readonly<Record<Keluar, string>>
  readonly wilayah: Readonly<Record<Wilayah, string>>
  readonly sifat: {
    readonly jenis: { readonly nyata: string; readonly maya: string }
    readonly tegak: { readonly tegak: string; readonly terbalik: string }
    readonly ukuran: { readonly diperbesar: string; readonly sama: string; readonly diperkecil: string }
  }
  readonly label: {
    readonly sinarDatang: string
    readonly sinarKeluar: string
    readonly perpanjangan: string
    readonly pasang: string
    readonly hapus: string
    readonly sinarmu: string
    readonly belumAda: string
    readonly penuh: string
    readonly wilayah: string
    readonly sifat: string
    readonly periksa: string
    readonly tepat: string
    readonly gambar: string
    readonly benda: string
    readonly bayangan: string
    readonly sinar: string
    readonly titikF: string
    readonly titikFAksen: string
    readonly titik2F: string
    readonly titik2FAksen: string
    readonly titikC: string
  }
  readonly kode: Readonly<Record<KodeSalahSinar, string>>
  readonly pesanMiskonsepsi: Readonly<Record<string, string>>
}

export interface DiagramSinarPaletProps {
  readonly spek: SpekDiagram
  readonly teks: TeksDiagramSinar
  readonly prompt: string
  /** Pesan khusus soal, kunci: id miskonsepsi, `kode.dimensi`, atau kode. */
  readonly umpanBalik?: Readonly<Record<string, string>>
  readonly onSelesai: () => void
  readonly lang?: Lang
  /** id untuk data-attribute (Playwright). */
  readonly id: string
}

const WARNA = ['#f59e0b', '#38bdf8', '#e879f9'] as const

export function DiagramSinarPalet({ spek, teks, prompt, umpanBalik, onSelesai, lang = 'id', id }: DiagramSinarPaletProps) {
  const [sinar, setSinar] = useState<readonly SinarSiswa[]>([])
  const [masuk, setMasuk] = useState<Masuk | null>(null)
  const [keluar, setKeluar] = useState<Keluar | null>(null)
  const [perpanjangan, setPerpanjangan] = useState(false)
  const [wilayah, setWilayah] = useState<Wilayah | null>(null)
  const [sifat, setSifat] = useState<Partial<SifatBayangan>>({})
  const [vonis, setVonis] = useState<VonisSinar | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.status === 'benar'
  const palet = paletUntuk(spek.elemen)
  const maks = 3
  const nilaiWilayah = spek.nilai.includes('wilayah')
  const nilaiSifat = spek.nilai.includes('sifat')

  const pasang = () => {
    if (masuk === null || keluar === null || sinar.length >= maks) return
    setSinar((s) => [...s, { masuk, keluar, perpanjanganMaya: perpanjangan }])
    setMasuk(null)
    setKeluar(null)
    setPerpanjangan(false)
    setVonis(null)
  }

  const periksa = () => {
    const v = periksaSinar(spek, sinar, wilayah, sifat)
    setVonis(v)
    setPercobaan((p) => p + 1)
    if (v.status === 'benar') onSelesai()
  }

  const pesan = (v: VonisSinar): string => {
    if (v.status === 'benar') return teks.label.tepat
    const kunci = [v.miskonsepsi, v.dimensiSifat ? `${v.kode}.${v.dimensiSifat}` : undefined, v.kode === 'wilayah-salah' && wilayah ? `${v.kode}.${wilayah}` : undefined, v.kode].filter((k): k is string => k !== undefined)
    for (const k of kunci) {
      const p = umpanBalik?.[k] ?? (k.startsWith('mis.') ? teks.pesanMiskonsepsi[k] : undefined)
      if (p) return p
    }
    return teks.kode[v.kode]
  }

  const chip = (aktif: boolean) =>
    `min-h-11 rounded-full border-2 px-3 py-1.5 text-left text-sm font-medium transition-colors disabled:opacity-40 ${
      aktif ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
    }`
  const judulKecil = 'mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div data-diagram-sinar={id} data-status={benar ? 'benar' : 'belum'} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <GambarDiagram spek={spek} sinar={sinar} teks={teks} benar={benar} perSinar={vonis?.perSinar} />

      {!benar && (
        <div className="space-y-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
          <div>
            <div className={judulKecil}>{teks.label.sinarDatang}</div>
            <div className="flex flex-wrap gap-2">
              {palet.masuk.map((m) => (
                <button key={m} type="button" data-masuk={m} aria-pressed={masuk === m} disabled={sinar.length >= maks} onClick={() => setMasuk(m)} className={chip(masuk === m)}>
                  {teks.masuk[m]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className={judulKecil}>{teks.label.sinarKeluar}</div>
            <div className="flex flex-wrap gap-2">
              {palet.keluar.map((k) => (
                <button key={k} type="button" data-keluar={k} aria-pressed={keluar === k} disabled={sinar.length >= maks} onClick={() => setKeluar(k)} className={chip(keluar === k)}>
                  {teks.keluar[k]}
                </button>
              ))}
            </div>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-slate-800 dark:text-slate-200">
            <input type="checkbox" data-perpanjangan checked={perpanjangan} onChange={(e) => setPerpanjangan(e.target.checked)} className="h-5 w-5 accent-indigo-600" />
            {teks.label.perpanjangan}
          </label>
          <button type="button" data-pasang disabled={masuk === null || keluar === null || sinar.length >= maks} onClick={pasang} className="min-h-11 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
            {sinar.length >= maks ? teks.label.penuh : teks.label.pasang}
          </button>
        </div>
      )}

      <div>
        <div className={judulKecil}>{teks.label.sinarmu}</div>
        {sinar.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">{teks.label.belumAda}</p>
        ) : (
          <ul className="space-y-1.5">
            {sinar.map((r, i) => {
              const tanda = vonis ? (vonis.perSinar[i] ? '✓' : '✗') : null
              return (
                <li key={i} data-sinar-siswa={i} className="flex items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
                  <span aria-hidden="true" className="inline-block h-1 w-6 shrink-0 rounded" style={{ background: WARNA[i % WARNA.length] }} />
                  <span className="flex-1">
                    {teks.label.sinar} {i + 1}: {teks.masuk[r.masuk]} → {teks.keluar[r.keluar]}
                    {r.perpanjanganMaya ? ` (- - -)` : ''}
                    {tanda && <span className={`ml-1 font-semibold ${tanda === '✓' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>{tanda}</span>}
                  </span>
                  {!benar && (
                    <button type="button" data-hapus-sinar={i} aria-label={`${teks.label.hapus} ${teks.label.sinar} ${i + 1}`} onClick={() => { setSinar((s) => s.filter((_, k) => k !== i)); setVonis(null) }} className="h-11 w-11 shrink-0 rounded-full text-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                      ×
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {nilaiWilayah && (
        <div>
          <div className={judulKecil}>{teks.label.wilayah}</div>
          <div className="flex flex-wrap gap-2">
            {(spek.pilihanWilayah ?? []).map((w) => (
              <button key={w} type="button" data-wilayah={w} aria-pressed={wilayah === w} disabled={benar} onClick={() => { setWilayah(w); setVonis(null) }} className={chip(wilayah === w)}>
                {teks.wilayah[w]}
              </button>
            ))}
          </div>
        </div>
      )}

      {nilaiSifat && (
        <div>
          <div className={judulKecil}>{teks.label.sifat}</div>
          <div className="space-y-2">
            {(['jenis', 'tegak', 'ukuran'] as const).map((d) => (
              <div key={d} className="flex flex-wrap gap-2" role="group">
                {(Object.keys(teks.sifat[d]) as (keyof TeksDiagramSinar['sifat'][typeof d])[]).map((nilai) => (
                  <button
                    key={nilai}
                    type="button"
                    data-sifat={`${d}:${nilai}`}
                    aria-pressed={sifat[d] === nilai}
                    disabled={benar}
                    onClick={() => { setSifat((s) => ({ ...s, [d]: nilai })); setVonis(null) }}
                    className={chip(sifat[d] === nilai)}
                  >
                    {(teks.sifat[d] as Readonly<Record<string, string>>)[nilai]}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {!benar && (
        <button type="button" data-periksa-diagram disabled={sinar.length === 0} onClick={periksa} className="min-h-11 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
          {teks.label.periksa}
        </button>
      )}

      {vonis !== null && (
        <div
          role={benar ? 'status' : 'alert'}
          data-vonis-kode={vonis.status === 'benar' ? 'benar' : vonis.kode}
          className={
            benar
              ? 'rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
          }
        >
          {vonis.status === 'salah' && vonis.indeks !== undefined && (
            <span className="font-semibold">
              {teks.label.sinar} {vonis.indeks + 1}:{' '}
            </span>
          )}
          {pesan(vonis)}
          <span className="ml-1 text-xs opacity-80">
            ({percobaan} {lang === 'id' ? 'percobaan' : percobaan === 1 ? 'attempt' : 'attempts'})
          </span>
        </div>
      )}
    </div>
  )
}

/** Gambar diagram: sumbu, elemen, titik khas, benda, sinar pelajar, bayangan (setelah benar). */
export function GambarDiagram({
  spek,
  sinar,
  teks,
  benar,
  perSinar,
}: {
  readonly spek: SpekDiagram
  readonly sinar: readonly SinarSiswa[]
  readonly teks: TeksDiagramSinar
  readonly benar: boolean
  readonly perSinar?: readonly boolean[] | undefined
}) {
  const lensa = adalahLensa(spek.elemen)
  const af = Math.abs(spek.f)
  const s = Math.abs(spek.jarakBenda)
  const kunci = bayanganKunci(spek)
  const h = spek.tinggiBenda
  const xKiri = -Math.max(s, 2 * af) * 1.15 - 2
  const xKanan = lensa ? Math.max(2 * af, Number.isFinite(kunci.xRuang) && kunci.xRuang > 0 ? Math.min(kunci.xRuang, 6 * af) : 0) * 1.15 + 2 : Math.max(af * 1.3, 4)
  const x0 = xKiri
  const x1 = xKanan
  const tinggiBenda = Math.max(h, Math.min(Math.abs(kunci.m * h), 3.2 * h))
  const tinggiMaks = Math.max(tinggiBenda * 1.35, (x1 - x0) * 0.21)
  const y0 = -tinggiMaks
  const y1 = tinggiMaks
  const lebar = x1 - x0
  const tinggi = y1 - y0
  const ke = (p: P2): P2 => ({ x: p.x - x0, y: y1 - p.y })
  const tebal = lebar / 260
  const panjang = lebar * 3
  const sumbuY = ke({ x: 0, y: 0 }).y
  const fs = lebar / 30
  const elemenH = Math.min(tinggiMaks * 0.9, Math.max(tinggiBenda * 1.15, tinggiMaks * 0.6))
  const titikKhas: { x: number; label: string }[] = lensa
    ? [
        { x: -af, label: teks.label.titikF },
        { x: -2 * af, label: teks.label.titik2F },
        { x: af, label: teks.label.titikFAksen },
        { x: 2 * af, label: teks.label.titik2FAksen },
      ]
    : [
        { x: fBertanda(spek) > 0 ? -af : af, label: teks.label.titikF },
        { x: fBertanda(spek) > 0 ? -2 * af : 2 * af, label: teks.label.titikC },
      ]

  const panah = (x: number, tinggiPanah: number, putus: boolean, warna: string, data: string) => {
    const a = ke({ x, y: 0 })
    const b = ke({ x, y: tinggiPanah })
    const arah = Math.sign(tinggiPanah) || 1
    const kepala = Math.min(Math.abs(tinggiPanah) * 0.3, lebar / 40)
    return (
      <g data-panah={data}>
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={warna} strokeWidth={tebal * 2} strokeDasharray={putus ? `${tebal * 4} ${tebal * 3}` : undefined} />
        <polygon points={`${b.x},${b.y} ${b.x - kepala * 0.6},${b.y + arah * kepala} ${b.x + kepala * 0.6},${b.y + arah * kepala}`} fill={warna} />
      </g>
    )
  }

  const p0 = ke({ x: 0, y: elemenH })
  const p1 = ke({ x: 0, y: -elemenH })
  const ujungPanah = lebar / 45

  return (
    <svg role="img" aria-label={teks.label.gambar} viewBox={`0 0 ${lebar} ${tinggi}`} className="h-auto w-full rounded-md bg-slate-900" data-gambar-diagram>
      <line x1={0} y1={sumbuY} x2={lebar} y2={sumbuY} stroke="#64748b" strokeWidth={tebal * 0.8} />
      {lensa ? (
        <g data-elemen-diagram={spek.elemen}>
          <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#7dd3fc" strokeWidth={tebal * 2.2} />
          {spek.elemen === 'lensa-cembung' ? (
            <>
              <polyline points={`${p0.x - ujungPanah},${p0.y + ujungPanah} ${p0.x},${p0.y} ${p0.x + ujungPanah},${p0.y + ujungPanah}`} fill="none" stroke="#7dd3fc" strokeWidth={tebal * 2} />
              <polyline points={`${p1.x - ujungPanah},${p1.y - ujungPanah} ${p1.x},${p1.y} ${p1.x + ujungPanah},${p1.y - ujungPanah}`} fill="none" stroke="#7dd3fc" strokeWidth={tebal * 2} />
            </>
          ) : (
            <>
              <polyline points={`${p0.x - ujungPanah},${p0.y - ujungPanah} ${p0.x},${p0.y} ${p0.x + ujungPanah},${p0.y - ujungPanah}`} fill="none" stroke="#7dd3fc" strokeWidth={tebal * 2} />
              <polyline points={`${p1.x - ujungPanah},${p1.y + ujungPanah} ${p1.x},${p1.y} ${p1.x + ujungPanah},${p1.y + ujungPanah}`} fill="none" stroke="#7dd3fc" strokeWidth={tebal * 2} />
            </>
          )}
        </g>
      ) : (
        <path
          data-elemen-diagram={spek.elemen}
          d={`M ${p0.x + (fBertanda(spek) > 0 ? ujungPanah : -ujungPanah)} ${p0.y} Q ${p0.x - (fBertanda(spek) > 0 ? ujungPanah : -ujungPanah)} ${sumbuY} ${p1.x + (fBertanda(spek) > 0 ? ujungPanah : -ujungPanah)} ${p1.y}`}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={tebal * 2.5}
        />
      )}
      {titikKhas.map((t) => {
        const p = ke({ x: t.x, y: 0 })
        return (
          <g key={t.label}>
            <circle cx={p.x} cy={p.y} r={tebal * 2} fill="#cbd5e1" />
            <text x={p.x} y={p.y + fs * 1.3} textAnchor="middle" fontSize={fs} fill="#cbd5e1">
              {t.label}
            </text>
          </g>
        )
      })}
      {panah(-s, h, false, '#f1f5f9', 'benda')}
      <text x={ke({ x: -s, y: 0 }).x} y={ke({ x: -s, y: h }).y - fs * 0.5} textAnchor="middle" fontSize={fs * 0.9} fill="#f1f5f9">
        {teks.label.benda}
      </text>
      {sinar.map((r, i) => {
        const g = geometriSinar(spek, r)
        const warna = WARNA[i % WARNA.length]!
        const a = ke(g.datang[0])
        const b = ke(g.datang[1])
        const c = ke({ x: g.pergiDari.x + g.pergiArah.x * panjang, y: g.pergiDari.y + g.pergiArah.y * panjang })
        const d = ke({ x: g.pergiDari.x - g.pergiArah.x * panjang, y: g.pergiDari.y - g.pergiArah.y * panjang })
        const salah = perSinar?.[i] === false
        return (
          <g key={i} data-sinar-gambar={i} opacity={salah ? 0.75 : 1}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={warna} strokeWidth={tebal * 1.4} data-garis="nyata" />
            <line x1={b.x} y1={b.y} x2={c.x} y2={c.y} stroke={warna} strokeWidth={tebal * 1.4} data-garis="nyata" />
            {r.perpanjanganMaya && <line x1={b.x} y1={b.y} x2={d.x} y2={d.y} stroke={warna} strokeOpacity={0.8} strokeWidth={tebal} strokeDasharray={`${tebal * 4} ${tebal * 3}`} data-garis="maya" />}
          </g>
        )
      })}
      {benar && Number.isFinite(kunci.xRuang) && panah(kunci.xRuang, kunci.m * h, kunci.sifat.jenis === 'maya', '#a7f3d0', 'bayangan')}
      {benar && Number.isFinite(kunci.xRuang) && (
        <text x={ke({ x: kunci.xRuang, y: 0 }).x} y={ke({ x: kunci.xRuang, y: kunci.m * h }).y + (kunci.m > 0 ? -fs * 0.5 : fs * 1.2)} textAnchor="middle" fontSize={fs * 0.9} fill="#a7f3d0">
          {teks.label.bayangan}
        </text>
      )}
    </svg>
  )
}
