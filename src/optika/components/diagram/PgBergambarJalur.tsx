import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { periksaPilihanPG } from '../../../inti/lib/pilihan-ganda.js'
import type { lessonO05 } from '../../content/o05-penglihatan.js'
import type { lessonO05En } from '../../content/en/o05-penglihatan.js'
import { labelPercobaan } from '../KenopUnit1.js'

/**
 * PG bergambar (06 §0.4 `pg-bergambar`) untuk L2 #5, lewat slot `khusus`:
 * setiap opsi adalah diagram kecil lampu–buku–mata dengan panah arah.
 * Panah tiap opsi ditentukan oleh id opsi (kunci tetap), bukan oleh teks.
 */
type Teks = (typeof lessonO05)['peraga']['pgGambar'] | (typeof lessonO05En)['peraga']['pgGambar']
type Titik = 'L' | 'B' | 'M'

const POS: Readonly<Record<Titik, { x: number; y: number }>> = { L: { x: 14, y: 12 }, B: { x: 34, y: 40 }, M: { x: 58, y: 16 } }
const PANAH: Readonly<Record<string, readonly (readonly [Titik, Titik])[]>> = {
  'lampu-buku-mata': [['L', 'B'], ['B', 'M']],
  'mata-buku': [['L', 'B'], ['M', 'B']],
  'lampu-buku': [['L', 'B']],
  'lampu-mata-buku': [['L', 'M'], ['M', 'B']],
}

function Diagram({ id, teks }: { id: string; teks: Teks }) {
  const garis = PANAH[id] ?? []
  const pendek = (a: Titik, b: Titik) => {
    const p = POS[a]
    const q = POS[b]
    const d = Math.hypot(q.x - p.x, q.y - p.y)
    const ux = (q.x - p.x) / d
    const uy = (q.y - p.y) / d
    return { x1: p.x + ux * 6, y1: p.y + uy * 6, x2: q.x - ux * 7, y2: q.y - uy * 7 }
  }
  return (
    <svg viewBox="0 0 72 52" className="h-auto w-full" aria-hidden="true">
      <defs>
        <marker id={`o05g-${id}`} viewBox="0 0 6 6" refX={5} refY={3} markerWidth={5} markerHeight={5} orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#d97706" />
        </marker>
      </defs>
      {garis.map(([a, b]) => (
        <line key={a + b} {...pendek(a, b)} stroke="#d97706" strokeWidth={1.4} markerEnd={`url(#o05g-${id})`} />
      ))}
      {/* lampu */}
      <path d={`M ${POS.L.x - 6} ${POS.L.y - 2} L ${POS.L.x + 6} ${POS.L.y - 2} L ${POS.L.x + 3} ${POS.L.y - 8} L ${POS.L.x - 3} ${POS.L.y - 8} Z`} fill="#64748b" />
      <circle cx={POS.L.x} cy={POS.L.y} r={2.4} fill="#fde047" />
      <text x={POS.L.x} y={POS.L.y + 7} textAnchor="middle" fontSize={4} className="fill-slate-600 dark:fill-slate-300">
        {teks.lampu}
      </text>
      {/* buku */}
      <path d={`M ${POS.B.x - 7} ${POS.B.y} L ${POS.B.x} ${POS.B.y + 2} L ${POS.B.x + 7} ${POS.B.y} L ${POS.B.x + 7} ${POS.B.y + 4} L ${POS.B.x} ${POS.B.y + 6} L ${POS.B.x - 7} ${POS.B.y + 4} Z`} fill="#e2e8f0" stroke="#475569" strokeWidth={0.6} />
      <text x={POS.B.x} y={POS.B.y + 11} textAnchor="middle" fontSize={4} className="fill-slate-600 dark:fill-slate-300">
        {teks.buku}
      </text>
      {/* mata */}
      <ellipse cx={POS.M.x} cy={POS.M.y} rx={5} ry={3} fill="#fff" stroke="#334155" strokeWidth={0.6} />
      <circle cx={POS.M.x} cy={POS.M.y} r={1.5} fill="#0f172a" />
      <text x={POS.M.x} y={POS.M.y + 8} textAnchor="middle" fontSize={4} className="fill-slate-600 dark:fill-slate-300">
        {teks.mata}
      </text>
    </svg>
  )
}

export function PgBergambarJalur({ teks, onSelesai, lang = 'id' }: { readonly teks: Teks; readonly onSelesai: () => void; readonly lang?: Lang }) {
  const [salah, setSalah] = useState<string | null>(null)
  const [benar, setBenar] = useState(false)
  const [percobaan, setPercobaan] = useState(0)
  const opsi = teks.opsi

  const pilih = (id: string) => {
    if (benar) return
    setPercobaan((n) => n + 1)
    if (periksaPilihanPG(opsi.map((o) => ({ ...o, teks: o.alt })), id)) {
      setBenar(true)
      setSalah(null)
      onSelesai()
    } else setSalah(id)
  }

  return (
    <div data-diag="pg-bergambar" data-pg-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <div className="grid grid-cols-2 gap-2">
        {opsi.map((o, i) => {
          const kunci = benar && o.benar
          const merah = salah === o.id
          return (
            <button
              key={o.id}
              type="button"
              data-opsi-id={o.id}
              aria-label={`${teks.diagram} ${String.fromCharCode(65 + i)}: ${o.alt}`}
              disabled={benar}
              onClick={() => pilih(o.id)}
              className={`rounded-lg border-2 p-1 text-left ${
                kunci
                  ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
                  : merah
                    ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                    : 'border-slate-200 bg-white hover:border-indigo-300 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800'
              }`}
            >
              <span className="block px-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {teks.diagram} {String.fromCharCode(65 + i)}
              </span>
              <Diagram id={o.id} teks={teks} />
            </button>
          )
        })}
      </div>
      {percobaan > 0 && (
        <div
          role={benar ? 'status' : 'alert'}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {benar ? teks.pesanBenar : opsi.find((o) => o.id === salah)?.umpanBalik} ({labelPercobaan(percobaan, lang)})
        </div>
      )}
    </div>
  )
}
