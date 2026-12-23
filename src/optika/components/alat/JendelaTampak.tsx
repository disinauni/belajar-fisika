import { useId, type ReactNode } from 'react'

/**
 * Inset "yang terlihat" (F13): isi digambar dalam kotak 100 × 60, dikaburkan
 * sebanding dengan lebar bercak di retina/sensor, dan diskalakan sebanding
 * dengan ukuran tampak. Tanpa animasi; perubahan datang dari kenop.
 */
export function JendelaTampak({ judul, kabur, skala = 1, terang = 1, children, dataAttr }: {
  readonly judul: string
  /** Simpangan baku kabur dalam satuan kotak (0 = tajam). */
  readonly kabur: number
  readonly skala?: number
  /** 0..1, untuk diafragma (foto lebih gelap). */
  readonly terang?: number
  readonly children: ReactNode
  readonly dataAttr?: Readonly<Record<string, string>>
}) {
  const id = useId().replace(/:/g, '')
  const k = Math.min(12, Math.max(0, kabur))
  return (
    <div className="mt-2" {...dataAttr}>
      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <svg viewBox="0 0 100 60" className="mt-1 h-auto w-full max-w-xs rounded-md bg-slate-100 ring-1 ring-slate-300 dark:bg-slate-800 dark:ring-slate-600" aria-hidden="true" data-kabur={k.toFixed(2)}>
        <defs>
          <filter id={`kabur-${id}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={k} />
          </filter>
        </defs>
        <g filter={k > 0.05 ? `url(#kabur-${id})` : undefined} opacity={0.25 + 0.75 * terang} transform={`translate(50 30) scale(${skala}) translate(-50 -30)`}>
          {children}
        </g>
      </svg>
    </div>
  )
}
