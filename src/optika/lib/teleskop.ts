/**
 * Teleskop dua lensa (#36, O43), paraksial dalam cm, plus batas difraksi
 * (F19). Sinar = (y, u): tinggi dan kemiringan; lensa tipis u′ = u − y/f.
 */
export const LAMBDA = 550e-9 // m
/** Batas pisah mata ±1′ (rad). */
export const BATAS_MATA = 2.9e-4

export interface Sinar2 { readonly y: number; readonly u: number }

/** Lacak satu sinar lewat objektif (f1, di x = 0) dan okuler (f2, di x = L). Kembalikan sinar sesudah okuler. */
export function lewatTeleskop(s: Sinar2, f1: number, f2: number, L: number): { readonly yOk: number; readonly uAkhir: number; readonly uAntara: number } {
  const uAntara = s.u - s.y / f1
  const yOk = s.y + uAntara * L
  return { yOk, uAntara, uAkhir: uAntara - yOk / f2 }
}

/** Sebaran arah sinar keluar (rad) untuk berkas sejajar selebar D bersudut u: 0 berarti tajam bagi mata santai. */
export function sebaranKeluar(f1: number, f2: number, L: number, D: number, u: number): number {
  const a = lewatTeleskop({ y: D / 2, u }, f1, f2, L).uAkhir
  const b = lewatTeleskop({ y: -D / 2, u }, f1, f2, L).uAkhir
  return Math.abs(a - b)
}

export const perbesaranTeleskop = (f1: number, f2: number) => f1 / f2

/** Sudut bercak Airy 1,22 λ/D (D dalam m). */
export const sudutBercak = (Dm: number) => (1.22 * LAMBDA) / Dm

/** Perbesaran berguna ≈ batas mata ÷ sudut bercak. */
export const perbesaranBerguna = (Dm: number) => BATAS_MATA / sudutBercak(Dm)

/** Lebar bercak difraksi lubang jarum: 2,44 λ L / d (m). */
export const lebarBercakLubang = (Lm: number, dm: number) => (2.44 * LAMBDA * Lm) / dm
