import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

/**
 * Kenop kecil bersama peraga Unit 1 (#2–#7). Semua target sentuh ≥44 px,
 * tanpa animasi otomatis. Pegangan seret memakai `touch-action: none`
 * hanya pada pegangannya sendiri, jadi gulir halaman tetap jalan.
 */
export const kelasKenop =
  'inline-flex h-11 min-w-11 items-center justify-center rounded-full border-2 border-indigo-300 bg-white px-3 text-sm font-semibold text-indigo-700 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'

export const kelasAksi =
  'inline-flex h-11 items-center rounded-lg bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-slate-900'

/**
 * Seret tegak di dalam SVG: mengubah clientY menjadi nilai dunia lewat
 * `dariSvgY` (koordinat viewBox -> nilai). Panah atas/bawah memanggil
 * `onLangkah(±1)`. Kembalian: props untuk elemen pegangan.
 */
export function useSeretTegak(opsi: {
  readonly aktif: boolean
  readonly dariSvgY: (yViewBox: number) => number
  readonly onNilai: (v: number) => void
  readonly onLangkah: (arah: 1 | -1) => void
  readonly onLepas?: () => void
}) {
  const seret = useRef(false)
  const keSvgY = (e: PointerEvent<SVGElement>): number | null => {
    const svg = (e.currentTarget as SVGElement).ownerSVGElement ?? (e.currentTarget as SVGSVGElement)
    const m = svg.getScreenCTM()
    if (!m) return null
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    return pt.matrixTransform(m.inverse()).y
  }
  return {
    tabIndex: opsi.aktif ? 0 : -1,
    style: { touchAction: 'none' as const, cursor: opsi.aktif ? 'ns-resize' : 'default' },
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      if (!opsi.aktif) return
      seret.current = true
      ;(e.currentTarget as Element).setPointerCapture?.(e.pointerId)
      const y = keSvgY(e)
      if (y !== null) opsi.onNilai(opsi.dariSvgY(y))
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (!seret.current) return
      const y = keSvgY(e)
      if (y !== null) opsi.onNilai(opsi.dariSvgY(y))
    },
    onPointerUp: () => {
      if (!seret.current) return
      seret.current = false
      opsi.onLepas?.()
    },
    onKeyDown: (e: KeyboardEvent<SVGElement>) => {
      if (!opsi.aktif) return
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault()
        opsi.onLangkah(1)
        opsi.onLepas?.()
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault()
        opsi.onLangkah(-1)
        opsi.onLepas?.()
      }
    },
  }
}

/** Sepasang tombol naik/turun dengan label untuk pembaca layar. */
export function TombolNaikTurun({ label, naik, turun, onNaik, onTurun, nonaktif = false, data }: { readonly label: ReactNode; readonly naik: string; readonly turun: string; readonly onNaik: () => void; readonly onTurun: () => void; readonly nonaktif?: boolean; readonly data: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
      <button type="button" aria-label={naik} data-naik={data} disabled={nonaktif} onClick={onNaik} className={kelasKenop}>
        ▲
      </button>
      <button type="button" aria-label={turun} data-turun={data} disabled={nonaktif} onClick={onTurun} className={kelasKenop}>
        ▼
      </button>
    </span>
  )
}

/** Format angka per bahasa (koma desimal ID, titik EN). */
export const fmt = (n: number, lang: 'id' | 'en', digit = 1): string =>
  n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: digit, maximumFractionDigits: digit })

export const labelPercobaan = (n: number, lang: 'id' | 'en'): string => `${n} ${lang === 'id' ? 'percobaan' : n === 1 ? 'attempt' : 'attempts'}`
