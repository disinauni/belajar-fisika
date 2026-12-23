import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../inti/components/TebakPilihan.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import type { lessonO01 } from '../content/o01-sumber-cahaya.js'
import type { lessonO01En } from '../content/en/o01-sumber-cahaya.js'
import { lihatDariPintu, BENDA_KAMAR, MATA, SENTER, type IdBenda } from '../lib/kamar-gelap.js'

/**
 * Peraga #1 (O01): kamar dilihat dari atas, mata di ambang pintu, dan
 * jendela pandang "yang kamu lihat dari pintu". Urutan panggung:
 *   tebak -> matikan lampu -> bandingkan -> tantangan senter.
 * Selesai (`onDicoba`) setelah kucing, bola, dan kertas pernah terlihat
 * dari pintu berkat senter. Cermin sengaja bukan syarat (dibayar di #6).
 */
type Teks = (typeof lessonO01)['peraga'] | (typeof lessonO01En)['peraga']

export interface PeragaKamarGelapProps {
  readonly teks: Teks
  readonly onDicoba: () => void
  readonly lang?: Lang
}

const SYARAT: readonly IdBenda[] = ['kucing', 'bola', 'kertas']

export function PeragaKamarGelap({ teks, onDicoba, lang = 'id' }: PeragaKamarGelapProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [lampu, setLampu] = useState(true)
  const [senterNyala, setSenterNyala] = useState(false)
  const [sudut, setSudut] = useState(90)
  const [pernah, setPernah] = useState<ReadonlySet<IdBenda>>(new Set())
  const [selesai, setSelesai] = useState(false)

  const pandang = useMemo(() => lihatDariPintu({ lampu, senterNyala: !lampu && senterNyala, sudutSenter: sudut }), [lampu, senterNyala, sudut])

  const catat = (baru: ReturnType<typeof lihatDariPintu>) => {
    if (lampu) return
    const tambahan = baru.terlihat.filter((b) => SYARAT.includes(b) && !pernah.has(b))
    if (tambahan.length === 0) return
    const gabung = new Set([...pernah, ...tambahan])
    setPernah(gabung)
    if (!selesai && SYARAT.every((b) => gabung.has(b))) {
      setSelesai(true)
      onDicoba()
    }
  }

  const putar = (d: number) => {
    const s = (sudut + d + 360) % 360
    setSudut(s)
    catat(lihatDariPintu({ lampu, senterNyala: !lampu && senterNyala, sudutSenter: s }))
  }

  const tepat = tebakan === 'bara'
  const nama = teks.nama as Readonly<Record<IdBenda, string>>
  const kenop = 'h-11 min-w-11 rounded-full border-2 border-indigo-300 bg-white px-3 text-sm font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="flex flex-wrap items-center gap-2">
          {lampu ? (
            <button type="button" data-matikan-lampu disabled={tebakan === null} onClick={() => setLampu(false)} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">
              {teks.tombolMatikan}
            </button>
          ) : (
            <>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{teks.labelSenter}:</span>
              <button type="button" data-senter-nyala aria-pressed={senterNyala} onClick={() => {
                setSenterNyala((n) => !n)
                catat(lihatDariPintu({ lampu, senterNyala: !senterNyala, sudutSenter: sudut }))
              }} className={kenop}>
                {senterNyala ? teks.matikan : teks.nyalakan}
              </button>
              <button type="button" data-putar="kiri" aria-label={teks.putarKiri} disabled={!senterNyala} onClick={() => putar(15)} className={kenop}>
                ⟲
              </button>
              <button type="button" data-putar="kanan" aria-label={teks.putarKanan} disabled={!senterNyala} onClick={() => putar(-15)} className={kenop}>
                ⟳
              </button>
            </>
          )}
        </div>
      }
      hasil={
        !lampu && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tepat} judul={tepat ? teks.judulHasilTepat : teks.judulHasilMeleset}>
              {(teks.umpanBalikTebakan as Readonly<Record<string, string>>)[tebakan] ?? ''}
            </HasilTebakan>
            <p className="text-xs text-slate-500 dark:text-slate-400">{teks.labelModel}</p>
            <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tantangan}</p>
            {pandang.silau && (
              <p role="alert" data-silau className="rounded border border-amber-300 bg-amber-50 px-2 py-1 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
                {teks.silau}
              </p>
            )}
            <p data-sudah-terlihat className="text-sm text-slate-700 dark:text-slate-300">
              {teks.sudahTerlihat}{' '}
              {SYARAT.map((b) => (
                <span key={b} data-syarat={b} data-tercapai={pernah.has(b)} className={`mr-2 inline-block ${pernah.has(b) ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`}>
                  {pernah.has(b) ? '✓' : '○'} {nama[b]}
                </span>
              ))}
            </p>
          </div>
        ) : undefined
      }
    >
      <DenahKamar lampu={lampu} senterNyala={!lampu && senterNyala} sudut={sudut} terlihat={pandang.terlihat} nama={nama} judul={teks.label} />
      <JendelaPandang terlihat={pandang.terlihat} posisi={pandang.posisi} nama={nama} judul={teks.judulPandang} gelap={teks.gelapTotal} />
      <p className="sr-only" aria-live="polite">
        {lampu ? teks.ringkasan.lampuNyala : teks.ringkasan.lampuMati}{' '}
        {teks.ringkasan.terlihat} {pandang.terlihat.length > 0 ? pandang.terlihat.map((b) => nama[b]).join(', ') : teks.ringkasan.tidakAda}
      </p>
      <span hidden data-lang={lang} />
    </PanggungPeraga>
  )
}

function DenahKamar({ lampu, senterNyala, sudut, terlihat, nama, judul }: { lampu: boolean; senterNyala: boolean; sudut: number; terlihat: readonly IdBenda[]; nama: Readonly<Record<IdBenda, string>>; judul: string }) {
  const ke = (x: number, y: number) => ({ x, y: 80 - y })
  const m = ke(MATA.x, MATA.y)
  const s = ke(SENTER.x, SENTER.y)
  const rad = (sudut * Math.PI) / 180
  const kerucut = (d: number) => ke(SENTER.x + Math.cos(rad + d) * 120, SENTER.y + Math.sin(rad + d) * 120)
  const k1 = kerucut(SENTER.setengahSudut)
  const k2 = kerucut(-SENTER.setengahSudut)
  return (
    <svg role="img" aria-label={judul} viewBox="-2 -2 104 86" className="h-auto w-full rounded-md" data-kamar data-lampu={lampu ? 'nyala' : 'mati'}>
      <defs>
        <clipPath id="ruang-kamar">
          <rect x={0} y={0} width={100} height={80} />
        </clipPath>
      </defs>
      <rect x={0} y={0} width={100} height={80} className={`transition-colors duration-500 motion-reduce:transition-none ${lampu ? 'fill-amber-50 dark:fill-slate-700' : 'fill-slate-950'}`} stroke="#64748b" strokeWidth={1.2} />
      {/* pintu */}
      <rect x={44} y={78.6} width={12} height={2.8} className="fill-slate-50 dark:fill-slate-950" />
      {senterNyala && (
        <polygon clipPath="url(#ruang-kamar)" points={`${s.x},${s.y} ${k1.x},${k1.y} ${k2.x},${k2.y}`} fill="#fde68a" fillOpacity={0.35} data-kerucut-senter />
      )}
      {lampu && <circle cx={50} cy={40} r={4} fill="#fbbf24" stroke="#f59e0b" />}
      {BENDA_KAMAR.map((b) => {
        const p = ke(b.x, b.y)
        const tampak = lampu || terlihat.includes(b.id) || b.id === 'bara'
        return (
          <g key={b.id} data-benda={b.id} opacity={tampak ? 1 : 0.18}>
            {b.id === 'cermin' && <rect x={p.x - 0.8} y={p.y - 7} width={1.6} height={14} fill="#cbd5e1" stroke="#94a3b8" strokeWidth={0.3} />}
            {b.id === 'kertas' && <rect x={p.x - 4} y={p.y - 3} width={8} height={6} fill="#ffffff" stroke="#94a3b8" strokeWidth={0.4} />}
            {b.id === 'bola' && <circle cx={p.x} cy={p.y} r={2.6} fill="#f8fafc" stroke="#94a3b8" strokeWidth={0.4} />}
            {b.id === 'kucing' && (
              <g>
                <ellipse cx={p.x} cy={p.y} rx={4} ry={3} fill="#a16207" />
                <circle cx={p.x - 1.3} cy={p.y + 1.6} r={0.7} fill={terlihat.includes('kucing') || lampu ? '#84cc16' : '#1e293b'} />
                <circle cx={p.x + 1.3} cy={p.y + 1.6} r={0.7} fill={terlihat.includes('kucing') || lampu ? '#84cc16' : '#1e293b'} />
              </g>
            )}
            {b.id === 'bara' && (
              <g>
                <circle cx={p.x} cy={p.y} r={4} fill="none" stroke="#57534e" strokeWidth={0.8} strokeDasharray="1 0.8" />
                <circle cx={p.x + 4} cy={p.y} r={1} fill="#f97316" style={{ filter: 'drop-shadow(0 0 1.5px #fb923c)' }} />
              </g>
            )}
            <text x={p.x} y={p.y + 6.5} textAnchor="middle" fontSize={3} className={lampu ? 'fill-slate-600 dark:fill-slate-300' : 'fill-slate-500'}>
              {nama[b.id]}
            </text>
          </g>
        )
      })}
      {/* senter */}
      <g transform={`rotate(${-sudut} ${s.x} ${s.y})`} data-senter>
        <rect x={s.x - 2} y={s.y - 1.2} width={5} height={2.4} rx={0.6} fill="#475569" />
        <rect x={s.x + 3} y={s.y - 1.6} width={1.2} height={3.2} fill={senterNyala ? '#fde047' : '#94a3b8'} />
      </g>
      {/* mata */}
      <g data-mata>
        <ellipse cx={m.x} cy={m.y} rx={2.4} ry={1.4} fill="#f8fafc" stroke="#334155" strokeWidth={0.4} />
        <circle cx={m.x} cy={m.y} r={0.8} fill="#0f172a" />
      </g>
    </svg>
  )
}

function JendelaPandang({ terlihat, posisi, nama, judul, gelap }: { terlihat: readonly IdBenda[]; posisi: Readonly<Partial<Record<IdBenda, number>>>; nama: Readonly<Record<IdBenda, string>>; judul: string; gelap: string }) {
  return (
    <div className="mt-2">
      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <div data-jendela-pandang data-isi={terlihat.join(',')} className="relative mt-1 h-10 rounded-md bg-slate-950 ring-1 ring-slate-700">
        {terlihat.length === 0 && <span className="absolute inset-0 flex items-center justify-center text-xs text-slate-500">{gelap}</span>}
        {terlihat.map((b) => (
          <span key={b} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-amber-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-900" style={{ left: `${(posisi[b] ?? 0.5) * 100}%` }}>
            {nama[b]}
          </span>
        ))}
      </div>
    </div>
  )
}
