import { bayanganSemu, N_BAHAN } from './pembiasan.js'
import { radian, type Titik } from './sinar.js'

/**
 * Peraga #19 (O28): ember berisi air setinggi 40 cm, koin di dasar, mata
 * di busur berjari-jari 55 cm berpusat di permukaan tepat di atas koin.
 * Kedalaman tampak dihitung dari perpotongan perpanjangan dua sinar yang
 * masuk ke tepi pupil (bukan rumus h/n), jadi pandangan miring jujur.
 */
export const DALAM_EMBER = 40
export const KOIN_EMBER: Titik = { x: 0, y: -DALAM_EMBER }
export const JARI_MATA = 55
/** Lebar pupil model (cm): dibesarkan supaya dua sinar terlihat terpisah. */
export const PUPIL = 4

export function mataDiBusur(sudut: number): Titik {
  return { x: JARI_MATA * Math.sin(radian(sudut)), y: JARI_MATA * Math.cos(radian(sudut)) }
}

export function lihatEmber(sudutMata: number) {
  const mata = mataDiBusur(sudutMata)
  const h = bayanganSemu(KOIN_EMBER, mata, 0, N_BAHAN.air, PUPIL)
  return { mata, bayangan: h.bayangan, sinar: h.sinar, dalamTampak: -h.bayangan.y }
}
