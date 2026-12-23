import { biaskan, normalkan, pantulkan, titik, type Titik } from './sinar.js'

/**
 * Lensa sebagai dua permukaan bias (optika #22, O32; fitur F5a).
 *
 * Lensa bikonveks simetris berjari-jari kelengkungan R, setinggi 2h,
 * tebal tengah t = 2(R − √(R² − h²)) (tepi setipis nol). Untuk peraga,
 * lensa dijadikan `Medium` poligon (busur dicuplik halus) sehingga mesin
 * menghitung Snell EKSAK di kedua permukaan; untuk mode "satu bidang
 * tipis", f diturunkan dari rumus pembuat lensa (tidak ditampilkan).
 */
export interface BentukLensa {
  readonly R: number
  readonly h: number
}

export const tebalTengah = ({ R, h }: BentukLensa): number => 2 * (R - Math.sqrt(R * R - h * h))

/** Pusat kelengkungan permukaan depan (kiri) dan belakang (kanan), lensa berpusat di x = pusatX. */
export function pusatKelengkungan(b: BentukLensa, pusatX = 0): { readonly depan: Titik; readonly belakang: Titik } {
  const t = tebalTengah(b)
  return { depan: titik(pusatX - t / 2 + b.R, 0), belakang: titik(pusatX + t / 2 - b.R, 0) }
}

/** Poligon bikonveks (searah jarum jam), `n` cuplikan per busur. */
export function poligonBikonveks(b: BentukLensa, pusatX = 0, n = 48): Titik[] {
  const { depan, belakang } = pusatKelengkungan(b, pusatX)
  const R2 = b.R * b.R
  const pts: Titik[] = []
  for (let i = 0; i <= n; i++) {
    const y = b.h - (2 * b.h * i) / n
    pts.push(titik(depan.x - Math.sqrt(R2 - y * y), y))
  }
  for (let i = 1; i < n; i++) {
    const y = -b.h + (2 * b.h * i) / n
    pts.push(titik(belakang.x + Math.sqrt(R2 - y * y), y))
  }
  return pts
}

/**
 * Rumus pembuat lensa tipis simetris: 1/f = (n_lensa/n_sekitar − 1)·(2/R).
 * Negatif bila isi lensa lebih "renggang" dari sekitarnya (gelembung udara di air).
 * Infinity bila sama (tidak ada batas, tidak ada belokan).
 */
export function fPembuatLensa(nLensa: number, nSekitar: number, R: number): number {
  const k = (nLensa / nSekitar - 1) * (2 / R)
  return Math.abs(k) < 1e-12 ? Infinity : 1 / k
}

// ------------------------------------------------ instrumen SINAR-BIAS (#22 L1)

export type ArahNormal = 'ke-pusat' | 'mendatar' | 'tegak'
export type Belokan = 'mendekati-normal' | 'menjauhi-normal' | 'lurus' | 'tidak-ada'

export interface PilihanDuaPermukaan {
  readonly normal1: ArahNormal | null
  readonly normal2: ArahNormal | null
  readonly belok1: Belokan | null
  readonly belok2: Belokan | null
}

export const KUNCI_DUA_PERMUKAAN = { normal1: 'ke-pusat', normal2: 'ke-pusat', belok1: 'mendekati-normal', belok2: 'menjauhi-normal' } as const

export type KodeDuaPermukaan =
  | 'normal-kosong'
  | 'normal-mendatar'
  | 'normal-tegak'
  | 'belok-kosong'
  | 'belok1-menjauhi'
  | 'belok1-lurus'
  | 'belok1-tidak-ada'
  | 'belok2-mendekati'
  | 'belok2-lurus'
  | 'belok2-tidak-ada'

export type VonisDuaPermukaan = { readonly status: 'benar' } | { readonly status: 'salah'; readonly kode: KodeDuaPermukaan; readonly permukaan?: 1 | 2 }

export function periksaDuaPermukaan(p: PilihanDuaPermukaan): VonisDuaPermukaan {
  for (const [i, n] of [[1, p.normal1], [2, p.normal2]] as const) {
    if (n === null) return { status: 'salah', kode: 'normal-kosong', permukaan: i }
    if (n !== 'ke-pusat') return { status: 'salah', kode: n === 'mendatar' ? 'normal-mendatar' : 'normal-tegak', permukaan: i }
  }
  if (p.belok1 === null) return { status: 'salah', kode: 'belok-kosong', permukaan: 1 }
  if (p.belok2 === null) return { status: 'salah', kode: 'belok-kosong', permukaan: 2 }
  if (p.belok1 !== 'mendekati-normal')
    return { status: 'salah', kode: p.belok1 === 'menjauhi-normal' ? 'belok1-menjauhi' : p.belok1 === 'lurus' ? 'belok1-lurus' : 'belok1-tidak-ada', permukaan: 1 }
  if (p.belok2 !== 'menjauhi-normal')
    return { status: 'salah', kode: p.belok2 === 'mendekati-normal' ? 'belok2-mendekati' : p.belok2 === 'lurus' ? 'belok2-lurus' : 'belok2-tidak-ada', permukaan: 2 }
  return { status: 'benar' }
}

const dot = (a: Titik, b: Titik) => a.x * b.x + a.y * b.y

/**
 * Arah sesudah batas untuk satu pilihan belokan. Kandidat yang benar
 * secara fisis dihitung Snell; kandidat kualitatif lawannya dicerminkan
 * terhadap arah datang (simpangan sama besar ke sisi lain), supaya pelajar
 * melihat akibat pilihannya tanpa mesin "mengarang" sudut.
 */
export function arahSesudah(d: Titik, nrm: Titik, n1: number, n2: number, pilihan: Belokan): Titik {
  if (pilihan === 'lurus') return d
  if (pilihan === 'tidak-ada') return pantulkan(d, nrm)
  const fisis = biaskan(d, nrm, n1, n2) ?? normalkan(titik(-nrm.y, nrm.x))
  // sudut terhadap normal (garis), untuk menentukan sisi
  const nArah = dot(d, nrm) > 0 ? nrm : titik(-nrm.x, -nrm.y)
  const sudut = (v: Titik) => Math.acos(Math.min(1, Math.abs(dot(v, nArah))))
  const fisisMendekati = sudut(fisis) < sudut(d)
  const ingin = pilihan === 'mendekati-normal'
  if (fisisMendekati === ingin || Math.abs(sudut(fisis) - sudut(d)) < 1e-9) return fisis
  // cerminkan simpangan: putar d sebesar −(fisis − d)
  const a = Math.atan2(d.y, d.x)
  const b = Math.atan2(fisis.y, fisis.x)
  const sel = Math.atan2(Math.sin(b - a), Math.cos(b - a))
  return titik(Math.cos(a - sel), Math.sin(a - sel))
}

export interface JalurDuaPermukaan {
  readonly titik: readonly Titik[]
  /** Arah akhir (sesudah permukaan kedua), bila sampai. */
  readonly arahAkhir: Titik | null
  readonly p1: Titik
  readonly p2: Titik | null
  readonly normal1: Titik
  readonly normal2: Titik | null
}

/** Sinar mendatar setinggi y dari kiri melewati lensa kaca (n) di udara, mengikuti pilihan pelajar. */
export function jalurDuaPermukaan(b: BentukLensa, y: number, nLensa: number, belok1: Belokan, belok2: Belokan | null, xMulai: number): JalurDuaPermukaan {
  const { depan, belakang } = pusatKelengkungan(b)
  const R = b.R
  const p1 = titik(depan.x - Math.sqrt(R * R - y * y), y)
  const n1 = normalkan(titik(p1.x - depan.x, p1.y - depan.y)) // menghadap ke luar (kiri)
  const d0 = titik(1, 0)
  const d1 = arahSesudah(d0, n1, 1, nLensa, belok1)
  // potong dengan busur belakang (lingkaran pusat `belakang`, sisi kanan)
  let p2: Titik | null = null
  if (d1.x > 0) {
    const oc = titik(p1.x - belakang.x, p1.y - belakang.y)
    const B = dot(oc, d1)
    const C = dot(oc, oc) - R * R
    const disk = B * B - C
    if (disk >= 0) {
      const t = -B + Math.sqrt(disk)
      if (t > 1e-9) p2 = titik(p1.x + d1.x * t, p1.y + d1.y * t)
    }
  }
  if (p2 === null || belok2 === null || Math.abs(p2.y) > b.h + 1e-9) {
    return { titik: [titik(xMulai, y), p1, ...(p2 ? [p2] : [titik(p1.x + d1.x * 6, p1.y + d1.y * 6)])], arahAkhir: null, p1, p2, normal1: n1, normal2: p2 ? normalkan(titik(p2.x - belakang.x, p2.y - belakang.y)) : null }
  }
  const n2 = normalkan(titik(p2.x - belakang.x, p2.y - belakang.y))
  const d2 = arahSesudah(d1, n2, nLensa, 1, belok2)
  return { titik: [titik(xMulai, y), p1, p2], arahAkhir: d2, p1, p2, normal1: n1, normal2: n2 }
}
