/**
 * Logika peraga #2 (O02): tiga kartu berlubang, tampak samping.
 * Satuan cm, y diukur dari garis lubang (lubang kartu 1 dan 3 di y = 0).
 * Bohlam dianggap titik (dinyatakan di label model), jadi lintasan
 * cahaya adalah kipas garis lurus dari (0, 0). Cahaya yang lolos lubang 1
 * adalah kipas bersudut kecil; yang sampai ke dinding adalah irisan kipas
 * itu dengan "jendela sudut" lubang 2 dan lubang 3. Semuanya analitik:
 * tidak ada langkah waktu, tidak ada sampel acak.
 */
export const KARTU_X = [20, 40, 60] as const
export const DINDING_X = 100
/** Diameter lubang: 3 mm. */
export const LUBANG = 0.3
/** Batas geser kartu tengah (cm). */
export const GESER_MAKS = 3

type Selang = readonly [number, number]

const irisan = (a: Selang, b: Selang): Selang | null => {
  const lo = Math.max(a[0], b[0])
  const hi = Math.min(a[1], b[1])
  return hi > lo ? [lo, hi] : null
}

/** Jendela kemiringan (dy/dx dari bohlam) yang lolos lubang di x dengan pusat y. */
const jendela = (x: number, y: number): Selang => [(y - LUBANG / 2) / x, (y + LUBANG / 2) / x]

export interface HasilKartu {
  /** Fraksi cahaya lolos-lubang-1 yang sampai ke dinding (0..1). */
  readonly fraksi: number
  /** Bercak di dinding (selang y), atau null bila dinding gelap. */
  readonly bercakDinding: Selang | null
  /** Tempat berkas berhenti: 'dinding', atau kartu ke-2/ke-3 (indeks 1/2). */
  readonly berhentiDi: 'dinding' | 1 | 2
  /** Bercak di muka kartu tempat berkas berhenti (bila bukan dinding). */
  readonly bercakKartu: Selang | null
  /** Kemiringan tengah berkas yang lolos lubang 1 (untuk digambar). */
  readonly kipas: Selang
}

/** `geser` = posisi lubang kartu tengah relatif garis (cm, + = naik). */
export function telusuriKartu(geser: number): HasilKartu {
  const k1 = jendela(KARTU_X[0], 0)
  const penuh = k1[1] - k1[0]
  const k2 = irisan(k1, jendela(KARTU_X[1], geser))
  if (!k2) {
    return { fraksi: 0, bercakDinding: null, berhentiDi: 1, bercakKartu: [k1[0] * KARTU_X[1], k1[1] * KARTU_X[1]], kipas: k1 }
  }
  const k3 = irisan(k2, jendela(KARTU_X[2], 0))
  if (!k3) {
    return { fraksi: 0, bercakDinding: null, berhentiDi: 2, bercakKartu: [k2[0] * KARTU_X[2], k2[1] * KARTU_X[2]], kipas: k1 }
  }
  return { fraksi: (k3[1] - k3[0]) / penuh, bercakDinding: [k3[0] * DINDING_X, k3[1] * DINDING_X], berhentiDi: 'dinding', bercakKartu: null, kipas: k3 }
}

/** Titik terang "kembali" bila setidaknya separuh cahaya terbaik sampai dinding. */
export const AMBANG_KEMBALI = 0.5

export function titikKembali(geser: number): boolean {
  const terbaik = telusuriKartu(0).fraksi
  return telusuriKartu(geser).fraksi >= AMBANG_KEMBALI * terbaik
}

/** Pembulatan ke kisi 1 mm (snap), dibatasi rentang geser. */
export const snapMm = (y: number): number => Math.max(-GESER_MAKS, Math.min(GESER_MAKS, Math.round(y * 10) / 10))

/**
 * Latihan L1 (pilih-titik): bohlam 10 cm, lubang 6 cm pada kartu 30 cm,
 * dinding 60 cm. Tinggi titik kena dinding untuk garis bohlam -> lubang.
 */
export const SOAL_PILIH_TITIK = { bohlam: 10, kartuX: 30, lubang: 6, dindingX: 60 } as const

export function tinggiDiDinding(s: { readonly bohlam: number; readonly kartuX: number; readonly lubang: number; readonly dindingX: number }): number {
  return s.bohlam + ((s.lubang - s.bohlam) * s.dindingX) / s.kartuX
}

export type KandidatTitik = 't2' | 't6' | 't10' | 'rata'
export const KANDIDAT_TITIK: readonly KandidatTitik[] = ['t2', 't6', 't10', 'rata']
const TINGGI_KANDIDAT: Readonly<Record<Exclude<KandidatTitik, 'rata'>, number>> = { t2: 2, t6: 6, t10: 10 }

export const tinggiKandidat = (k: KandidatTitik): number | null => (k === 'rata' ? null : TINGGI_KANDIDAT[k])

/** Tinggi garis bohlam -> titik dinding (tinggi h) ketika melewati kartu. */
export function tinggiDiKartu(h: number, s = SOAL_PILIH_TITIK): number {
  return s.bohlam + ((h - s.bohlam) * s.kartuX) / s.dindingX
}

/** Garis bohlam -> titik h lolos lubang (lubang dianggap 0,5 cm lebarnya)? */
export const lewatLubang = (h: number, s = SOAL_PILIH_TITIK): boolean => Math.abs(tinggiDiKartu(h, s) - s.lubang) < 0.25

/** Dinilai eksak (kelas A): benar hanya bila garis ke titik itu lolos lubang. */
export function periksaPilihTitik(k: KandidatTitik): boolean {
  const h = tinggiKandidat(k)
  return h !== null && lewatLubang(h)
}
