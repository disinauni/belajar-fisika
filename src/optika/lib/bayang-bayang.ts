/**
 * Logika peraga #4 (O04): sumber luas (lampu batang), bola, dinding;
 * tampak samping, cm. Iluminansi titik dinding = fraksi panjang lampu
 * yang terlihat dari titik itu (M11-04), dihitung analitik: selang titik
 * lampu yang garisnya ke titik dinding memotong bola adalah akar sebuah
 * persamaan kuadrat; selang itu dikurangkan dari panjang lampu.
 *
 * Geometri peraga mengikuti naskah (bola Ø 8 cm pada 40 cm, dinding 80 cm).
 * Dengan bola di tengah jalan, bagian gelap pekat lenyap saat lampu ≥ 16 cm,
 * jadi slider dibatasi 1–14 cm (naskah: 1–30 cm; lihat deskripsi PR).
 */
export const PERAGA = { bolaX: 40, r: 4, dindingX: 80 } as const
export const PANJANG_MIN = 1
export const PANJANG_MAKS = 14
export const SEMUT_MAKS = 30

export type Daerah = 'utuh' | 'sebagian' | 'tidak'

/** Selang s (titik lampu di x = 0) yang terhalang bola bagi titik dinding y. */
export function selangTerhalang(y: number, g: { readonly bolaX: number; readonly r: number; readonly dindingX: number } = PERAGA): readonly [number, number] | null {
  const a = g.bolaX
  const W = g.dindingX
  const r2 = g.r * g.r
  // (s(W−a) + a·y)² − r²(W² + (y−s)²) < 0
  const A = (W - a) * (W - a) - r2
  const B = 2 * a * y * (W - a) + 2 * r2 * y
  const C = a * a * y * y - r2 * (W * W + y * y)
  const D = B * B - 4 * A * C
  if (D <= 0) return null
  const akar = Math.sqrt(D)
  return [(-B - akar) / (2 * A), (-B + akar) / (2 * A)]
}

/** Fraksi panjang lampu (0..1) yang terlihat dari titik dinding y. */
export function fraksiTerlihat(y: number, panjang: number, g = PERAGA): number {
  const h = panjang / 2
  const t = selangTerhalang(y, g)
  if (!t) return 1
  const tertutup = Math.max(0, Math.min(h, t[1]) - Math.max(-h, t[0]))
  return 1 - tertutup / panjang
}

export function daerah(y: number, panjang: number): Daerah {
  const f = fraksiTerlihat(y, panjang)
  if (f >= 1 - 1e-9) return 'utuh'
  if (f <= 1e-9) return 'tidak'
  return 'sebagian'
}

/**
 * L1/L2 (sinar tepi): lampu 6 cm, kotak 12 cm pada 30 cm, layar 60 cm,
 * semua berpusat pada sumbu. Aturan sinar: ujung lampu -> tepi kotak,
 * diteruskan lurus ke layar.
 */
export const SOAL_TEPI = { lampu: 6, kotak: 12, kotakX: 30, layarX: 60 } as const
export type AturanTepi = 'atas-atas' | 'bawah-bawah' | 'atas-bawah' | 'bawah-atas'
export const ATURAN_TEPI: readonly AturanTepi[] = ['atas-atas', 'bawah-bawah', 'atas-bawah', 'bawah-atas']

/** Titik kena layar untuk satu aturan. */
export function kenaLayar(a: AturanTepi, s = SOAL_TEPI): number {
  const y0 = a.startsWith('atas') ? s.lampu / 2 : -s.lampu / 2
  const y1 = a.endsWith('atas') ? s.kotak / 2 : -s.kotak / 2
  return y0 + ((y1 - y0) * s.layarX) / s.kotakX
}

export type VonisTepi = { readonly benar: true } | { readonly benar: false; readonly kode: 'kosong' | 'satu' | 'bersilang' }

/** Dinilai eksak (kelas A): jumlah, jenis, dan perpotongan sinar. */
export function periksaSinarTepi(dipasang: ReadonlySet<AturanTepi>): VonisTepi {
  if (dipasang.size === 0) return { benar: false, kode: 'kosong' }
  if (dipasang.has('atas-bawah') || dipasang.has('bawah-atas')) return { benar: false, kode: 'bersilang' }
  if (dipasang.size < 2) return { benar: false, kode: 'satu' }
  return { benar: true }
}

/** Lebar umbra dan lebar seluruh bayang-bayang di layar soal (cm). */
export function lebarUmbraSoal(s = SOAL_TEPI): number {
  return 2 * kenaLayar('atas-atas', s)
}
export function lebarBayangSoal(s = SOAL_TEPI): number {
  return 2 * kenaLayar('bawah-atas', s)
}
