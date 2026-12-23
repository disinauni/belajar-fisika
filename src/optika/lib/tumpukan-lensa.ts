import { kekuatanGabungan } from './vergensi.js'

/**
 * Tumpukan lensa bersentuhan (optika #26, O38′): kekuatan dijumlahkan,
 * panjang fokus TIDAK. Lensa A cembung f = 50 cm (+2 D), lensa B cekung
 * f = −50 cm (−2 D); labelnya hanya "A"/"B", tanpa dioptri.
 */
export const P_A = 2
export const P_B = -2
export const STOK = { A: 3, B: 1 } as const

export interface Susunan {
  readonly a: number
  readonly b: number
}

export const kekuatanSusunan = ({ a, b }: Susunan): number => kekuatanGabungan(...Array<number>(a).fill(P_A), ...Array<number>(b).fill(P_B))

/** Panjang fokus gabungan (m); Infinity bila P = 0 (berkas keluar sejajar). */
export function fokusSusunan(s: Susunan): number {
  const P = kekuatanSusunan(s)
  return Math.abs(P) < 1e-12 ? Infinity : 1 / P
}

export const kunciSusunan = ({ a, b }: Susunan): string => `${a}A${b}B`
