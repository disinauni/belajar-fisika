import { mulberry32 } from '../../inti/lib/rng.js'
import type { Titik } from './sinar.js'

/**
 * Geometri analitik Unit 2 optika (#8–#14): normal, sudut, cermin datar.
 * Semua sudut dalam DERAJAT, arah diukur dari sumbu +x (lantai/kanan),
 * berlawanan arah jarum jam, y ke atas -- konvensi yang sama dengan
 * sinar.ts dan MejaOptik. Tidak ada langkah waktu: setiap keadaan peraga
 * dihitung tertutup dari posisi benda (06 §0.1 butir 1), sehingga yang
 * digambar dan yang dinilai berasal dari rumus yang sama.
 */

export const norm360 = (d: number): number => ((d % 360) + 360) % 360

/** Selisih dua arah, 0..180. */
export const selisihArah = (a: number, b: number): number => {
  const d = norm360(a - b)
  return d > 180 ? 360 - d : d
}

/** Selisih dua GARIS (tanpa arah), 0..90. */
export const selisihGaris = (a: number, b: number): number => {
  const d = selisihArah(a, b)
  return d > 90 ? 180 - d : d
}

const RAD = Math.PI / 180

export const titikArah = (asal: Titik, arah: number, jarak: number): Titik => ({
  x: asal.x + Math.cos(arah * RAD) * jarak,
  y: asal.y + Math.sin(arah * RAD) * jarak,
})

export const arahKe = (a: Titik, b: Titik): number => norm360(Math.atan2(b.y - a.y, b.x - a.x) / RAD)

export const jarak = (a: Titik, b: Titik): number => Math.hypot(b.x - a.x, b.y - a.y)

/**
 * Arah sinar pantul. `keSumber` = arah DARI titik kena KE sumber (bukan arah
 * rambat), `normal` = arah normal di sisi datangnya cahaya. Hukum i = r:
 * sinar pantul adalah cermin `keSumber` terhadap garis normal.
 */
export const arahPantul = (keSumber: number, normal: number): number => norm360(2 * normal - keSumber)

/** Sudut datang (0..90) dari arah ke sumber dan arah normal. */
export const sudutDatang = (keSumber: number, normal: number): number => selisihArah(keSumber, normal)

/** Cerminkan titik p terhadap garis lewat a–b (refleksi sebagai transformasi rigid, geo.G08). */
export function cerminkanTitik(p: Titik, a: Titik, b: Titik): Titik {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)
  const kaki = { x: a.x + t * dx, y: a.y + t * dy }
  return { x: 2 * kaki.x - p.x, y: 2 * kaki.y - p.y }
}

/** Perpotongan garis p1–p2 dengan ruas a–b; null kalau di luar ruas atau sejajar. */
export function potongRuas(p1: Titik, p2: Titik, a: Titik, b: Titik): Titik | null {
  const r = { x: p2.x - p1.x, y: p2.y - p1.y }
  const s = { x: b.x - a.x, y: b.y - a.y }
  const den = r.x * s.y - r.y * s.x
  if (Math.abs(den) < 1e-12) return null
  const u = ((a.x - p1.x) * r.y - (a.y - p1.y) * r.x) / den
  if (u < -1e-9 || u > 1 + 1e-9) return null
  const t = ((a.x - p1.x) * s.y - (a.y - p1.y) * s.x) / den
  return { x: p1.x + t * r.x, y: p1.y + t * r.y }
}

/** Perpotongan dua garis tak berhingga (titik + arah derajat); null kalau sejajar. */
export function potongGaris(p: Titik, arahP: number, q: Titik, arahQ: number): Titik | null {
  const r = { x: Math.cos(arahP * RAD), y: Math.sin(arahP * RAD) }
  const s = { x: Math.cos(arahQ * RAD), y: Math.sin(arahQ * RAD) }
  const den = r.x * s.y - r.y * s.x
  if (Math.abs(den) < 1e-12) return null
  const t = ((q.x - p.x) * s.y - (q.y - p.y) * s.x) / den
  return { x: p.x + t * r.x, y: p.y + t * r.y }
}

/**
 * Titik di cermin tempat sinar dari `benda` memantul masuk ke `mata`
 * (metode bayangan: garis mata → bayangan benda memotong cermin). null
 * kalau titik itu jatuh di luar cermin: mata tidak melihat bayangannya.
 */
export function titikKenaKeMata(benda: Titik, mata: Titik, a: Titik, b: Titik): Titik | null {
  return potongRuas(mata, cerminkanTitik(benda, a, b), a, b)
}

// ---------------------------------------------------------------- #8 O09

/**
 * Punggung sendok: busur cembung berjari-jari 12 cm, pusat (0, 0) tidak
 * ditampilkan. Lima titik kena dipilih supaya arah siku di setiap titik
 * kelipatan 15° (normal permukaan cembung = arah radial keluar).
 */
export const SENDOK = { jari: 12, sudutTitik: [60, 75, 90, 105, 120] as const, langkahJarum: 15 }

export function titikSendok(i: number): { readonly p: Titik; readonly normal: number; readonly singgung: number } {
  const s = SENDOK.sudutTitik[Math.max(0, Math.min(SENDOK.sudutTitik.length - 1, i))] ?? 90
  return { p: titikArah({ x: 0, y: 0 }, s, SENDOK.jari), normal: s, singgung: norm360(s - 90) }
}

/** Bacaan busur: seberapa jauh jarum diputar dari permukaan (0..180), dari arah singgung. */
export const bacaanJarum = (arahJarum: number, singgung: number): number => norm360(arahJarum - singgung)

/** Jarum dijaga tetap di sisi luar permukaan (bacaan 0..180), snap kelipatan langkah. */
export function jepitJarum(arahJarum: number, singgung: number, langkah = SENDOK.langkahJarum): number {
  let b = Math.round(bacaanJarum(arahJarum, singgung) / langkah) * langkah
  if (b > 180 && b < 270) b = 180
  else if (b >= 270) b = 0
  return norm360(singgung + b)
}

// --------------------------------------------------------------- #9 O10

/**
 * Laser dan busur: cermin mendatar, titik kena di (0, 0), normal ke atas
 * (90°). Laser berada di kiri atas pada lingkaran berpusat di titik kena,
 * jadi sudut datang i langsung menentukan letaknya: arah ke laser 90° + i.
 */
export const arahKeLaser = (i: number): number => 90 + i
export const arahPantulLaser = (i: number): number => arahPantul(arahKeLaser(i), 90)

// --------------------------------------------------------------- #10 O11

/** Sebaran: rentang = terbesar − terkecil; rata-rata aritmetika. */
export const rentang = (xs: readonly number[]): number => (xs.length === 0 ? 0 : Math.max(...xs) - Math.min(...xs))
export const rataRata = (xs: readonly number[]): number => (xs.length === 0 ? 0 : xs.reduce((a, b) => a + b, 0) / xs.length)

export interface Percobaan {
  /** Tengah bercak sebenarnya (sudut pantul + geser dudukan), derajat. */
  readonly tengah: number
  /** Posisi awal penanda baca (supaya mengklik "catat" tanpa membaca tetap tidak menghasilkan angka kembar). */
  readonly penandaAwal: number
}

/**
 * Delapan nyala laser. Dudukan bergeser tiap kali disentuh: tengah bercak
 * = sudut benar + derau Gauss (σ = 0,7°, Box–Muller atas mulberry32(seed)).
 * `sigmaBercak` menambah ketidakrataan profil bercak: makin lebar berkas,
 * makin jauh titik paling terang dari sumbu berkas (σ sebanding lebar).
 * Penanda baca mulai 2–5° dari tengah, di sisi acak.
 */
export function buatPercobaan(seed: number, banyak: number, sudutBenar = 43, sigma = 0.7, sigmaBercak = 0): Percobaan[] {
  const acak = mulberry32(seed)
  const gauss = () => {
    const u1 = Math.max(acak(), 1e-12)
    const u2 = acak()
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  }
  const hasil: Percobaan[] = []
  for (let k = 0; k < banyak; k++) {
    const z = gauss()
    const zb = sigmaBercak > 0 ? gauss() : 0
    const tengah = Math.round((sudutBenar + z * sigma + zb * sigmaBercak) * 100) / 100
    const geser = (2 + acak() * 3) * (acak() < 0.5 ? -1 : 1)
    hasil.push({ tengah, penandaAwal: Math.round((tengah + geser) * 10) / 10 })
  }
  return hasil
}

/** Setengah lebar bercak di kertas busur (derajat) untuk lebar berkas mm: 4 mm → ±3°, 1 mm → ±0,75°. */
export const setengahLebarBercak = (lebarMm: number): number => lebarMm * 0.75

/** σ ketidakrataan bercak (derajat) untuk lebar berkas mm. */
export const sigmaBercak = (lebarMm: number): number => 0.3 * setengahLebarBercak(lebarMm)

// --------------------------------------------------------------- #11 O12

/**
 * Cermin yang bisa diputar di poros (0, 0). Laser tetap di arah 150° dari
 * poros. Cermin diputar Δ dari mendatar → normal 90° + Δ → sinar pantul
 * 30° + 2Δ. Inilah "10° jadi 20°" yang ditebak.
 */
export const CERMIN_PUTAR = { arahLaser: 150, deltaMin: -15, deltaMaks: 17 }
export const normalCerminPutar = (delta: number): number => 90 + delta
export const pantulCerminPutar = (delta: number): number => arahPantul(CERMIN_PUTAR.arahLaser, normalCerminPutar(delta))
export const datangCerminPutar = (delta: number): number => sudutDatang(CERMIN_PUTAR.arahLaser, normalCerminPutar(delta))

// --------------------------------------------------------------- #14 O15

/**
 * Medan pandang cermin datar vertikal (tampak samping, tinggi dari lantai
 * dalam cm). Sinar dari titik badan setinggi h memantul ke mata setinggi m
 * di (h + m) / 2, BERAPA PUN jaraknya ke cermin.
 */
export const titikPantulTinggi = (h: number, mata: number): number => (h + mata) / 2

/** Bagian badan yang terlihat untuk bukaan cermin [bawah, atas]: [2·bawah − m, 2·atas − m]. */
export const rentangTerlihat = (mata: number, bawah: number, atas: number): { readonly dari: number; readonly sampai: number } => ({
  dari: 2 * bawah - mata,
  sampai: 2 * atas - mata,
})

/** Seluruh badan [0, tinggi] terlihat? */
export const seluruhBadanTerlihat = (tinggi: number, mata: number, bawah: number, atas: number): boolean => {
  const r = rentangTerlihat(mata, bawah, atas)
  return r.dari <= 0 + 1e-9 && r.sampai >= tinggi - 1e-9
}
