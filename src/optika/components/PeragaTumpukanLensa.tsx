import { useMemo, useState, type ReactNode } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO38En } from '../content/en/o38-kekuatan-lensa.js'
import type { lessonO38 } from '../content/o38-kekuatan-lensa.js'
import { berkasSejajar, titik, type Elemen, type Titik } from '../lib/sinar.js'
import { fokusSusunan, kekuatanSusunan, kunciSusunan, STOK, type Susunan } from '../lib/tumpukan-lensa.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #26 (O38′) "Tumpukan Lensa": rak berisi tiga lensa A (cembung,
 * fokus 50 cm) dan satu lensa B (cekung), label tanpa dioptri. Lensa yang
 * ditumpuk dianggap bersentuhan; mesin memakai satu lensa tipis berkekuatan
 * jumlahnya (F5b). Tabel f (m) ↔ 1/f terisi sendiri per susunan baru.
 * Tantangan: berkas keluar sejajar padahal dudukan berisi (A + B).
 * Selesai: ≥ 3 susunan berbeda DAN tantangan tercapai.
 */
type Teks = (typeof lessonO38)['peraga'] | (typeof lessonO38En)['peraga']
type Jenis = 'A' | 'B'

const H_LENSA = 6
const JENDELA = [-12, -9, 58, 9] as const
const SINAR = berkasSejajar(titik(-11.5, 0), 0, 9.5, 7)

const hitung = (isi: readonly Jenis[]): Susunan => ({ a: isi.filter((j) => j === 'A').length, b: isi.filter((j) => j === 'B').length })
const nama = (s: Susunan) => [...Array<string>(s.a).fill('A'), ...Array<string>(s.b).fill('B')].join(' + ')

export interface PeragaTumpukanLensaProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

export function PeragaTumpukanLensa({ teks, onDicoba, lang = 'id' }: PeragaTumpukanLensaProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [isi, setIsi] = useState<readonly Jenis[]>(['A'])
  const [riwayat, setRiwayat] = useState<readonly Susunan[]>([{ a: 1, b: 0 }])
  const [terungkap, setTerungkap] = useState(false)
  const [tercapai, setTercapai] = useState(false)
  const [selesai, setSelesai] = useState(false)

  const sus = hitung(isi)
  const P = kekuatanSusunan(sus)
  const fM = fokusSusunan(sus)
  const fCm = fM * 100
  const loc = lang === 'id' ? 'id-ID' : 'en-US'
  const angka = (n: number, d: number) => n.toLocaleString(loc, { maximumFractionDigits: d, minimumFractionDigits: 0 })

  const ubah = (baru: readonly Jenis[]) => {
    setIsi(baru)
    const s = hitung(baru)
    let r = riwayat
    if (baru.length > 0 && !riwayat.some((x) => kunciSusunan(x) === kunciSusunan(s))) {
      r = [...riwayat, s]
      setRiwayat(r)
    }
    const ungkap = terungkap || (s.a === 2 && s.b === 0)
    if (ungkap) setTerungkap(true)
    const capai = tercapai || (ungkap && baru.length > 0 && Math.abs(kekuatanSusunan(s)) < 1e-12)
    if (capai) setTercapai(true)
    if (!selesai && capai && r.length >= 3) {
      setSelesai(true)
      onDicoba()
    }
  }

  const elemen = useMemo<Elemen[]>(
    () => (isi.length === 0 ? [] : [{ jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: H_LENSA, f: fM * 100 }]),
    [isi.length, fM],
  )

  const perpanjangan = useMemo(() => {
    if (!(isi.length > 0 && P < 0)) return []
    return SINAR.map((s) => {
      const y0 = s.asal.y
      const x = JENDELA[0]
      return { a: titik(0, y0), b: titik(x, y0 * (1 - x / fCm)) }
    })
  }, [isi.length, P, fCm])

  const lapisanBawah = (ke: (p: Titik) => Titik) => {
    const n = isi.length
    return (
      <g>
        {isi.map((j, i) => {
          const x = (i - (n - 1) / 2) * 1.3
          const a = ke(titik(x, H_LENSA))
          const b = ke(titik(x, -H_LENSA))
          const w = 0.55
          const tengah = (a.y + b.y) / 2
          const d =
            j === 'A'
              ? `M ${a.x} ${a.y} Q ${a.x + 2 * w} ${tengah} ${b.x} ${b.y} Q ${a.x - 2 * w} ${tengah} ${a.x} ${a.y} Z`
              : `M ${a.x - w} ${a.y} L ${a.x + w} ${a.y} Q ${a.x - w * 0.6} ${tengah} ${b.x + w} ${b.y} L ${b.x - w} ${b.y} Q ${a.x + w * 0.6} ${tengah} ${a.x - w} ${a.y} Z`
          return (
            <g key={i} data-lensa-dudukan={j}>
              <path d={d} fill={j === 'A' ? '#a5f3fc' : '#c4b5fd'} fillOpacity={0.4} stroke="#e0f2fe" strokeWidth={0.1} />
              <text x={a.x} y={a.y - 0.4} fontSize={1.1} fill="#e2e8f0" textAnchor="middle">
                {j}
              </text>
            </g>
          )
        })}
      </g>
    )
  }

  const lapisan = (ke: (p: Titik) => Titik) => {
    const sumbu = ke(titik(0, 0)).y
    const tanda: ReactNode[] = []
    for (let x = 0; x <= 60; x += 10) {
      const p = ke(titik(x, 0))
      tanda.push(
        <g key={x}>
          <line x1={p.x} y1={sumbu} x2={p.x} y2={sumbu + 0.6} stroke="#94a3b8" strokeWidth={0.12} />
          <text x={p.x} y={sumbu + 1.9} fontSize={1.2} fill="#94a3b8" textAnchor="middle">
            {x}
          </text>
        </g>,
      )
    }
    const adaKumpul = isi.length > 0 && P > 0
    return (
      <g>
        <g>{tanda}</g>
        {adaKumpul && (
          <g data-titik-kumpul={fCm.toFixed(1)}>
            <circle cx={ke(titik(fCm, 0)).x} cy={sumbu} r={0.6} fill="#fef9c3" style={{ filter: 'drop-shadow(0 0 0.6px #fde047)' }} />
            <text x={ke(titik(fCm, 0)).x} y={ke(titik(0, 7.5)).y} fontSize={1.5} fill="#fef3c7" textAnchor="middle">
              {teks.labelKumpul}
            </text>
          </g>
        )}
      </g>
    )
  }

  const tepat = tebakan === '25'
  const sisa = (j: Jenis) => STOK[j] - isi.filter((x) => x === j).length
  const tombolRak = 'min-h-11 min-w-14 rounded-lg border-2 px-3 text-base font-bold disabled:opacity-40'
  const status = isi.length === 0 ? teks.ringkasan.lurus : P > 0 ? `${teks.ringkasan.kumpul} ${angka(fCm, 1)} cm.` : P < 0 ? teks.ringkasan.sebar : teks.ringkasan.lurus

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={teks.labelRak}>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelRak}:</span>
            {(['A', 'B'] as const).map((j) => (
              <button
                key={j}
                type="button"
                data-rak={j}
                aria-label={`${teks.tambah} ${j}`}
                disabled={tebakan === null || sisa(j) === 0}
                onClick={() => ubah([...isi, j])}
                className={`${tombolRak} ${j === 'A' ? 'border-cyan-400 bg-cyan-50 text-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100' : 'border-violet-400 bg-violet-50 text-violet-900 dark:bg-violet-950/40 dark:text-violet-100'}`}
              >
                + {j} <span className="text-xs font-normal">×{sisa(j)}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={teks.labelDudukan}>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelDudukan}:</span>
            {isi.length === 0 && <span className="text-sm text-slate-400">{teks.kosong}</span>}
            {isi.map((j, i) => (
              <button
                key={i}
                type="button"
                data-lepas={i}
                aria-label={`${teks.lepas} ${j}`}
                disabled={tebakan === null}
                onClick={() => ubah(isi.filter((_, k) => k !== i))}
                className={`${tombolRak} border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100`}
              >
                {j} ×
              </button>
            ))}
          </div>
        </div>
      }
      hasil={
        tebakan !== null ? (
          <div className="space-y-2">
            {!terungkap && <p className="text-sm text-slate-800 dark:text-slate-200">{teks.ajakanDua}</p>}
            {terungkap && (
              <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
                {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
              </HasilTebakan>
            )}
            {terungkap && (
              <p data-tantangan={tercapai ? 'tercapai' : 'belum'} className={`text-sm ${tercapai ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'font-medium text-slate-800 dark:text-slate-200'}`}>
                {tercapai ? `✓ ${teks.tantanganTercapai}` : teks.tantangan}
              </p>
            )}
            <table className="w-full max-w-sm text-sm text-slate-800 dark:text-slate-200" data-tabel-lensa>
              <thead>
                <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-0.5 font-medium">{teks.kolomSusunan}</th>
                  <th className="py-0.5 font-medium">{teks.kolomF}</th>
                  <th className="py-0.5 font-medium">{teks.kolomP}</th>
                </tr>
              </thead>
              <tbody>
                {riwayat.map((s) => {
                  const f = fokusSusunan(s)
                  return (
                    <tr key={kunciSusunan(s)} data-baris={kunciSusunan(s)}>
                      <td className="py-0.5">{nama(s)}</td>
                      <td className="py-0.5 font-mono">{Number.isFinite(f) ? angka(f, 3) : `${teks.takHingga} (${teks.sejajar})`}</td>
                      <td className="py-0.5 font-mono">{angka(kekuatanSusunan(s), 2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {teks.susunanBerbeda} {riwayat.length}/3
            </p>
          </div>
        ) : undefined
      }
    >
      <div data-meja-tumpukan data-isi={kunciSusunan(sus)}>
        <MejaOptik
          elemen={elemen}
          sinar={SINAR}
          jendela={JENDELA}
          berasap
          tampilkanSumbu
          judul={teks.judulGambar}
          perpanjangan={perpanjangan}
          elemenTersembunyi={['L']}
          lapisanBawah={lapisanBawah}
          lapisan={lapisan}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.isi} {isi.length === 0 ? teks.kosong : nama(sus)}. {status}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
