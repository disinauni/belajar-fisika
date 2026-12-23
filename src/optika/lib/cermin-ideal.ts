/**
 * Cermin lengkung ideal (paraksial, F14 mode ideal) untuk peraga #32/#33.
 * Cermin di x = 0 menghadap kiri; P = 2/R (cekung R > 0, cembung R < 0).
 * Sinar datang ke kanan dengan kemiringan u (dy/dx) dan mengenai cermin
 * di tinggi y. Bentuk "dibuka" (unfolded): u′ = u − y·P, lalu dilipat
 * kembali: sinar pantul berjalan ke kiri dengan dy/d(−x) = u′.
 */
export type SinarIstimewa = 'sejajar' | 'fokus' | 'pusat' | 'puncak'

/** Kemiringan sinar pantul terhadap arah ke kiri, dy/d(−x). */
export const pantulIdeal = (R: number, y: number, u: number): number => u - (2 / R) * y

/** Tinggi titik kena di cermin untuk sinar istimewa dari ujung benda (−s, h). */
export function tinggiIstimewa(R: number, s: number, h: number, j: SinarIstimewa): number {
  const f = R / 2
  switch (j) {
    case 'sejajar':
      return h
    case 'fokus':
      return (-h * f) / (s - f)
    case 'pusat':
      return (-h * R) / (s - R)
    case 'puncak':
      return 0
  }
}

/** Sinar istimewa apa (kalau ada) yang mengenai cermin di tinggi y. */
export function jenisSinarIstimewa(R: number, s: number, h: number, y: number, tol = 0.01): SinarIstimewa | null {
  for (const j of ['sejajar', 'fokus', 'pusat', 'puncak'] as const) {
    if (Math.abs(tinggiIstimewa(R, s, h, j) - y) <= tol) return j
  }
  return null
}

/** Bayangan ideal lewat vergensi (s, R dalam m): x′ > 0 = nyata, di depan cermin; x′ < 0 = maya, di balik cermin. */
export function bayanganCermin(R: number, s: number): { readonly xAksen: number; readonly m: number } {
  const V = -1 / s
  const VA = V + 2 / R
  return { xAksen: 1 / VA, m: V / VA }
}
