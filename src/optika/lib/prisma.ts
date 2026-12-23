import { N_KACA_WARNA } from './pembiasan.js'
import { arahDariSudut, radian, telusuri, titik, type Elemen, type Jejak, type Medium, type Sinar, type Titik, type Warna } from './sinar.js'

/**
 * Peraga #21 (O31): prisma kaca 60° dengan n per warna dari tabel naskah
 * (§0.1, BK7 dibulatkan), dinding jauh, dan prisma kedua terbalik.
 * `pembesar` mengalikan selisih n tiap warna terhadap kuning ×10 --
 * DIBESAR-BESARKAN, dan ditandai begitu di tampilan (P7).
 */
export type Sumber = 'putih' | 'merah' | 'hijau'
export const SEMUA_SUMBER: readonly Sumber[] = ['putih', 'merah', 'hijau']
export const WARNA_PELANGI: readonly Exclude<Warna, 'putih'>[] = ['merah', 'jingga', 'kuning', 'hijau', 'biru', 'ungu']

const S = 20
const TINGGI = (S * Math.sqrt(3)) / 2
const DASAR_Y = -8
export const PRISMA_1: readonly Titik[] = [titik(-S / 2, DASAR_Y), titik(S / 2, DASAR_Y), titik(0, DASAR_Y + TINGGI)]
const GESER = 4
export const PRISMA_2: readonly Titik[] = [titik(GESER, DASAR_Y + TINGGI), titik(GESER + S, DASAR_Y + TINGGI), titik(GESER + S / 2, DASAR_Y)]
export const X_DINDING = 85
export const DINDING = { a: titik(X_DINDING, -62), b: titik(X_DINDING, 33) }

/** Sudut datang untuk deviasi minimum cahaya kuning (berkas sejajar alas di dalam prisma). */
const N_KUNING = N_KACA_WARNA.kuning
const I_MIN = Math.asin(N_KUNING * Math.sin(radian(30)))
export const ARAH_DATANG = radian(-30) + I_MIN

export function nWarna(pembesar: boolean): Partial<Record<Warna, number>> {
  const hasil: Partial<Record<Warna, number>> = {}
  for (const w of WARNA_PELANGI) hasil[w] = pembesar ? N_KUNING + 10 * (N_KACA_WARNA[w] - N_KUNING) : N_KACA_WARNA[w]
  return hasil
}

export function adeganPrisma(sumber: Sumber, duaPrisma: boolean, pembesar: boolean): { elemen: Elemen[]; sinar: Sinar[] } {
  const nPerWarna = nWarna(pembesar)
  const kaca = (id: string, t: readonly Titik[]): Medium => ({ jenis: 'medium', id, n: N_KUNING, nPerWarna, titik: t, warna: '#a5f3fc' })
  const elemen: Elemen[] = [kaca('prisma-1', PRISMA_1)]
  if (duaPrisma) elemen.push(kaca('prisma-2', PRISMA_2))
  elemen.push({ jenis: 'layar', id: 'dinding', ...DINDING })
  const tengahMuka = titik(-S / 4, DASAR_Y + TINGGI / 2)
  const d = arahDariSudut(ARAH_DATANG)
  const asal = titik(tengahMuka.x - d.x * 45, tengahMuka.y - d.y * 45)
  const warna: readonly Warna[] = sumber === 'putih' ? WARNA_PELANGI : [sumber]
  return { elemen, sinar: warna.map((w) => ({ asal, arah: d, warna: w })) }
}

export interface TitikDinding {
  readonly warna: Warna
  readonly y: number
}

export function hasilPrisma(sumber: Sumber, duaPrisma: boolean, pembesar: boolean): { jejak: readonly Jejak[]; dinding: readonly TitikDinding[] } {
  const { elemen, sinar } = adeganPrisma(sumber, duaPrisma, pembesar)
  const jejak = sinar.map((s) => telusuri(s, elemen, { jangkauan: 300 }))
  const dinding = jejak.flatMap((j) => (j.diLayar ? [{ warna: j.warna, y: j.diLayar.titik.y }] : []))
  return { jejak, dinding }
}

/** Lebar sebaran warna di dinding (satuan dunia). */
export function sebaran(d: readonly TitikDinding[]): number {
  if (d.length < 2) return 0
  const ys = d.map((t) => t.y)
  return Math.max(...ys) - Math.min(...ys)
}
