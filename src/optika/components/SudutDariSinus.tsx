import { useState } from 'react'
import type { Lang } from '../../inti/lib/bahasa.js'
import { bacaAngka } from '../../inti/lib/besaran/angka.js'
import { sudutDariSinus } from '../lib/pembiasan.js'

/**
 * Widget "sudut dari sinus" (F3): pelajar mengetik s, widget menaruh titik
 * berjarak s dari garis normal pada lingkaran berjari-jari 1 dan membaca
 * busurnya (0,1°). s > 1: tidak ada titik -- itulah makna pemantulan
 * sempurna dalam bahasa lingkaran (#20). Sengaja tanpa tombol sin⁻¹.
 */
export interface SudutDariSinusProps {
  readonly lang?: Lang
  /** Dipanggil setiap kali widget menghasilkan sudut (untuk syarat peraga). */
  readonly onDipakai?: (sudut: number | null) => void
  /** Isian awal (mis. contoh dari naskah). */
  readonly contoh?: string
}

export function SudutDariSinus({ lang = 'id', onDipakai, contoh }: SudutDariSinusProps) {
  const [masukan, setMasukan] = useState('')
  const [s, setS] = useState<number | null>(null)
  const [galat, setGalat] = useState(false)
  const id = lang === 'id'
  const sudut = s === null ? null : sudutDariSinus(s)
  const fmt = (x: number, d: number) => x.toLocaleString(id ? 'id-ID' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

  const cari = () => {
    const h = bacaAngka(masukan, lang)
    if (h.ok !== true || h.sisa !== '' || h.nilai < 0) {
      setGalat(true)
      setS(null)
      return
    }
    setGalat(false)
    setS(h.nilai)
    onDipakai?.(sudutDariSinus(h.nilai))
  }

  // Lingkaran berjari-jari 1 = 30 satuan gambar; normal tegak di x = 40.
  const R = 30
  const O = { x: 40, y: 8 }
  const rad = sudut === null ? 0 : (sudut * Math.PI) / 180
  const titik = { x: O.x + R * Math.sin(rad), y: O.y + R * Math.cos(rad) }

  return (
    <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3 dark:border-violet-900 dark:bg-violet-950/30" data-sudut-dari-sinus>
      <div className="text-xs font-semibold uppercase tracking-wide text-violet-700 dark:text-violet-300">{id ? 'Alat: sudut dari sinus' : 'Tool: angle from sine'}</div>
      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
        {id
          ? 'Ketik jarak titik ke garis normal pada lingkaran berjari-jari 1. Alat ini menaruh titiknya dan membaca sudutnya.'
          : 'Type how far a point sits from the normal on a circle of radius 1. The tool places the point and reads its angle.'}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          value={masukan}
          onChange={(e) => setMasukan(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && cari()}
          placeholder={contoh ?? (id ? 'mis. 0,5' : 'e.g. 0.5')}
          aria-label={id ? 'Jarak ke normal' : 'Distance to the normal'}
          data-masukan-sinus
          className="w-32 rounded border border-slate-300 bg-white px-3 py-1.5 font-mono text-base text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white"
        />
        <button type="button" data-cari-sudut onClick={cari} className="min-h-11 rounded-lg bg-violet-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-violet-700">
          {id ? 'Cari sudut' : 'Find angle'}
        </button>
      </div>
      <div className="mt-2 grid items-center gap-2 sm:grid-cols-[minmax(0,14rem)_1fr]">
        <svg viewBox="0 0 80 44" className="h-auto w-full max-w-56 rounded bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700" aria-hidden="true">
          <path d={`M ${O.x - R} ${O.y} A ${R} ${R} 0 0 0 ${O.x + R} ${O.y}`} fill="none" stroke="#a78bfa" strokeWidth={0.6} />
          <line x1={2} y1={O.y} x2={78} y2={O.y} stroke="#94a3b8" strokeWidth={0.4} />
          <line x1={O.x} y1={2} x2={O.x} y2={42} stroke="#64748b" strokeWidth={0.5} strokeDasharray="1.5 1" />
          {s !== null && sudut !== null && (
            <g data-titik-sinus>
              <line x1={O.x} y1={O.y} x2={titik.x} y2={titik.y} stroke="#f59e0b" strokeWidth={0.7} />
              <line x1={O.x} y1={titik.y} x2={titik.x} y2={titik.y} stroke="#34d399" strokeWidth={1} />
              <circle cx={titik.x} cy={titik.y} r={1.3} fill="#34d399" />
              <path d={`M ${O.x} ${O.y + 9} A 9 9 0 0 0 ${O.x + 9 * Math.sin(rad)} ${O.y + 9 * Math.cos(rad)}`} fill="none" stroke="#f59e0b" strokeWidth={0.5} />
            </g>
          )}
          {s !== null && sudut === null && s > 1 && <line x1={O.x + Math.min(38, R * s)} y1={2} x2={O.x + Math.min(38, R * s)} y2={42} stroke="#ef4444" strokeWidth={0.6} strokeDasharray="1.5 1" />}
        </svg>
        <p className="text-sm text-slate-800 dark:text-slate-200" aria-live="polite" data-hasil-sinus={sudut ?? (s !== null ? 'tidak-ada' : galat ? 'galat' : '')}>
          {galat
            ? id
              ? 'Tulis satu bilangan, misalnya 0,74.'
              : 'Type one number, for example 0.74.'
            : s === null
              ? ''
              : sudut === null
                ? id
                  ? 'Tidak ada sudut: jaraknya lebih panjang dari jari-jari.'
                  : 'No angle: that distance is longer than the radius.'
                : `${id ? 'Sudut' : 'Angle'} = ${fmt(sudut, 1)}°`}
        </p>
      </div>
    </div>
  )
}
