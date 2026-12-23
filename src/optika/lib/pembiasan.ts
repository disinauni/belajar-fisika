import { derajat, radian, type Titik } from './sinar.js'

/**
 * Hitungan pembiasan bersama Unit 3 (#15-#21), di atas hukum yang sama
 * dengan mesin `sinar.ts`: n₁ sin θ₁ = n₂ sin θ₂. Semua sudut di sini
 * dalam DERAJAT terhadap garis normal (bentuk yang dibaca pelajar).
 */

/** Indeks bias bahan (cahaya kuning), tabel §0.1 naskah Unit 3. */
export const N_BAHAN = {
  udara: 1.0,
  air: 1.33,
  minyak: 1.47,
  kaca: 1.5,
  berlian: 2.42,
} as const

export type Bahan = keyof typeof N_BAHAN

/** Indeks kaca per warna (§0.1, dibulatkan dari kaca mahkota BK7). */
export const N_KACA_WARNA = {
  merah: 1.514,
  jingga: 1.516,
  kuning: 1.517,
  hijau: 1.519,
  biru: 1.524,
  ungu: 1.53,
} as const

/** Sudut bias (°) dari sudut datang θ₁ (°); null bila pemantulan sempurna. */
export function sudutBias(theta1: number, n1: number, n2: number): number | null {
  const s = (n1 * Math.sin(radian(theta1))) / n2
  if (s > 1 + 1e-12) return null
  return derajat(Math.asin(Math.min(1, s)))
}

/** Sudut kritis (°) dari n1 ke n2; null bila n2 ≥ n1 (tidak ada). */
export function sudutKritisDerajat(n1: number, n2: number): number | null {
  return n2 >= n1 ? null : derajat(Math.asin(n2 / n1))
}

/**
 * Widget "sudut dari sinus" (F3): titik pada jarak s dari normal di
 * lingkaran berjari-jari 1, sudutnya dibaca ke 0,1°. null bila s di luar
 * [0, 1] -- "tidak ada titik sejauh itu" (pintu ke sudut kritis, #20).
 */
export function sudutDariSinus(s: number): number | null {
  if (!Number.isFinite(s) || s < 0 || s > 1) return null
  return Math.round(derajat(Math.asin(s)) * 10) / 10
}

/**
 * Jalan cahaya dari `sumber` (di bawah permukaan y = yp, medium n) ke `mata`
 * (di atas, udara): titik P di permukaan yang memenuhi Snell. Dicari
 * dengan bagi dua (fungsi monoton di x). Inilah "pelacakan" yang membuat
 * koin tampak bergeser (#15, #19).
 */
export function titikBiasKeMata(sumber: Titik, mata: Titik, yp: number, n: number): Titik {
  // Kesalahan Snell sebagai fungsi x: n sin θ_air-bawah − sin θ_udara.
  const galat = (x: number) => {
    const dxB = x - sumber.x
    const dyB = yp - sumber.y
    const dxA = mata.x - x
    const dyA = mata.y - yp
    const sinB = dxB / Math.hypot(dxB, dyB)
    const sinA = dxA / Math.hypot(dxA, dyA)
    return n * sinB - sinA
  }
  let a = Math.min(sumber.x, mata.x)
  let b = Math.max(sumber.x, mata.x)
  if (a === b) return { x: a, y: yp }
  let ga = galat(a)
  for (let i = 0; i < 80; i++) {
    const m = (a + b) / 2
    const gm = galat(m)
    if (Math.sign(gm) === Math.sign(ga)) {
      a = m
      ga = gm
    } else b = m
  }
  return { x: (a + b) / 2, y: yp }
}

/** Perpotongan dua garis (p1 + t·d1, p2 + u·d2); null bila sejajar. */
export function potongGaris(p1: Titik, d1: Titik, p2: Titik, d2: Titik): Titik | null {
  const den = d1.x * d2.y - d1.y * d2.x
  if (Math.abs(den) < 1e-12) return null
  const t = ((p2.x - p1.x) * d2.y - (p2.y - p1.y) * d2.x) / den
  return { x: p1.x + t * d1.x, y: p1.y + t * d1.y }
}

/**
 * Bayangan maya sumber di bawah permukaan, dilihat mata berpupil selebar
 * `pupil` (tegak lurus garis pandang): dua sinar ke tepi pupil, ditarik
 * balik dari permukaan, berpotongan di bayangan. Mesin menghitung
 * perpotongan, bukan rumus h/n -- sehingga pandangan miring jujur (#19).
 */
export function bayanganSemu(sumber: Titik, mata: Titik, yp: number, n: number, pupil = 0.6) {
  const arah = { x: mata.x - sumber.x, y: mata.y - sumber.y }
  const p = Math.hypot(arah.x, arah.y)
  const tegak = { x: -arah.y / p, y: arah.x / p }
  const m1 = { x: mata.x + (tegak.x * pupil) / 2, y: mata.y + (tegak.y * pupil) / 2 }
  const m2 = { x: mata.x - (tegak.x * pupil) / 2, y: mata.y - (tegak.y * pupil) / 2 }
  const p1 = titikBiasKeMata(sumber, m1, yp, n)
  const p2 = titikBiasKeMata(sumber, m2, yp, n)
  const d1 = { x: p1.x - m1.x, y: p1.y - m1.y }
  const d2 = { x: p2.x - m2.x, y: p2.y - m2.y }
  const bayangan = potongGaris(p1, d1, p2, d2) ?? sumber
  return { bayangan, sinar: [{ mata: m1, P: p1 }, { mata: m2, P: p2 }] as const }
}
