import { N_BAHAN, titikBiasKeMata } from './pembiasan.js'
import type { Titik } from './sinar.js'

/**
 * Peraga #15 (O24 ⊕ O08): cangkir buram dilihat melintang, koin di dasar,
 * mata tetap di kiri atas. Satuan cm. Koin "terlihat" bila ada jalan cahaya
 * dari koin ke mata yang lolos di atas bibir kiri cangkir; jalan itu
 * dihitung dengan Snell (`titikBiasKeMata`), bukan dikarang.
 *
 * Isi cangkir (O08): air & kaca = tembus (n berbeda), kertas minyak = baur
 * (cahaya lewat tapi arahnya diacak), kayu = tak tembus.
 */
export const CANGKIR = { lebar: 8, tinggi: 8, dinding: 0.5 } as const
export const MATA_CANGKIR: Titik = { x: -11, y: 21 }
export const KOIN = { kiri: 3.4, kanan: 5.2, y: 0.15 } as const

export type IsiCangkir = 'air' | 'kaca' | 'kertas' | 'kayu'
export const SEMUA_ISI: readonly IsiCangkir[] = ['air', 'kaca', 'kertas', 'kayu']
export type Kejelasan = 'jelas' | 'kabur' | 'tidak'

/** Tinggi isi maksimum (sedikit di bawah bibir). */
export const ISI_MAKS = 7.6

const nIsi = (isi: IsiCangkir): number => (isi === 'kaca' ? N_BAHAN.kaca : isi === 'air' ? N_BAHAN.air : 1)

export interface JalanKoin {
  /** Titik di koin tempat cahaya berangkat. */
  readonly dari: Titik
  /** Titik belok di permukaan isi (null bila cangkir kosong/tanpa belok). */
  readonly belok: Titik | null
  /** Lolos di atas bibir cangkir? */
  readonly lolos: boolean
  /** Sudut elevasi (°) arah datang di mata, untuk inset (negatif = ke bawah). */
  readonly elevasi: number
}

/** Elevasi garis dari mata ke bibir kiri cangkir (°): di bawah ini tertutup. */
export const ELEVASI_BIBIR = (Math.atan2(CANGKIR.tinggi - MATA_CANGKIR.y, 0 - MATA_CANGKIR.x) * 180) / Math.PI

/** Jalan cahaya dari satu titik koin ke mata. */
export function jalanDariKoin(x: number, tinggiIsi: number, isi: IsiCangkir): JalanKoin {
  const dari = { x, y: KOIN.y }
  const n = nIsi(isi)
  const adaBelok = tinggiIsi > 0.05 && n !== 1
  const belok = adaBelok ? titikBiasKeMata(dari, MATA_CANGKIR, tinggiIsi, n) : null
  const pangkal = belok ?? dari
  // Garis udara pangkal -> mata, tinggi di x = 0 (bibir kiri).
  const t = (0 - pangkal.x) / (MATA_CANGKIR.x - pangkal.x)
  const yDiBibir = pangkal.y + t * (MATA_CANGKIR.y - pangkal.y)
  const lolos = yDiBibir >= CANGKIR.tinggi && (belok === null || (belok.x >= 0 && belok.x <= CANGKIR.lebar))
  const elevasi = (Math.atan2(pangkal.y - MATA_CANGKIR.y, pangkal.x - MATA_CANGKIR.x) * 180) / Math.PI
  return { dari, belok, lolos, elevasi }
}

export interface Pandangan {
  readonly kejelasan: Kejelasan
  /** Bagian koin yang lolos (0..1). */
  readonly bagian: number
  /** Elevasi tepi kanan koin yang tampak relatif terhadap bibir (°); >0 = di atas bibir. */
  readonly naik: number
  /** Idem untuk tepi kiri koin (selalu lebih rendah dari tepi kanan). */
  readonly naikKiri: number
  /** Jalan cahaya yang digambar (tepi kanan koin). */
  readonly jalan: JalanKoin
}

const SAMPEL = 13

/** Apa yang terlihat dari mata untuk tinggi isi dan jenis isi tertentu. */
export function lihatKoin(tinggiIsi: number, isi: IsiCangkir): Pandangan {
  const h = Math.max(0, Math.min(ISI_MAKS, tinggiIsi))
  let lolos = 0
  for (let i = 0; i < SAMPEL; i++) {
    const x = KOIN.kiri + ((KOIN.kanan - KOIN.kiri) * i) / (SAMPEL - 1)
    if (jalanDariKoin(x, h, isi).lolos) lolos++
  }
  const jalan = jalanDariKoin(KOIN.kanan, h, isi)
  const naik = jalan.elevasi - ELEVASI_BIBIR
  const naikKiri = jalanDariKoin(KOIN.kiri, h, isi).elevasi - ELEVASI_BIBIR
  // Isi yang belum menutup koin tidak berpengaruh; isi yang menutupnya
  // menentukan nasib cahaya.
  const tertutupIsi = h > KOIN.y + 0.05
  let bagian = lolos / SAMPEL
  let kejelasan: Kejelasan
  if (tertutupIsi && isi === 'kayu') {
    kejelasan = 'tidak'
    bagian = 0
  } else if (tertutupIsi && isi === 'kertas') {
    // Baur: cahaya keluar ke segala arah dari permukaan di atas koin.
    // Terlihat (kabur) bila bagian permukaan itu tampak di atas bibir.
    const t = (0 - KOIN.kanan) / (MATA_CANGKIR.x - KOIN.kanan)
    const tampak = h + t * (MATA_CANGKIR.y - h) >= CANGKIR.tinggi
    kejelasan = tampak ? 'kabur' : 'tidak'
    bagian = tampak ? 1 : 0
  } else kejelasan = bagian === 0 ? 'tidak' : 'jelas'
  return { kejelasan, bagian, naik, naikKiri, jalan }
}

/** Tinggi air terkecil (cm) saat koin pertama kali muncul -- untuk tes & penanda. */
export function tinggiMuncul(isi: IsiCangkir = 'air', langkah = 0.05): number | null {
  for (let h = 0; h <= ISI_MAKS + 1e-9; h += langkah) if (lihatKoin(h, isi).bagian > 0) return h
  return null
}

/** Sinar baur (kertas minyak): arah acak dengan benih tetap, supaya gambar stabil. */
export function arahBaur(jumlah: number, benih = 7): readonly number[] {
  let s = benih
  const acak = () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
  return Array.from({ length: jumlah }, () => 20 + acak() * 140)
}
