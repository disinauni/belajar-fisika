import { mulberry32 } from '../../inti/lib/rng.js'
import { bayanganLensa } from './vergensi.js'

/**
 * Bangku fokus (optika #23, O33): mengukur panjang fokus dengan layar.
 *
 * Kenop kelengkungan (tanpa angka di layar): makin melengkung, f makin
 * pendek. Pengukuran memakai f = 12 cm (sengaja berbeda dari latihan
 * 10,1 cm). Setiap ulangan diberi derau TERSIMULASI dengan seed tetap
 * (berkas tidak sempurna sejajar → titik kumpul sedikit bergeser; bercak
 * tidak pernah menjadi titik sempurna → lebar minimum w0). Derau ini
 * dinyatakan di label model peraga.
 */
export const F_KELENGKUNGAN = [24, 20, 17, 14, 12] as const
export const F_UKUR = 12
export const SETENGAH_BERKAS = 3
export const JARAK_LAMPU_DEKAT = 40

export interface Ulangan {
  /** Titik kumpul ulangan ini (cm di kanan lensa). */
  readonly fokus: number
  /** Lebar bercak minimum (cm). */
  readonly w0: number
}

export function ulangan(i: number, f = F_UKUR): Ulangan {
  const r = mulberry32(2300 + i * 7919)
  return { fokus: f + (r() - 0.5) * 0.8, w0: 0.12 + r() * 0.1 }
}

/**
 * Lebar bercak berkas sejajar (setengah lebar a) di layar sejauh x dari
 * lensa tipis yang mengumpulkannya di `fokus`: 2a·|x − fokus|/fokus,
 * ditambah lebar minimum w0 (gabungan kuadrat).
 */
export function lebarBercak(x: number, u: Ulangan, a = SETENGAH_BERKAS): number {
  const geo = (2 * a * Math.abs(x - u.fokus)) / u.fokus
  return Math.hypot(geo, u.w0)
}

export function statistik(data: readonly number[]): { readonly rata: number; readonly rentang: number } | null {
  if (data.length === 0) return null
  const rata = data.reduce((a, b) => a + b, 0) / data.length
  return { rata, rentang: Math.max(...data) - Math.min(...data) }
}

/** Letak bayangan tajam lampu titik di jarak s (cm, kiri lensa), dalam cm. */
export const bayanganLampu = (sCm: number, fCm: number): number => bayanganLensa(-sCm / 100, fCm / 100).sAksen * 100
