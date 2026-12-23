/**
 * Kamera sebagai alat optik (#35, O42): lensa berkekuatan tetap P, fokus
 * dengan MENGGESER lensa (kebalikan mata #29). Persamaan vergensi yang
 * sama: x′ = 1/(V + P). Satuan: meter dan dioptri; peraga menampilkan mm/μm.
 */

/** Jarak lensa–sensor agar benda sejauh `jarak` (m; Infinity = sangat jauh) tajam. */
export function jarakSensor(P: number, jarak: number): number {
  const V = Number.isFinite(jarak) ? -1 / jarak : 0
  return 1 / (V + P)
}

/**
 * Diameter bercak di sensor (m) untuk bukaan berdiameter D (m), lensa
 * sejauh d (m) dari sensor, dan bayangan tajam di x′: D·|d − x′|/x′.
 */
export const bercakSensor = (D: number, d: number, xAksen: number): number => (D * Math.abs(d - xAksen)) / xAksen

/** Perbesaran lateral m = V/V′ (negatif = terbalik); tidak bergantung pada bukaan. */
export function perbesaran(P: number, jarak: number): number {
  const V = -1 / jarak
  return V / (V + P)
}
