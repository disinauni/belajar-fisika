import { radian } from './sinar.js'
import { sudutBias } from './pembiasan.js'

/**
 * Lingkaran Snell (F2): lingkaran berjari-jari R di titik datang. Ruas a =
 * jarak titik potong sinar datang ke normal, b = jarak titik potong sinar
 * bias ke normal. a/b = n₂/n₁ untuk sudut berapa pun -- "sinus tanpa nama"
 * (#17); dengan R = 1, a dan b adalah sin θ₁ dan sin θ₂ (#18).
 */
export interface RuasSnell {
  readonly a: number
  readonly b: number
  readonly theta2: number
}

/** Dari udara (n₁ = 1 bawaan) ke bahan berindeks n. */
export function ruasSnell(theta1: number, n: number, R: number, n1 = 1): RuasSnell {
  const theta2 = sudutBias(theta1, n1, n) ?? 90
  return { a: R * Math.sin(radian(theta1)), b: R * Math.sin(radian(theta2)), theta2 }
}

export interface BarisCatat {
  readonly theta1: number
  readonly a: number
  readonly b: number
}

/**
 * Banyak sudut terbesar yang saling berjauhan ≥ `jarak` derajat (tantangan
 * #17: "4 sudut berbeda yang berjauhan"). Serakah pada sudut terurut
 * memberi himpunan terbesar.
 */
export function banyakSudutBerjauhan(baris: readonly BarisCatat[], jarak = 15): number {
  const s = [...new Set(baris.map((b) => b.theta1))].sort((x, y) => x - y)
  let k = 0
  let akhir = -Infinity
  for (const t of s) {
    if (t - akhir >= jarak) {
      k++
      akhir = t
    }
  }
  return k
}

/** Kemiringan garis lewat (0, 0) untuk titik (b, a): Σab / Σb² (kuadrat terkecil). */
export function kemiringanLewatNol(baris: readonly BarisCatat[]): number | null {
  const bb = baris.reduce((s, r) => s + r.b * r.b, 0)
  if (bb === 0) return null
  return baris.reduce((s, r) => s + r.a * r.b, 0) / bb
}
