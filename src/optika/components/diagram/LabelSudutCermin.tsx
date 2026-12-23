import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { arahPantul, titikArah } from '../../lib/cermin-datar.js'
import { periksaLabelSudut, type PeranSudut, type SpekLabelSudut, type VonisDiag } from '../../lib/diag-cermin.js'
import { BusurSudut, CerminArsir, GarisNormal, KELAS_PILIH, KELAS_UTAMA, petaDunia, SinarNyata, WARNA, type Jendela } from './cermin-svg.js'
import { VonisDiagCermin } from './VonisDiagCermin.js'

/**
 * Diagram M12-05 `label-sudut`: normal, sinar datang, dan sinar pantul
 * sudah tergambar dengan empat busur a–d; pelajar menempelkan label
 * "sudut datang" dan "sudut pantul" (kosakata tertutup: 4 busur), dinilai
 * identitasnya. Busur:
 *   a = sinar datang–normal, b = sinar datang–permukaan,
 *   c = sinar pantul–normal, d = sinar datang–sinar pantul.
 */
export interface LabelSudutCerminProps {
  readonly spek: SpekLabelSudut
  readonly sudutCermin: number
  /** Arah dari titik kena ke sumber. */
  readonly keSumber: number
  readonly teks: {
    readonly prompt: string
    readonly judulSvg: string
    readonly labelDatang: string
    readonly labelPantul: string
    readonly periksa: string
    readonly tepat: string
  }
  readonly onSelesai: () => void
  readonly lang?: Lang
}

const JENDELA: Jendela = [-26, -8, 26, 24]

export function LabelSudutCermin({ spek, sudutCermin, keSumber, teks, onSelesai, lang = 'id' }: LabelSudutCerminProps) {
  const [jawab, setJawab] = useState<Record<PeranSudut, string | null>>({ datang: null, pantul: null })
  const [vonis, setVonis] = useState<VonisDiag | null>(null)
  const [per, setPer] = useState<Record<PeranSudut, boolean> | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.benar === true
  const { ke, viewBox, lebar } = petaDunia(JENDELA)
  const t = lebar / 300
  const P = { x: 0, y: 0 }
  const n = sudutCermin + 90
  const keluar = arahPantul(keSumber, n)
  const busur: Readonly<Record<string, { dari: number; ke: number; r: number }>> = {
    a: { dari: n, ke: keSumber, r: 6 },
    b: { dari: keSumber, ke: sudutCermin + 180, r: 6 },
    c: { dari: keluar, ke: n, r: 6 },
    d: { dari: keluar, ke: keSumber, r: 10.5 },
  }
  const warnaBusur = (id: string) => {
    if (per && jawab.datang === id) return per.datang ? WARNA.benar : WARNA.meleset
    if (per && jawab.pantul === id) return per.pantul ? WARNA.benar : WARNA.meleset
    return id === 'd' ? '#a5b4fc' : '#f9a8d4'
  }

  const periksa = () => {
    const h = periksaLabelSudut(spek, jawab)
    setVonis(h.vonis)
    setPer(h.per)
    setPercobaan((x) => x + 1)
    if (h.vonis.benar) onSelesai()
  }

  const baris = (peran: PeranSudut, label: string) => (
    <div className="flex flex-wrap items-center gap-2" data-label-peran={peran}>
      <span className="w-full text-sm font-medium sm:w-auto sm:min-w-40 text-slate-700 dark:text-slate-300">{label}</span>
      {spek.busur.map((b) => (
        <button
          key={b}
          type="button"
          data-pilih-busur={b}
          aria-pressed={jawab[peran] === b}
          disabled={benar}
          onClick={() => {
            setJawab((j) => ({ ...j, [peran]: b }))
            setPer(null)
          }}
          className={`${KELAS_PILIH(jawab[peran] === b)} w-11 font-mono`}
        >
          {b}
          {per && jawab[peran] === b && <span aria-hidden="true">{per[peran] ? '✓' : '✗'}</span>}
        </button>
      ))}
    </div>
  )

  return (
    <div data-diag="label-sudut">
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <svg role="img" aria-label={teks.judulSvg} viewBox={viewBox} className="h-auto w-full max-w-md rounded-md bg-slate-900">
        <CerminArsir a={titikArah(P, sudutCermin + 180, 25)} b={titikArah(P, sudutCermin, 25)} ke={ke} tebal={t} belakang={sudutCermin - 90} />
        <GarisNormal a={P} b={titikArah(P, n, 20)} ke={ke} tebal={t} />
        <SinarNyata a={titikArah(P, keSumber, 22)} b={P} ke={ke} tebal={t} />
        <SinarNyata a={P} b={titikArah(P, keluar, 22)} ke={ke} tebal={t} />
        {Object.entries(busur).map(([id, b]) => (
          <g key={id} data-busur-id={id}>
            <BusurSudut pusat={P} dari={b.dari} ke={b.ke} r={b.r} peta={ke} tebal={t * 1.3} warna={warnaBusur(id)} label={id} labelR={b.r + 2.6} />
          </g>
        ))}
      </svg>
      <div className="mt-2 space-y-2">
        {baris('datang', teks.labelDatang)}
        {baris('pantul', teks.labelPantul)}
        <button type="button" data-periksa disabled={benar} onClick={periksa} className={KELAS_UTAMA}>
          {teks.periksa}
        </button>
      </div>
      <VonisDiagCermin vonis={vonis} percobaan={percobaan} tepat={teks.tepat} lang={lang} />
    </div>
  )
}
