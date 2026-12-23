/**
 * Logika peraga #7 (O07): kamera lubang jarum, tampak samping + layar.
 * Satuan: jarak cm, ukuran lubang dan kabur mm.
 *  - Setiap titik panah membuat satu bercak berbentuk LUBANG di layar,
 *    terbalik terhadap lubang (garis lurus bersilang di lubang).
 *  - Lebar bercak geometris = d·(s+s′)/s.
 *  - Kabur difraksi sebagai SUKU MODEL (M11-18): 2,44·λ·s′/d, λ = 550 nm;
 *    lebar kabur = maks(keduanya). Di bawah ukuran ini "sinar saja tidak
 *    cukup" (label model), dibayar di #36.
 *  - Segitiga kembar (M11-19): h′/h = s′/s, dibaca sebagai "berapa kali".
 */
export const PANAH_TINGGI = 10
export const JARAK_BENDA = 30
export const LAYAR_MIN = 5
export const LAYAR_MAKS = 45
export const LAYAR_AWAL = 15
export const LAMBDA_MM = 550e-6
/** Pilihan ukuran lubang (mm), langkah kira-kira logaritmik. */
export const UKURAN_LUBANG = [0.2, 0.3, 0.5, 0.7, 1, 1.5, 2, 3, 5, 7, 10] as const
export const LUBANG_AWAL = 1
export type BentukLubang = 'bulat' | 'segitiga' | 'bintang'
export const BENTUK: readonly BentukLubang[] = ['bulat', 'segitiga', 'bintang']

/** Tinggi titik bayangan (cm) untuk titik benda setinggi y: terbalik. */
export const tinggiBayangan = (y: number, layar: number, s = JARAK_BENDA): number => (-y * layar) / s
export const perbesaran = (layar: number, s = JARAK_BENDA): number => layar / s

export const kaburGeometri = (dMm: number, layar: number, s = JARAK_BENDA): number => (dMm * (s + layar)) / s
export const kaburDifraksi = (dMm: number, layar: number): number => (2.44 * LAMBDA_MM * layar * 10) / dMm

export interface Kabur {
  readonly lebarMm: number
  readonly geometriMm: number
  readonly difraksiMm: number
  readonly dominan: 'geometri' | 'difraksi'
}

export function kabur(dMm: number, layar: number): Kabur {
  const g = kaburGeometri(dMm, layar)
  const f = kaburDifraksi(dMm, layar)
  return { lebarMm: Math.max(g, f), geometriMm: g, difraksiMm: f, dominan: f > g ? 'difraksi' : 'geometri' }
}

/** Ukuran lubang dengan kabur terkecil (minimum maks(g, f)) pada jarak layar ini. */
export function lubangTerbaik(layar: number): number {
  // g = f  ->  d² (s+s′)/s = 2,44 λ s′ ⇒ d = √(2,44 λ s′(mm) s/(s+s′))
  return Math.sqrt((2.44 * LAMBDA_MM * layar * 10 * JARAK_BENDA) / (JARAK_BENDA + layar))
}

/** Kecerahan relatif gambar: sebanding luas lubang, dinormalkan ke lubang 1 mm. */
export const kecerahan = (dMm: number): number => dMm * dMm

/** Bentuk lubang mulai "menang" (bercak cukup besar terhadap gambar) — naskah: ≥ 5 mm. */
export const AMBANG_BESAR = 5
export const AMBANG_KECIL = 0.3
export const TARGET_LAYAR = 30
export const TOLERANSI_LAYAR = 0.5
export const tahap3Tercapai = (layar: number): boolean => Math.abs(layar - TARGET_LAYAR) <= TOLERANSI_LAYAR + 1e-9

/** Poligon bentuk lubang, satuan: diameter = 1, berpusat di 0. */
export function poligonLubang(b: BentukLubang): readonly (readonly [number, number])[] {
  if (b === 'bulat') return Array.from({ length: 24 }, (_, i) => [0.5 * Math.cos((i * Math.PI) / 12), 0.5 * Math.sin((i * Math.PI) / 12)] as const)
  if (b === 'segitiga') return [0, 1, 2].map((i) => [0.5 * Math.cos(Math.PI / 2 + (i * 2 * Math.PI) / 3), 0.5 * Math.sin(Math.PI / 2 + (i * 2 * Math.PI) / 3)] as const)
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 0.5 : 0.2
    const a = Math.PI / 2 + (i * Math.PI) / 5
    return [r * Math.cos(a), r * Math.sin(a)] as const
  })
}

/* ---------- L1 (lewat-lubang) ---------- */
export type AturanLubang = 'lurus-terus' | 'mendatar-dari-lubang' | 'berhenti-di-lubang'
export type Pendaratan = 'atas' | 'tengah' | 'bawah'
export const ATURAN_LUBANG: readonly AturanLubang[] = ['lurus-terus', 'mendatar-dari-lubang', 'berhenti-di-lubang']
export const PENDARATAN: readonly Pendaratan[] = ['atas', 'tengah', 'bawah']

export interface JawabanLubang {
  readonly aturanA: AturanLubang | null
  readonly aturanB: AturanLubang | null
  readonly daratA: Pendaratan | null
  readonly daratB: Pendaratan | null
}

export type KodeLubang = 'belum-lengkap' | 'berhenti' | 'mendatar' | 'a-mendarat' | 'b-mendarat'
export type VonisLubang = { readonly benar: true } | { readonly benar: false; readonly kode: KodeLubang }

/** Dinilai eksak (kelas A): jumlah, arah, perpotongan; satu pesan, prioritas tertinggi. */
export function periksaLewatLubang(j: JawabanLubang): VonisLubang {
  if (!j.aturanA || !j.aturanB || !j.daratA || !j.daratB) return { benar: false, kode: 'belum-lengkap' }
  if (j.aturanA === 'berhenti-di-lubang' || j.aturanB === 'berhenti-di-lubang') return { benar: false, kode: 'berhenti' }
  if (j.aturanA === 'mendatar-dari-lubang' || j.aturanB === 'mendatar-dari-lubang') return { benar: false, kode: 'mendatar' }
  if (j.daratA !== 'bawah') return { benar: false, kode: 'a-mendarat' }
  if (j.daratB !== 'atas') return { benar: false, kode: 'b-mendarat' }
  return { benar: true }
}

/** L2: tinggi gambar pohon (cm) — pohon 6 m, jarak 30 m, layar 20 cm. */
export const SOAL_POHON = { tinggiM: 6, jarakM: 30, layarCm: 20 } as const
export const tinggiGambarPohonCm = (p = SOAL_POHON): number => (p.tinggiM * 100 * p.layarCm) / (p.jarakM * 100)
