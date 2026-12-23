/**
 * Persamaan lensa dalam bentuk VERGENSI (optika #26-#27, #33): keputusan
 * desain v1 yang menyimpang dari korpus (korpus: 1/s + 1/s' = 1/f).
 *
 * Konvensi sumbu bertanda: cahaya merambat ke kanan; jarak diukur dari
 * lensa, KIRI negatif, KANAN positif (⟂U7 dijembatani sebatas ini).
 *   V  = 1/s   (dioptri, s dalam meter)  -- benda nyata di kiri: V < 0
 *   P  = 1/f   (dioptri)                 -- cembung P > 0, cekung P < 0
 *   V' = V + P                           -- satu penjumlahan bertanda
 *   s' = 1/V'                            -- satu pembalikan
 *   m  = s'/s                            -- negatif = terbalik
 * Hasilnya identik dengan bentuk Gauss 1/s' − 1/s = 1/f (konvensi
 * Kartesius); bentuk korpus 1/s + 1/s' = 1/f adalah kasus s positif-di-kiri.
 */
export interface HasilBayangan {
  /** Jarak bayangan (m), bertanda; Infinity bila sinar keluar sejajar. */
  readonly sAksen: number
  /** Vergensi masuk, kekuatan, vergensi keluar (D). */
  readonly V: number
  readonly P: number
  readonly VAksen: number
  /** Perbesaran lateral; negatif = terbalik. */
  readonly m: number
  /** Nyata bila bayangan di sisi keluar (kanan lensa). */
  readonly nyata: boolean
}

export function bayanganLensa(sMeter: number, fMeter: number): HasilBayangan {
  if (sMeter === 0) throw new Error('benda tepat di lensa')
  const V = 1 / sMeter
  const P = 1 / fMeter
  const VAksen = V + P
  const sAksen = Math.abs(VAksen) < 1e-12 ? Infinity : 1 / VAksen
  return { sAksen, V, P, VAksen, m: Number.isFinite(sAksen) ? sAksen / sMeter : Infinity, nyata: sAksen > 0 }
}

/**
 * Cermin lengkung dalam bentuk yang SAMA (#33): cermin dibuka lipatannya
 * jadi lensa berkekuatan P = 2/R (R > 0 cekung). Bayangan nyata muncul di
 * depan cermin (sisi datangnya cahaya), jadi tanda s' dibalik ke koordinat
 * ruang nyata oleh pemanggil peraga.
 */
export function bayanganCermin(sMeter: number, RMeter: number): HasilBayangan {
  return bayanganLensa(sMeter, RMeter / 2)
}

/** Dua lensa tipis yang bersentuhan: kekuatannya dijumlahkan (#26). */
export const kekuatanGabungan = (...P: readonly number[]): number => P.reduce((a, b) => a + b, 0)
