import { bayanganLensa } from './vergensi.js'

/**
 * Model peraga #13 (O14) "dua dunia". Dunia 1: kaca pembesar kotak hitam
 * (lensa tipis ideal f = 10 cm, diameter 8 cm, M11-30), layar di 30 cm,
 * dinding di 80 cm. Dunia 2: cermin datar, panah 15 cm di depannya.
 * Semua keputusan "apa yang ditangkap layar" dan "apa yang dilihat mata"
 * diturunkan dari letak bayangan yang dihitung (vergensi.ts), bukan
 * ditulis tangan, sehingga teks peraga tidak bisa menyimpang dari
 * geometri yang digambar.
 */
export const DUNIA1 = { f: 10, diameter: 8, xLayar: 30, xDinding: 80, tinggiPanah: 1 } as const
/** Pembesaran tegak tampilan (transformasi afin y; lensa tipis ideal tetap konsisten). */
export const SKALA_TEGAK = 3

export interface BayanganD1 {
  /** Letak bayangan (cm dari lensa, kanan positif). */
  readonly x: number
  /** Tinggi bayangan (cm, bertanda; negatif = terbalik). */
  readonly tinggi: number
  readonly nyata: boolean
}

export function bayanganDunia1(jarakPanah: number): BayanganD1 {
  const h = bayanganLensa(-jarakPanah / 100, DUNIA1.f / 100)
  return { x: h.sAksen * 100, tinggi: h.m * DUNIA1.tinggiPanah, nyata: h.nyata }
}

/** Lebar bercak kabur di dinding dari titik sumbu (B): bukaan × (xDinding − s′)/s′. */
export const lebarBercakDinding = (sAksen: number): number => (DUNIA1.diameter * (DUNIA1.xDinding - sAksen)) / sAksen

export type TangkapanLayar = 'tajam' | 'kabur' | 'gelap' | 'rata'
export type PandanganMata = 'terhalang' | 'terbalikMelayang' | 'tegakBesar' | 'tegakCermin'
export type PosisiLayarD2 = 'tidak' | 'balik' | 'depan'

/** Apa yang ditangkap layar Dunia 1 di x = 30 cm. */
export function tangkapanDunia1(jarakPanah: number): TangkapanLayar {
  const b = bayanganDunia1(jarakPanah)
  return b.nyata && Math.abs(b.x - DUNIA1.xLayar) < 0.5 ? 'tajam' : 'kabur'
}

/** Layar di balik cermin: tidak ada sinar sampai ke sana. Di depan cermin: cahaya pantul, tanpa titik temu. */
export const tangkapanDunia2 = (posisi: Exclude<PosisiLayarD2, 'tidak'>): TangkapanLayar => (posisi === 'balik' ? 'gelap' : 'rata')

/** Mata Dunia 1: di 70 cm (panah 15 cm, di balik layar) atau 20 cm (panah 5 cm) kanan lensa. */
export const xMataDunia1 = (jarakPanah: number): number => (jarakPanah >= 10 ? 70 : 20)

export function pandanganDunia1(jarakPanah: number, layarMasuk: boolean): PandanganMata {
  const b = bayanganDunia1(jarakPanah)
  if (!b.nyata) return 'tegakBesar'
  if (layarMasuk && xMataDunia1(jarakPanah) > DUNIA1.xLayar) return 'terhalang'
  return 'terbalikMelayang'
}
