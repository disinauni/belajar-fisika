/**
 * Mata model Unit 5 (F13/F13+, naskah 07 §4): SATU lensa tipis (kornea +
 * lensa digabung) dengan retina tetap 2,0 cm di belakangnya. Bayangan
 * jatuh tepat di retina bila berkas yang pergi dari lensa ber-vergensi
 * V′ = 1/0,020 m = +50 D. Semua hitungan memakai bentuk vergensi yang sama
 * dengan `vergensi.ts`: V = 1/s (s bertanda, kiri negatif), V′ = V + P.
 *
 * Satuan: jarak dalam METER, kekuatan dalam dioptri. Peraga yang
 * menampilkan cm atau mm mengonversi sendiri.
 */

/** Jarak lensa–retina mata model (m). */
export const RETINA = 0.02
/** Vergensi yang dituntut retina (D). */
export const V_RETINA = 1 / RETINA

/** Vergensi berkas dari benda sejauh `jarak` meter di depan mata (jarak > 0; Infinity = benda sangat jauh). */
export const vergensiBenda = (jarak: number): number => (Number.isFinite(jarak) ? -1 / jarak : 0)

/** P = V′ − V: kekuatan yang dibutuhkan agar berkas bervergensi V tajam di retina (#29). */
export const kekuatanPerlu = (V: number): number => V_RETINA - V

/** Letak titik temu sinar di belakang lensa (m); Infinity bila keluar sejajar, negatif bila menyebar. */
export function titikTemu(V: number, P: number): number {
  const VA = V + P
  return Math.abs(VA) < 1e-12 ? Infinity : 1 / VA
}

/**
 * Lebar bercak di retina (m) untuk pupil berdiameter `pupil` (m), dari
 * geometri kerucut sinar: bercak = pupil · |x′ − retina| / x′. Untuk berkas
 * yang menyebar atau sejajar di dalam mata (V + P ≤ 0) bercak tetap
 * dihitung dari kemiringan tepi: pupil · (1 − retina·(V + P)).
 */
export function lebarBercak(V: number, P: number, pupil: number): number {
  const VA = V + P
  // Sinar tepi setinggi a = pupil/2 punya kemiringan −a·VA sesudah lensa;
  // di retina tingginya a(1 − RETINA·VA). Bercak = 2·|tinggi itu|.
  return Math.abs(pupil * (1 - RETINA * VA))
}

/** Pengamat (F13+): titik dekat & titik jauh (m) → P_santai & P_maks. */
export interface Pengamat {
  readonly titikDekat: number
  /** Infinity untuk mata normal. */
  readonly titikJauh: number
}

export const kekuatanSantai = (p: Pengamat): number => kekuatanPerlu(vergensiBenda(p.titikJauh))
export const kekuatanMaks = (p: Pengamat): number => kekuatanPerlu(vergensiBenda(p.titikDekat))

export const PENGAMAT_NORMAL: Pengamat = { titikDekat: 0.25, titikJauh: Infinity }

/**
 * Mata yang berakomodasi sendiri: kekuatan yang dipakai = P perlu, dijepit
 * ke rentang [P_santai, P_maks]. `kunciSantai` = otot dikunci (P = P_santai).
 */
export function kekuatanDipakai(p: Pengamat, V: number, kunciSantai = false): number {
  const lo = kekuatanSantai(p)
  if (kunciSantai) return lo
  return Math.min(kekuatanMaks(p), Math.max(lo, kekuatanPerlu(V)))
}

/** Toleransi "tajam" (D): selisih V + P terhadap +50 D yang masih dianggap tajam. Kartu 5 m (0,2 D) masih tajam bagi mata santai; satu langkah kenop (0,25 D) tidak. */
export const TOLERANSI_TAJAM = 0.21

export const tajam = (V: number, P: number, tol = TOLERANSI_TAJAM): boolean => Math.abs(V + P - V_RETINA) <= tol

/**
 * Rantai kacamata + mata (#30, jarak verteks diabaikan): kacamata P_k
 * mengubah V menjadi V₂ = V + P_k (bayangan kacamata = benda bagi mata),
 * lalu mata memakai kekuatan sesuai `kekuatanDipakai`.
 */
export interface HasilRantai {
  /** Vergensi sesudah kacamata = vergensi yang masuk mata. */
  readonly V2: number
  /** Letak bayangan kacamata (m, bertanda; negatif = maya di depan mata). */
  readonly xKacamata: number
  readonly Pmata: number
  readonly tajam: boolean
}

export function rantaiKacamata(p: Pengamat, V: number, Pk: number, kunciSantai = false): HasilRantai {
  const V2 = V + Pk
  const Pmata = kekuatanDipakai(p, V2, kunciSantai)
  return { V2, xKacamata: Math.abs(V2) < 1e-12 ? -Infinity : 1 / V2, Pmata, tajam: tajam(V2, Pmata) }
}

/** Ukuran tampak (F21): tinggi ÷ jarak ke mata, rasio tanpa satuan. */
export const ukuranTampak = (tinggi: number, jarak: number): number => tinggi / jarak

/**
 * Lup ber-kekuatan P, benda sejauh `s` (m, positif) di depannya, mata
 * santai menempel di lup: berkas keluar bervergensi V′ = −1/s + P. Mata
 * santai tajam bila V′ ≈ 0 (sinar keluar sejajar); ukuran tampaknya
 * (sudut yang dilihat dari pusat lup) = h/s.
 */
export function lup(P: number, s: number, h: number) {
  const VA = -1 / s + P
  // Tantangan #31: benda di F ± 2 mm dianggap "sinar keluar sejajar".
  return { VAksen: VA, ukuranTampak: h / s, sejajar: Math.abs(s - 1 / P) <= 0.002 + 1e-9 }
}
