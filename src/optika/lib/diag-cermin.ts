import { cerminkanTitik, norm360, potongGaris, arahKe, arahPantul, selisihArah, titikPantulTinggi } from './cermin-datar.js'
import type { Titik } from './sinar.js'

/**
 * Diagram sinar terstruktur Unit 2 (M12-04/05/06, 06 §0.3), kelas A:
 * pelajar memilih dari kosakata tertutup (arah ber-snap, label busur,
 * penanda titik kena, jenis garis, wilayah), dinilai EKSAK tanpa toleransi
 * piksel. Ini palet cermin datar/sudut, terpisah dari palet sinar istimewa
 * lensa/cermin lengkung (05 §2.5) yang punya aturan produksi sendiri.
 *
 * Lib hanya mengembalikan kode + pesan yang sudah ada di spek konten
 * (spek ID dan EN identik kecuali teks, dijaga `Terjemahan`).
 */

export type VonisDiag =
  | { readonly benar: true }
  | { readonly benar: false; readonly kode: string; readonly pesan: string; readonly miskonsepsi?: string }

const salah = (kode: string, pesan: string, miskonsepsi?: string): VonisDiag =>
  miskonsepsi === undefined ? { benar: false, kode, pesan } : { benar: false, kode, pesan, miskonsepsi }

/** Penanda lint M12-09: kosakata tertutup dan dimensi yang dinilai dinyatakan di setiap spek. */
export interface LintDiag {
  readonly kosakataTertutup: readonly string[]
  readonly dimensiDinilai: readonly string[]
}

// ------------------------------------------------------ M12-04 pasang-garis

export interface AturanArah {
  readonly arah: number
  readonly kode: string
  readonly miskonsepsi?: string
  readonly pesan: string
}

export interface SpekPasangGaris extends LintDiag {
  readonly kind: 'pasang-garis'
  /** Snap putaran (derajat): 15 untuk normal, 5 untuk sinar pantul. */
  readonly langkah: number
  /** Arah kunci dari titik kena, derajat dari +x berlawanan jarum jam. */
  readonly kunci: number
  readonly meleset: readonly AturanArah[]
  readonly pesanLainnya: string
}

export function periksaPasangGaris(spek: SpekPasangGaris, arah: number): VonisDiag {
  const a = norm360(Math.round(arah / spek.langkah) * spek.langkah)
  if (selisihArah(a, spek.kunci) < 1e-9) return { benar: true }
  const aturan = spek.meleset.find((m) => selisihArah(a, m.arah) < 1e-9)
  if (aturan) return salah(aturan.kode, aturan.pesan, aturan.miskonsepsi)
  return salah('lainnya', spek.pesanLainnya)
}

// ------------------------------------------------------- M12-05 label-sudut

export type PeranSudut = 'datang' | 'pantul'

export interface SpekLabelSudut extends LintDiag {
  readonly kind: 'label-sudut'
  readonly busur: readonly string[]
  readonly kunci: { readonly datang: string; readonly pantul: string }
  readonly meleset: readonly { readonly untuk: string; readonly pilih: string; readonly kode: string; readonly miskonsepsi?: string; readonly pesan: string }[]
  readonly pesanSama: string
  readonly pesanBelum: string
  readonly pesanLainnya: string
}

export interface VonisLabel {
  readonly vonis: VonisDiag
  readonly per: Readonly<Record<PeranSudut, boolean>>
}

export function periksaLabelSudut(spek: SpekLabelSudut, jawab: Readonly<Record<PeranSudut, string | null>>): VonisLabel {
  const per = { datang: jawab.datang === spek.kunci.datang, pantul: jawab.pantul === spek.kunci.pantul }
  if (jawab.datang === null || jawab.pantul === null) return { vonis: salah('belum', spek.pesanBelum), per }
  if (per.datang && per.pantul) return { vonis: { benar: true }, per }
  if (jawab.datang === jawab.pantul) return { vonis: salah('sama', spek.pesanSama), per }
  for (const peran of ['datang', 'pantul'] as const) {
    if (per[peran]) continue
    const m = spek.meleset.find((x) => x.untuk === peran && x.pilih === jawab[peran])
    if (m) return { vonis: salah(m.kode, m.pesan, m.miskonsepsi), per }
  }
  return { vonis: salah('lainnya', spek.pesanLainnya), per }
}

// ------------------------------------------------------ M12-06 titik-pantul

export type JenisGaris = 'penuh' | 'putus' | 'tanpa'

export interface SinarPilihan {
  /** Indeks penanda titik kena, atau null kalau belum dipilih. */
  readonly titik: number | null
  readonly garis: JenisGaris | null
}

export interface WilayahBayangan {
  readonly id: string
  readonly x: number
  readonly y: number
}

export interface SpekTitikPantul extends LintDiag {
  readonly kind: 'titik-pantul'
  readonly benda: Titik
  /** Cermin vertikal x = 0 dari y = bawah sampai atas. */
  readonly cermin: { readonly bawah: number; readonly atas: number }
  /** y penanda titik kena di cermin. */
  readonly penanda: readonly number[]
  readonly wilayah: readonly WilayahBayangan[]
  readonly kunci: string
  readonly pesan: {
    readonly 'kurang-sinar': string
    readonly 'sinar-kembar': string
    readonly 'garis-belum': string
    readonly 'garis-penuh': string
    readonly 'perpanjangan-hilang': string
    readonly 'wilayah-belum': string
  }
  readonly miskonsepsi: { readonly 'kurang-sinar': string; readonly 'garis-penuh': string }
  /** Pesan per wilayah salah (id wilayah → pesan). */
  readonly pesanWilayah: Readonly<Record<string, string>>
  readonly miskonsepsiWilayah: Readonly<Record<string, string>>
}

const A = (s: SpekTitikPantul): Titik => ({ x: 0, y: s.cermin.bawah })
const B = (s: SpekTitikPantul): Titik => ({ x: 0, y: s.cermin.atas })

/** Sinar pantul dari penanda i: titik kena dan arah rambat sesudah memantul (i = r terhadap normal +x). */
export function sinarPantulPenanda(spek: SpekTitikPantul, i: number): { readonly kena: Titik; readonly arah: number } {
  const kena = { x: 0, y: spek.penanda[i] ?? 0 }
  return { kena, arah: arahPantul(arahKe(kena, spek.benda), 0) }
}

/** Titik temu perpanjangan dua sinar pantul (dihitung mesin, bukan diambil dari kunci). */
export function temuPerpanjangan(spek: SpekTitikPantul, i: number, j: number): Titik | null {
  const s1 = sinarPantulPenanda(spek, i)
  const s2 = sinarPantulPenanda(spek, j)
  return potongGaris(s1.kena, s1.arah, s2.kena, s2.arah)
}

/** Bayangan benda menurut geometri (cerminan terhadap garis cermin). */
export const bayanganBenda = (spek: SpekTitikPantul): Titik => cerminkanTitik(spek.benda, A(spek), B(spek))

export interface VonisTitikPantul {
  readonly vonis: VonisDiag
  readonly perSinar: readonly boolean[]
}

export function periksaTitikPantul(spek: SpekTitikPantul, sinar: readonly SinarPilihan[], wilayah: string | null): VonisTitikPantul {
  const dipilih = sinar.map((s) => s.titik)
  const perSinar = sinar.map((s, k) => s.titik !== null && s.garis === 'putus' && dipilih.indexOf(s.titik) === k)
  const hasil = (v: VonisDiag) => ({ vonis: v, perSinar })
  const valid = dipilih.filter((t): t is number => t !== null)
  if (valid.length < 2) return hasil(salah('kurang-sinar', spek.pesan['kurang-sinar'], spek.miskonsepsi['kurang-sinar']))
  if (new Set(valid).size < valid.length) return hasil(salah('sinar-kembar', spek.pesan['sinar-kembar']))
  if (sinar.some((s) => s.garis === null)) return hasil(salah('garis-belum', spek.pesan['garis-belum']))
  if (sinar.some((s) => s.garis === 'penuh')) return hasil(salah('garis-penuh', spek.pesan['garis-penuh'], spek.miskonsepsi['garis-penuh']))
  if (sinar.some((s) => s.garis === 'tanpa')) return hasil(salah('perpanjangan-hilang', spek.pesan['perpanjangan-hilang']))
  if (wilayah === null) return hasil(salah('wilayah-belum', spek.pesan['wilayah-belum']))
  if (wilayah === spek.kunci) return hasil({ benar: true })
  return hasil(salah(`wilayah-${wilayah}`, spek.pesanWilayah[wilayah] ?? '', spek.miskonsepsiWilayah[wilayah]))
}

// ---------------------------------------------- titik-pantul sinar batas (#14)

export type BagianBadan = 'kaki' | 'ubun'

export interface SpekTitikPantulBadan extends LintDiag {
  readonly kind: 'titik-pantul-badan'
  readonly tinggi: number
  readonly mata: number
  /** Penanda di cermin, cm dari lantai. */
  readonly penanda: readonly number[]
  readonly meleset: readonly { readonly untuk: string; readonly pilih: number; readonly kode: string; readonly miskonsepsi?: string; readonly pesan: string }[]
  readonly pesanBelum: string
  readonly pesanLainnya: string
}

/** Kunci dihitung mesin: titik pantul di tengah antara titik badan dan mata. */
export const kunciBadan = (s: SpekTitikPantulBadan): Readonly<Record<BagianBadan, number>> => ({
  kaki: titikPantulTinggi(0, s.mata),
  ubun: titikPantulTinggi(s.tinggi, s.mata),
})

export function periksaTitikPantulBadan(
  spek: SpekTitikPantulBadan,
  jawab: Readonly<Record<BagianBadan, number | null>>,
): { readonly vonis: VonisDiag; readonly per: Readonly<Record<BagianBadan, boolean>> } {
  const k = kunciBadan(spek)
  const per = { kaki: jawab.kaki === k.kaki, ubun: jawab.ubun === k.ubun }
  if (jawab.kaki === null || jawab.ubun === null) return { vonis: salah('belum', spek.pesanBelum), per }
  if (per.kaki && per.ubun) return { vonis: { benar: true }, per }
  for (const b of ['kaki', 'ubun'] as const) {
    if (per[b]) continue
    const m = spek.meleset.find((x) => x.untuk === b && x.pilih === jawab[b])
    if (m) return { vonis: salah(m.kode, m.pesan, m.miskonsepsi), per }
  }
  return { vonis: salah('lainnya', spek.pesanLainnya), per }
}
