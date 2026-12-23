/**
 * Logika peraga #3 (O03): lampu titik, balok, dinding; tampak samping, cm.
 * Syarat kejujuran (06 §0.1 butir 2, M11-13): terang dinding dihitung
 * ANALITIK dari geometri lampu–balok–dinding dan TIDAK menerima jumlah
 * garis sebagai masukan. Garis yang digambar hanya ilustrasi.
 */
export const LAMPU = { x: 0, y: 16 } as const
export const DINDING_X = 100
export const DINDING_TINGGI = 40
export const BALOK = { x0: 55, x1: 60, tinggi: 12 } as const
export const PILIHAN_N = [3, 10, 30, 100, 300, 1000, 3000] as const

/** Batas atas bayang-bayang balok di dinding: garis lampu menyerempet sudut atas-belakang balok. */
export const BATAS_BAYANG = LAMPU.y + ((BALOK.tinggi - LAMPU.y) * DINDING_X) / BALOK.x1

export const diBayang = (y: number): boolean => y >= 0 && y < BATAS_BAYANG

/**
 * Terang dinding di tinggi y (0..1, relatif titik terdekat lampu):
 * E ∝ cos θ / r², nol di balik balok. Sengaja tanpa parameter jumlah garis.
 */
export function terangDinding(y: number): number {
  if (diBayang(y)) return 0
  const dx = DINDING_X - LAMPU.x
  const dy = y - LAMPU.y
  const r2 = dx * dx + dy * dy
  return ((dx * dx) / r2) * (dx / Math.sqrt(r2))
}

/** Profil terang dinding per 1 cm (dipakai tampilan dan tes). */
export const profilDinding = (): number[] => Array.from({ length: DINDING_TINGGI + 1 }, (_, y) => terangDinding(y))

export interface Garis {
  readonly x2: number
  readonly y2: number
  readonly kenaBalok: boolean
}

/** N garis contoh: arah di tengah N selang sudut yang sama, dari dasar sampai puncak dinding. */
export function garisContoh(n: number): Garis[] {
  const a0 = Math.atan2(0 - LAMPU.y, DINDING_X - LAMPU.x)
  const a1 = Math.atan2(DINDING_TINGGI - LAMPU.y, DINDING_X - LAMPU.x)
  const hasil: Garis[] = []
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0)
    const m = Math.tan(a)
    // kena muka depan balok?
    const yDepan = LAMPU.y + m * (BALOK.x0 - LAMPU.x)
    if (yDepan <= BALOK.tinggi && yDepan >= 0) {
      hasil.push({ x2: BALOK.x0, y2: yDepan, kenaBalok: true })
      continue
    }
    // kena atap balok?
    if (m < 0) {
      const xAtap = LAMPU.x + (BALOK.tinggi - LAMPU.y) / m
      if (xAtap >= BALOK.x0 && xAtap <= BALOK.x1) {
        hasil.push({ x2: xAtap, y2: BALOK.tinggi, kenaBalok: true })
        continue
      }
    }
    hasil.push({ x2: DINDING_X, y2: LAMPU.y + m * (DINDING_X - LAMPU.x), kenaBalok: false })
  }
  return hasil
}

/** Posisi awal semut: tepat di tengah dua garis teratas pada gambar 3 garis. */
export function semutAwal(): number {
  const g = garisContoh(3)
  return Math.round((g[1]!.y2 + g[2]!.y2) / 2)
}
