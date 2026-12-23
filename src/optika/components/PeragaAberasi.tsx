import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { Saklar } from '../../inti/components/Saklar.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO23En } from '../content/en/o23-aberasi.js'
import type { lessonO23 } from '../content/o23-aberasi.js'
import { jejakBerkas, lebarBercak } from '../lib/aberasi.js'
import { angka } from '../lib/angka-tampil.js'
import { KenopGeser } from './alat/KenopGeser.js'

/**
 * Peraga #34 (O23) "Cermin yang Diperlebar". Cermin bola sungguhan dari
 * sinar.ts (`ideal: false`), R = 20 satuan layar. Sinar digambar tipis dan
 * tembus pandang sehingga tumpukannya sendiri yang membentuk kaustik
 * (bukan efek gambar). Urutan:
 *   tebak → lebar cermin (0,1R … 0,8R) → sakelar paraksial nyala & mati →
 *   tantangan: fokus tajam tanpa paraksial (persempit atau diafragma).
 */
type Teks = (typeof lessonO23)['peraga'] | (typeof lessonO23En)['peraga']

const R = 20
const JUMLAH = 81
const AMBANG = lebarBercak(R, 0.3 * R, 0.3 * R, false) * 1.001 + 1e-6

export function PeragaAberasi({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [lebar, setLebar] = useState(2)
  const [bukaan, setBukaan] = useState(16)
  const [paraksial, setParaksial] = useState(false)
  const [pernahLebar, setPernahLebar] = useState(false)
  const [pernahNyala, setPernahNyala] = useState(false)
  const [pernahMati, setPernahMati] = useState(false)
  const [tercapai, setTercapai] = useState(false)

  const tahapTantangan = pernahNyala && pernahMati
  const bukaanEfektif = tahapTantangan ? bukaan : 16
  const jejak = useMemo(() => jejakBerkas(R, lebar, bukaanEfektif, paraksial, JUMLAH, -1.4 * R), [lebar, bukaanEfektif, paraksial])
  const bercak = lebarBercak(R, lebar, bukaanEfektif, paraksial)

  const periksa = (l: number, b: number, p: boolean, tantangan: boolean) => {
    if (tercapai || !tantangan || p) return
    if (lebarBercak(R, l, b, false) <= AMBANG) {
      setTercapai(true)
      onDicoba()
    }
  }
  const ubahLebar = (l: number) => {
    setLebar(l)
    if (l >= 0.6 * R) setPernahLebar(true)
    periksa(l, bukaanEfektif, paraksial, tahapTantangan)
  }
  const ubahParaksial = (p: boolean) => {
    setParaksial(p)
    if (p) setPernahNyala(true)
    else if (pernahNyala) setPernahMati(true)
  }
  const ubahBukaan = (b: number) => {
    setBukaan(b)
    periksa(lebar, b, paraksial, true)
  }

  const tepat = tebakan === 'kabur'
  const kaustikTampak = !paraksial && lebar >= 0.5 * R

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          <KenopGeser label={teks.labelLebar} nilaiTeks={`${angka(lebar / R, lang, 2)} R`} min={2} max={16} step={1} nilai={lebar} onUbah={ubahLebar} nonaktif={tebakan === null} dataAttr="lebar-cermin" />
          {pernahLebar && <Saklar nyala={paraksial} onUbah={ubahParaksial} label={teks.labelParaksial} />}
          {tahapTantangan && (
            <KenopGeser label={teks.labelBukaan} nilaiTeks={bukaan >= lebar ? teks.bukaanPenuh : `${angka(bukaan / R, lang, 2)} R`} min={2} max={16} step={1} nilai={bukaan} onUbah={ubahBukaan} dataAttr="diafragma" />
          )}
        </div>
      }
      hasil={
        pernahLebar && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-sm text-slate-700 dark:text-slate-300">{teks.kaustik}</p>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{tahapTantangan ? teks.tantangan : teks.langkahParaksial}</p>
            {tercapai && <p data-tercapai className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">✓ {teks.tercapai}</p>}
          </div>
        ) : undefined
      }
    >
      <GambarCermin teks={teks} jejak={jejak} lebar={lebar} bukaan={tahapTantangan ? bukaan : null} paraksial={paraksial} kaustikTampak={kaustikTampak} />
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span data-label-model={paraksial ? 'paraksial' : 'bola'} className="rounded bg-slate-200 px-1.5 py-0.5 font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200">
          {paraksial ? teks.modelParaksial : teks.modelBola}
        </span>
        <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300" data-bercak={bercak.toFixed(3)}>
          {teks.labelBercak}: {angka((2 * bercak) / R, lang, 3)} R
        </span>
      </div>
      <p className="sr-only" aria-live="polite">
        {teks.ringkasan.lebar} {angka(lebar / R, lang, 2)} R, {teks.ringkasan.bercak} {angka((2 * bercak) / R, lang, 3)} R.
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function GambarCermin({ teks, jejak, lebar, bukaan, paraksial, kaustikTampak }: {
  readonly teks: Teks
  readonly jejak: ReturnType<typeof jejakBerkas>
  readonly lebar: number
  readonly bukaan: number | null
  readonly paraksial: boolean
  readonly kaustikTampak: boolean
}) {
  const X0 = -1.4 * R
  const X1 = 0.15 * R
  const Y = 0.85 * R
  const ke = (x: number, y: number) => ({ x: x - X0, y: Y - y })
  const w = X1 - X0
  const t = w / 300
  const c = ke(-R, 0)
  const sudut = Math.asin(Math.min(1, lebar / R))
  const tepiX = -R + R * Math.cos(sudut)
  const atas = ke(tepiX, lebar)
  const bawah = ke(tepiX, -lebar)
  const F = ke(-R / 2, 0)
  return (
    <svg role="img" aria-label={teks.labelGambar} viewBox={`0 0 ${w} ${2 * Y}`} className="h-auto w-full select-none rounded-md bg-slate-950" data-gambar-aberasi data-paraksial={paraksial}>
      <line x1={0} y1={Y} x2={w} y2={Y} stroke="#475569" strokeWidth={t * 0.6} strokeDasharray={`${t * 4} ${t * 3}`} />
      {jejak.map((j, i) => (
        <g key={i}>
          {j.ruas.map((r, k) => {
            const a = ke(r.a.x, r.a.y)
            const b = ke(r.b.x, r.b.y)
            return <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fbbf24" strokeOpacity={k === 0 ? 0.25 : 0.32} strokeWidth={t * 0.9} />
          })}
        </g>
      ))}
      {paraksial ? (
        <line x1={ke(0, -lebar).x} y1={ke(0, -lebar).y} x2={ke(0, lebar).x} y2={ke(0, lebar).y} stroke="#e2e8f0" strokeWidth={t * 2.4} strokeDasharray={`${t * 3} ${t * 1.5}`} data-elemen="cermin-ideal" />
      ) : (
        <path d={`M ${atas.x} ${atas.y} A ${R} ${R} 0 0 1 ${bawah.x} ${bawah.y}`} fill="none" stroke="#e2e8f0" strokeWidth={t * 2.4} strokeLinecap="round" data-elemen="cermin-bola" />
      )}
      {bukaan !== null && bukaan < lebar && (
        <g data-gambar-diafragma>
          <rect x={ke(-0.55 * R, 0).x - t * 2} y={ke(0, Y).y} width={t * 4} height={Y - bukaan} fill="#64748b" />
          <rect x={ke(-0.55 * R, 0).x - t * 2} y={ke(0, -bukaan).y} width={t * 4} height={Y - bukaan} fill="#64748b" />
        </g>
      )}
      <circle cx={F.x} cy={F.y} r={t * 2.5} fill="#f472b6" />
      <text x={F.x} y={F.y + t * 12} textAnchor="middle" fontSize={t * 10} fill="#f9a8d4">{teks.labelF}</text>
      <circle cx={c.x} cy={c.y} r={t * 2.5} fill="#94a3b8" />
      <text x={c.x} y={c.y + t * 12} textAnchor="middle" fontSize={t * 10} fill="#cbd5e1">{teks.labelC}</text>
      {/* ikon cangkir tampak atas: dinding = cermin cekung melingkar */}
      <g transform={`translate(${t * 40} ${t * 40})`} data-cangkir={kaustikTampak ? 'menyala' : 'redup'} opacity={kaustikTampak ? 1 : 0.4}>
        <circle cx={0} cy={0} r={t * 26} fill="#78350f" stroke="#e2e8f0" strokeWidth={t * 2} />
        {kaustikTampak && <path d={`M ${t * 18} ${-t * 18} Q ${-t * 2} 0 ${t * 18} ${t * 18}`} fill="none" stroke="#fde68a" strokeWidth={t * 2.2} />}
        <text x={0} y={t * 40} textAnchor="middle" fontSize={t * 9} fill="#cbd5e1">{teks.labelCangkir}</text>
      </g>
    </svg>
  )
}
