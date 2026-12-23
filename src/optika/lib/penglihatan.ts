/**
 * Logika peraga #5 (O05): kamar tanpa celah + adaptasi gelap.
 * Ini satu-satunya "waktu" di Unit 1 (06 §0.1 butir 1), dan BUKAN simulasi
 * cahaya: hanya kurva adaptasi mata yang disederhanakan.
 *  - pupil melebar 2 -> ±8 mm;
 *  - kepekaan relatif naik ribuan kali dalam 10 menit (model eksponensial,
 *    dinyatakan sebagai model di label peraga).
 * Benda terlihat bila (cahaya yang masuk mata dari benda) × kepekaan ≥ 1.
 * Dengan celah tirai nol, cahaya yang masuk mata NOL, jadi tidak ada yang
 * terlihat berapa pun kepekaannya: inti peraga.
 */
export const MENIT_MAKS = 10
export const LANGKAH_MENIT = 2
export const CELAH_MAKS = 2

export const pupilMm = (menit: number): number => 2 + 6 * (1 - Math.exp(-menit / 2))
export const kepekaan = (menit: number): number => 10 ** (3.6 * (1 - Math.exp(-menit / 3.5)))

export type BendaKamar = 'gelas' | 'lantai' | 'lemari'
export const BENDA: readonly BendaKamar[] = ['lantai', 'gelas', 'lemari']

/** Ambang celah (cm) untuk gelas dengan mata yang sudah 10 menit dalam gelap. */
const CELAH_AMBANG_GELAS = 0.25
const K = 1 / (CELAH_AMBANG_GELAS * kepekaan(MENIT_MAKS))
/** Bagian cahaya celah yang diteruskan tiap benda ke arah mata (relatif). */
const PANTUL: Readonly<Record<BendaKamar, number>> = { lantai: 3, gelas: 1, lemari: 0 }

/** Cahaya dari benda yang masuk mata (satuan relatif), sebanding lebar celah. */
export const cahayaMasukMata = (benda: BendaKamar, celahCm: number): number => K * PANTUL[benda] * Math.max(0, celahCm)

export function terlihat(benda: BendaKamar, celahCm: number, menit: number): boolean {
  return cahayaMasukMata(benda, celahCm) * kepekaan(menit) >= 1 - 1e-9
}

export const celahSnap = (c: number): number => Math.max(0, Math.min(CELAH_MAKS, Math.round(c * 10) / 10))

/** Celah tersempit (kisi 1 mm) yang membuat gelas terlihat oleh mata yang sudah terbiasa gelap. */
export function celahMinimumGelas(): number {
  for (let i = 0; i <= CELAH_MAKS * 10; i++) if (terlihat('gelas', i / 10, MENIT_MAKS)) return i / 10
  return Infinity
}
