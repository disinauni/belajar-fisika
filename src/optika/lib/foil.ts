import { mulberry32 } from '../../inti/lib/rng.js'
import { pantulkan, type Titik } from './sinar.js'

/**
 * Logika peraga #6 (O06): foil yang bisa diremas, tampak samping.
 * Permukaan = 40 facet mikro (M11-17) dengan kemiringan acak Gauss,
 * simpangan baku = kekusutan × 35°, dari `mulberry32(SEED)` sehingga
 * deterministik. Setiap facet memantul i = r (pantulkan dari sinar.ts).
 * Terang yang dilihat sebuah mata = rata-rata, atas semua facet, dari
 * kernel Gauss selisih arah pantul facet dan arah ke mata (κ = 12°):
 * model penerimaan mata yang dinyatakan di label peraga.
 */
export const JUMLAH_FACET = 40
export const SEED = 2
export const SUDUT_MAKS = 35
/** Elevasi berkas datang (dari kiri atas) dan arah kedua mata dari pusat foil, derajat. */
export const ELEVASI_DATANG = 50
export const ARAH_A = 50
export const ARAH_B = 100
export const KAPPA = 12
export const LANGKAH = 0.05

const R = Math.PI / 180

/** Bilangan Gauss baku per facet (Box–Muller), tetap untuk SEED yang sama. */
export function acakFacet(seed = SEED): number[] {
  const r = mulberry32(seed)
  const g: number[] = []
  for (let i = 0; i < JUMLAH_FACET; i++) {
    const u = 1 - r()
    const v = r()
    g.push(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v))
  }
  return g
}
const ACAK = acakFacet()
const SUDUT_RAD = SUDUT_MAKS * R

/** Kemiringan tiap facet (radian) untuk kekusutan 0..1. */
export const kemiringan = (kusut: number): number[] => ACAK.map((z) => z * kusut * SUDUT_RAD)

export const arahDatang: Titik = { x: Math.cos(ELEVASI_DATANG * R), y: -Math.sin(ELEVASI_DATANG * R) }

/** Arah pantul facet bermiring θ, atau null bila pantulannya masuk ke foil (tertutup tetangga). */
export function pantulFacet(theta: number): Titik | null {
  const nrm = { x: -Math.sin(theta), y: Math.cos(theta) }
  const r = pantulkan(arahDatang, nrm)
  return r.y > 0 ? r : null
}

export function terangMata(kusut: number, arahDerajat: number): number {
  let s = 0
  for (const th of kemiringan(kusut)) {
    const r = pantulFacet(th)
    if (!r) continue
    const d = Math.atan2(r.y, r.x) / R - arahDerajat
    s += Math.exp(-((d / KAPPA) ** 2))
  }
  return s / JUMLAH_FACET
}

export const selisihRelatif = (a: number, b: number): number => (Math.max(a, b) === 0 ? 1 : Math.abs(a - b) / Math.max(a, b))
export const samaTerang = (kusut: number): boolean => selisihRelatif(terangMata(kusut, ARAH_A), terangMata(kusut, ARAH_B)) < 0.15
