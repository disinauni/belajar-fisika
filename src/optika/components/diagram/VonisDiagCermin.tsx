import type { Lang } from '../../../inti/lib/bahasa.js'
import type { VonisDiag } from '../../lib/diag-cermin.js'

/**
 * Kotak vonis diagram sinar (M12-07): hijau kalau benar, jingga kalau
 * meleset, dengan satu pesan miskonsepsi saja (prioritas tertinggi dari
 * lib) dan hitungan percobaan seperti instrumen lain.
 */
export function VonisDiagCermin({ vonis, percobaan, tepat, lang = 'id' }: { readonly vonis: VonisDiag | null; readonly percobaan: number; readonly tepat: string; readonly lang?: Lang }) {
  if (vonis === null) return null
  const n = `(${percobaan} ${lang === 'id' ? 'percobaan' : percobaan === 1 ? 'attempt' : 'attempts'})`
  return (
    <div
      role={vonis.benar ? 'status' : 'alert'}
      data-diag-kode={vonis.benar ? 'benar' : vonis.kode}
      className={
        vonis.benar
          ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
          : 'mt-3 rounded border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
      }
    >
      {vonis.benar ? tepat : vonis.pesan} <span className="text-xs opacity-80">{n}</span>
    </div>
  )
}
