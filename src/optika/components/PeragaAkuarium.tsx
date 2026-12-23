import { useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO25En } from '../content/en/o25-arah-belok.js'
import type { lessonO25 } from '../content/o25-arah-belok.js'
import { arahKualitatif, type KandidatBias } from '../lib/diagram-sinar-bias.js'
import { N_BAHAN, type Bahan } from '../lib/pembiasan.js'
import { radian, titik, type Elemen } from '../lib/sinar.js'
import { MejaOptik } from './MejaOptik.js'

/**
 * Peraga #16 (O25): akuarium dua lapis. Lapisan atas selalu air, laser di
 * dalamnya mengenai batas pada 35° (bukan 50°: di atas 48,75° air->udara
 * sudah memantul sempurna, tebakan jadi tidak adil). Satu kenop: bahan
 * lapisan bawah, kartu berurutan acak supaya urutan tidak membocorkan n.
 * Selesai bila air (tanpa belok) ditemukan dan ≥4 bahan dicoba.
 */
type Teks = (typeof lessonO25)['peraga'] | (typeof lessonO25En)['peraga']

const URUT: readonly Bahan[] = ['udara', 'minyak', 'air', 'berlian', 'kaca']
const WARNA: Readonly<Record<Bahan, string>> = { udara: '#cbd5e1', minyak: '#facc15', air: '#38bdf8', berlian: '#c7d2fe', kaca: '#67e8f9' }
const SUDUT = 35

export function PeragaAkuarium({ teks, onDicoba, lang = 'id' }: { readonly teks: Teks; readonly onDicoba: () => void; readonly lang?: Lang }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [nyala, setNyala] = useState(false)
  const [bawah, setBawah] = useState<Bahan>('udara')
  const [dicoba, setDicoba] = useState<ReadonlySet<Bahan>>(new Set())
  const [selesai, setSelesai] = useState(false)

  const coba = (b: Bahan) => {
    setBawah(b)
    const gabung = new Set([...dicoba, b])
    setDicoba(gabung)
    if (!selesai && gabung.has('air') && gabung.size >= 4) {
      setSelesai(true)
      onDicoba()
    }
  }

  const elemen: Elemen[] = [
    { jenis: 'medium', id: 'atas', n: N_BAHAN.air, warna: WARNA.air, titik: [titik(-60, 0), titik(60, 0), titik(60, 60), titik(-60, 60)] },
    { jenis: 'medium', id: 'bawah', n: N_BAHAN[bawah], warna: WARNA[bawah], titik: [titik(-60, -60), titik(60, -60), titik(60, 0), titik(-60, 0)] },
  ]
  const arahDatang = { x: Math.sin(radian(SUDUT)), y: -Math.cos(radian(SUDUT)) }
  const asal = titik(-arahDatang.x * 27, -arahDatang.y * 27)
  const arah: KandidatBias = arahKualitatif(SUDUT, N_BAHAN.air, N_BAHAN[bawah])
  const nama = teks.bahan as Readonly<Record<Bahan, string>>
  const kalimatArah = teks.arah as Readonly<Record<KandidatBias, string>>
  const tepat = tebakan === 'menjauhi'
  const kenop = 'h-11 min-w-11 rounded-full border-2 px-3 text-sm font-semibold disabled:opacity-40'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        !nyala ? (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-nyalakan-laser
              disabled={tebakan === null}
              onClick={() => {
                setNyala(true)
                coba('udara')
              }}
              className="min-h-11 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900"
            >
              {teks.tombolNyala}
            </button>
            {tebakan === null && <span className="text-xs text-slate-500 dark:text-slate-400">{teks.belumTebak}</span>}
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={teks.labelBahan}>
              <span className="text-sm text-slate-600 dark:text-slate-400">{teks.labelBahan}:</span>
              {URUT.map((b) => (
                <button
                  key={b}
                  type="button"
                  data-bahan={b}
                  aria-pressed={bawah === b}
                  onClick={() => coba(b)}
                  className={`${kenop} ${bawah === b ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'}`}
                >
                  {nama[b]}
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300" data-sudah-dicoba={[...dicoba].join(',')}>
              {teks.sudahDicoba} {[...dicoba].map((b) => nama[b]).join(', ')}
              {!selesai && <span className="block text-xs text-slate-500 dark:text-slate-400">{teks.syaratSelesai}</span>}
            </p>
          </div>
        )
      }
      hasil={
        nyala && tebakan !== null ? (
          <div className="space-y-1">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
          </div>
        ) : undefined
      }
    >
      <MejaOptik
        judul={teks.label}
        jendela={[-40, -30, 40, 30]}
        elemen={elemen}
        berasap
        skalaTebal={1.6}
        sinar={nyala ? [{ asal, arah: arahDatang }] : []}
        lapisanBawah={(ke) => {
          const o = ke(titik(0, 0))
          const semula = ke(titik(arahDatang.x * 40, arahDatang.y * 40))
          const n1 = ke(titik(0, 28))
          const n2 = ke(titik(0, -28))
          return (
            <g>
              <line x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="#e2e8f0" strokeWidth={0.35} strokeDasharray="1.6 1.2" data-garis-normal />
              <text x={n1.x + 1} y={n1.y + 2} fontSize={2.6} fill="#e2e8f0">
                {teks.labelNormal}
              </text>
              {nyala && (
                <g data-arah-semula>
                  <line x1={o.x} y1={o.y} x2={semula.x} y2={semula.y} stroke="#fbbf24" strokeOpacity={0.45} strokeWidth={0.3} strokeDasharray="1 1" />
                  <text x={ke(titik(arahDatang.x * 20, arahDatang.y * 20)).x + 1.5} y={ke(titik(arahDatang.x * 20, arahDatang.y * 20)).y} fontSize={2.3} fill="#fde68a" fillOpacity={0.8}>
                    {teks.labelSemula}
                  </text>
                </g>
              )}
              <text x={ke(titik(-38, 27)).x} y={ke(titik(-38, 27)).y} fontSize={3} fill="#e0f2fe">
                {teks.lapisanAtas}
              </text>
              <text x={ke(titik(-38, -27)).x} y={ke(titik(-38, -27)).y} fontSize={3} fill="#f8fafc" data-label-bawah>
                {nama[bawah]}
              </text>
            </g>
          )
        }}
        lapisan={(ke) => {
          const a = ke(asal)
          return <rect x={a.x - 3} y={a.y - 1} width={6} height={2} rx={0.5} fill="#475569" transform={`rotate(${90 - SUDUT} ${a.x} ${a.y})`} data-laser />
        }}
      />
      {nyala && (
        <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200" data-arah-belok={arah} aria-live="polite">
          {teks.lapisanAtas} → {nama[bawah]}: {kalimatArah[arah]}
        </p>
      )}
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}
