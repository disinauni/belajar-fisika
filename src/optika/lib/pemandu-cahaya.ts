import { N_BAHAN } from './pembiasan.js'
import { telusuri, titik, type Elemen, type Jejak, type Medium, type Sinar, type Titik } from './sinar.js'

/**
 * Peraga #20 tahap kedua (F17): aliran air dari lubang botol sebagai
 * pemandu cahaya. Aliran = poligon medium n = 1,33: lurus mendatar, lalu
 * melengkung seperempat lingkaran (jari-jari dalam `jari`), lalu lurus ke
 * bawah sampai baskom. Cahaya laser masuk dari botol; sinar yang lolos
 * lewat sisi aliran (bukan ujung bawahnya) dihitung "bocor".
 *
 * Tanpa dinding cermin: semua pantulan di dalam aliran adalah pemantulan
 * sempurna dari mesin (`telusuri`), jadi batas bocor muncul sendiri di
 * sekitar jari-jari ≈ 3× lebar aliran (sin θ = R/(R+w) harus > 1/1,33).
 */
export const LEBAR_ALIRAN = 3
export const LUBANG: Titik = { x: -20, y: 10 }
const PANJANG_LURUS = 6
export const DASAR = -25

export function poligonAliran(jari: number, segmen = 48): Titik[] {
  const w = LEBAR_ALIRAN
  const xs = LUBANG.x + PANJANG_LURUS
  const C = { x: xs, y: LUBANG.y - w - jari }
  const luar: Titik[] = []
  const dalam: Titik[] = []
  for (let i = 0; i <= segmen; i++) {
    const a = Math.PI / 2 - (Math.PI / 2) * (i / segmen)
    luar.push(titik(C.x + (jari + w) * Math.cos(a), C.y + (jari + w) * Math.sin(a)))
    dalam.push(titik(C.x + jari * Math.cos(a), C.y + jari * Math.sin(a)))
  }
  const bawahY = Math.min(DASAR, C.y - 1)
  return [
    LUBANG,
    ...luar,
    titik(C.x + jari + w, bawahY),
    titik(C.x + jari, bawahY),
    ...dalam.reverse(),
    titik(LUBANG.x, LUBANG.y - w),
  ]
}

export function adeganAliran(jari: number): { elemen: Elemen[]; sinar: Sinar[] } {
  const aliran: Medium = { jenis: 'medium', id: 'aliran', n: N_BAHAN.air, titik: poligonAliran(jari) }
  const sinar: Sinar[] = []
  const w = LEBAR_ALIRAN
  // Berkas laser: 5 posisi melintang × 3 arah (±2,5°) -- laser nyata sedikit menyebar.
  for (let i = 0; i < 5; i++)
    for (const d of [-2.5, 0, 2.5]) {
      const r = (d * Math.PI) / 180
      sinar.push({ asal: titik(LUBANG.x + 0.05, LUBANG.y - w * (0.15 + 0.7 * (i / 4))), arah: titik(Math.cos(r), Math.sin(r)) })
    }
  return { elemen: [aliran], sinar }
}

export interface HasilAliran {
  readonly jejak: readonly Jejak[]
  /** Titik tempat sinar bocor keluar lewat sisi aliran. */
  readonly bocor: readonly Titik[]
}

export function telusuriAliran(jari: number): HasilAliran {
  const { elemen, sinar } = adeganAliran(jari)
  const bawahY = Math.min(DASAR, LUBANG.y - LEBAR_ALIRAN - jari - 1)
  const jejak = sinar.map((s) => telusuri(s, elemen, { maksPantulan: 160, jangkauan: 60 }))
  const bocor: Titik[] = []
  for (const j of jejak) {
    const keluar = j.ruas.find((r) => r.akhir === 'bias' && r.n > 1.01)
    if (keluar && keluar.b.y > bawahY + 0.05) bocor.push(keluar.b)
  }
  return { jejak, bocor }
}

/** Jari-jari belokan terkecil (langkah 0,5) yang belum membocorkan cahaya. */
export function jariTanpaBocor(dari = 20, sampai = 1, langkah = 0.5): number {
  let terakhir = dari
  for (let r = dari; r >= sampai - 1e-9; r -= langkah) {
    if (telusuriAliran(r).bocor.length > 0) return terakhir
    terakhir = r
  }
  return terakhir
}
