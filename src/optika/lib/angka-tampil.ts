import type { Lang } from '../../inti/lib/bahasa.js'

/**
 * Format angka tampilan peraga per locale (0,45 vs 0.45; tanda minus
 * tipografis). `desimal` tetap supaya angka tidak "melompat" lebarnya saat
 * kenop digeser.
 */
export function angka(n: number, lang: Lang, desimal = 2): string {
  if (!Number.isFinite(n)) return '∞'
  const s = Math.abs(n).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { minimumFractionDigits: desimal, maximumFractionDigits: desimal })
  const nol = Number(Math.abs(n).toFixed(desimal)) === 0
  return (n < 0 && !nol ? '−' : '') + s
}

/** Sama dengan `angka`, dengan tanda + untuk bilangan positif (resep kacamata). */
export function angkaBertanda(n: number, lang: Lang, desimal = 2): string {
  const s = angka(n, lang, desimal)
  return n > 0 && Number(n.toFixed(desimal)) !== 0 ? `+${s}` : s
}
