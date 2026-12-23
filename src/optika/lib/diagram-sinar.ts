import { bayanganLensa } from './vergensi.js'

/**
 * Diagram sinar terstruktur kelas A (M12, 05 §2.5): pelajar memilih ATURAN
 * PRODUKSI (masuk → keluar) dari palet tertutup, mesin yang menggambar
 * garisnya. Dinilai eksak: aturan, jumlah, jenis garis, wilayah, sifat.
 *
 * Generik untuk lensa DAN cermin lengkung (Unit 4 memakai lensa; Unit 5
 * memakai palet cermin dan elemen yang sama). Geometri di sini memakai
 * koordinat dunia: elemen di x = 0, sumbu di y = 0, benda di kiri (x < 0),
 * cahaya datang dari kiri. Satuan panjang bebas (soal memakai cm).
 *
 * Konvensi tanda letak bayangan mengikuti vergensi.ts: x′ > 0 = nyata.
 * Untuk cermin, bayangan nyata ada di DEPAN (kiri), jadi koordinat ruangnya
 * −x′; fungsi `bayanganKunci` mengembalikan keduanya.
 */
export type ElemenDiagram = 'lensa-cembung' | 'lensa-cekung' | 'cermin-cekung' | 'cermin-cembung'
export type Masuk = 'sejajar-sumbu' | 'lewat-F-depan' | 'menuju-F-belakang' | 'menuju-pusat-optik' | 'lewat-C' | 'menuju-C'
export type Keluar = 'lewat-F-belakang' | 'seolah-dari-F-depan' | 'sejajar-sumbu' | 'lurus' | 'balik-pada-dirinya' | 'lewat-F-depan' | 'seolah-dari-F-belakang'

export type Wilayah =
  | 'di-luar-2F'
  | 'di-2F'
  | 'antara-F-2F'
  | 'tak-hingga'
  | 'sisi-benda-maya'
  | 'antara-F-dan-lensa-sisi-benda'
  | 'di-luar-F-sisi-benda'
  | 'antara-F-dan-C'
  | 'di-C'
  | 'di-luar-C'
  | 'di-balik-cermin'
  | 'di-balik-cermin-dalam-f'

export interface SifatBayangan {
  readonly jenis: 'nyata' | 'maya'
  readonly tegak: 'tegak' | 'terbalik'
  readonly ukuran: 'diperbesar' | 'sama' | 'diperkecil'
}

export type DimensiNilai = 'sinar' | 'jenis-garis' | 'wilayah' | 'sifat'

export interface SpekDiagram {
  readonly elemen: ElemenDiagram
  /** |f| (tanda diturunkan dari elemen). */
  readonly f: number
  /** Jarak benda dari elemen, positif. */
  readonly jarakBenda: number
  /** Tinggi panah benda (tampilan saja). */
  readonly tinggiBenda: number
  readonly minimalSinar: 2 | 3
  readonly nilai: readonly DimensiNilai[]
  /** Pilihan wilayah yang ditawarkan (kunci harus ada di sini bila 'wilayah' dinilai). */
  readonly pilihanWilayah?: readonly Wilayah[]
  readonly miskonsepsiYangDitanam?: readonly string[]
  /** id instrumen penawar (lint: wajib ada bila miskonsepsiYangDitanam ada). */
  readonly penawar?: string
}

export interface SinarSiswa {
  readonly masuk: Masuk
  readonly keluar: Keluar
  readonly perpanjanganMaya: boolean
}

export const adalahLensa = (e: ElemenDiagram): boolean => e === 'lensa-cembung' || e === 'lensa-cekung'
const konvergen = (e: ElemenDiagram): boolean => e === 'lensa-cembung' || e === 'cermin-cekung'

/** Panjang fokus bertanda (konvergen positif). */
export const fBertanda = (s: Pick<SpekDiagram, 'elemen' | 'f'>): number => (konvergen(s.elemen) ? Math.abs(s.f) : -Math.abs(s.f))

/** Aturan sah per elemen (05 §2.5, 07 §1.2 G2/G3). */
export const ATURAN: Readonly<Record<ElemenDiagram, readonly (readonly [Masuk, Keluar])[]>> = {
  'lensa-cembung': [
    ['sejajar-sumbu', 'lewat-F-belakang'],
    ['lewat-F-depan', 'sejajar-sumbu'],
    ['menuju-pusat-optik', 'lurus'],
  ],
  'lensa-cekung': [
    ['sejajar-sumbu', 'seolah-dari-F-depan'],
    ['menuju-F-belakang', 'sejajar-sumbu'],
    ['menuju-pusat-optik', 'lurus'],
  ],
  'cermin-cekung': [
    ['sejajar-sumbu', 'lewat-F-depan'],
    ['lewat-F-depan', 'sejajar-sumbu'],
    ['lewat-C', 'balik-pada-dirinya'],
  ],
  'cermin-cembung': [
    ['sejajar-sumbu', 'seolah-dari-F-belakang'],
    ['menuju-F-belakang', 'sejajar-sumbu'],
    ['menuju-C', 'balik-pada-dirinya'],
  ],
}

/** Kosakata palet yang ditawarkan per jenis elemen (tertutup, termasuk pengecoh). */
export const PALET: Readonly<Record<'lensa' | 'cermin', { readonly masuk: readonly Masuk[]; readonly keluar: readonly Keluar[] }>> = {
  lensa: {
    masuk: ['sejajar-sumbu', 'lewat-F-depan', 'menuju-F-belakang', 'menuju-pusat-optik'],
    keluar: ['lewat-F-belakang', 'seolah-dari-F-depan', 'sejajar-sumbu', 'lurus', 'balik-pada-dirinya'],
  },
  cermin: {
    masuk: ['sejajar-sumbu', 'lewat-F-depan', 'menuju-F-belakang', 'lewat-C', 'menuju-C'],
    keluar: ['lewat-F-depan', 'seolah-dari-F-belakang', 'sejajar-sumbu', 'balik-pada-dirinya', 'lurus'],
  },
}

export const paletUntuk = (e: ElemenDiagram) => PALET[adalahLensa(e) ? 'lensa' : 'cermin']

/** Pasangan salah yang dikenal → id miskonsepsi (pesannya di konten). */
export function miskonsepsiPasangan(e: ElemenDiagram, s: Pick<SinarSiswa, 'masuk' | 'keluar'>): string | undefined {
  if (adalahLensa(e)) {
    if (s.keluar === 'balik-pada-dirinya' || s.masuk === 'lewat-C' || s.masuk === 'menuju-C') return 'mis.palet-cermin-di-lensa'
    if (s.masuk === 'menuju-pusat-optik' && s.keluar !== 'lurus') return 'mis.pusat-optik-membiaskan'
    if (e === 'lensa-cekung' && s.masuk === 'sejajar-sumbu' && s.keluar === 'lewat-F-belakang') return 'mis.cekung-dianggap-memusatkan'
    if (e === 'lensa-cembung' && s.masuk === 'sejajar-sumbu' && s.keluar === 'seolah-dari-F-depan') return 'mis.cembung-dianggap-menyebar'
    if (e === 'lensa-cekung' && s.masuk === 'lewat-F-depan') return 'mis.cekung-palet-cembung'
    if (e === 'lensa-cembung' && s.masuk === 'menuju-F-belakang') return 'mis.cembung-palet-cekung'
    return undefined
  }
  if ((s.masuk === 'lewat-C' || s.masuk === 'menuju-C') && s.keluar === 'lurus') return 'mis.sinar-C-tak-dipantulkan'
  if (e === 'cermin-cekung' && s.masuk === 'sejajar-sumbu' && s.keluar === 'seolah-dari-F-belakang') return 'mis.cekung-cermin-seperti-lensa'
  if (s.keluar === 'lurus') return 'mis.cermin-meneruskan'
  return undefined
}

export const aturanSah = (e: ElemenDiagram, s: Pick<SinarSiswa, 'masuk' | 'keluar'>): boolean =>
  ATURAN[e].some(([m, k]) => m === s.masuk && k === s.keluar)

export interface BayanganKunci {
  /** x′ konvensi vergensi (positif = nyata); Infinity bila tak hingga. */
  readonly xAksen: number
  /** Koordinat ruang bayangan (cermin: nyata di kiri). */
  readonly xRuang: number
  readonly m: number
  readonly wilayah: Wilayah
  readonly sifat: SifatBayangan
}

const EPS_REL = 1e-6

/** Wilayah & sifat kunci dari persamaan vergensi (bukan dari pilihan pelajar). */
export function bayanganKunci(s: Pick<SpekDiagram, 'elemen' | 'f' | 'jarakBenda'>): BayanganKunci {
  const f = fBertanda(s)
  const h = bayanganLensa(-Math.abs(s.jarakBenda), f)
  const lensa = adalahLensa(s.elemen)
  const af = Math.abs(f)
  const x = h.sAksen
  let wilayah: Wilayah
  if (!Number.isFinite(x)) wilayah = 'tak-hingga'
  else if (x > 0) {
    const dekat = (a: number, b: number) => Math.abs(a - b) <= EPS_REL * Math.max(1, Math.abs(b))
    if (dekat(x, 2 * af)) wilayah = lensa ? 'di-2F' : 'di-C'
    else if (x > 2 * af) wilayah = lensa ? 'di-luar-2F' : 'di-luar-C'
    else wilayah = lensa ? 'antara-F-2F' : 'antara-F-dan-C'
  } else if (lensa) {
    if (s.elemen === 'lensa-cekung') wilayah = -x < af ? 'antara-F-dan-lensa-sisi-benda' : 'di-luar-F-sisi-benda'
    else wilayah = 'sisi-benda-maya'
  } else wilayah = s.elemen === 'cermin-cembung' && -x < af ? 'di-balik-cermin-dalam-f' : 'di-balik-cermin'
  const m = h.m
  const am = Math.abs(m)
  const sifat: SifatBayangan = {
    jenis: x > 0 ? 'nyata' : 'maya',
    tegak: m > 0 ? 'tegak' : 'terbalik',
    ukuran: Math.abs(am - 1) <= EPS_REL ? 'sama' : am > 1 ? 'diperbesar' : 'diperkecil',
  }
  return { xAksen: x, xRuang: lensa ? x : -x, m, wilayah, sifat }
}

// ---------------------------------------------------------------- geometri

export interface P2 {
  readonly x: number
  readonly y: number
}

export interface GeometriSinar {
  /** Dari ujung benda ke elemen (garis penuh). */
  readonly datang: readonly [P2, P2]
  /** Sesudah elemen (garis penuh), arah satuan dan titik awal di elemen. */
  readonly pergiDari: P2
  readonly pergiArah: P2
  /** Titik semu tempat sinar keluar "seolah" berasal (bila aturannya menyebut ini). */
  readonly titikSemu?: P2
}

const norm = (p: P2): P2 => {
  const l = Math.hypot(p.x, p.y)
  return l === 0 ? p : { x: p.x / l, y: p.y / l }
}

/**
 * Titik-titik khas elemen (koordinat ruang): F depan (sisi benda), F belakang,
 * C depan/belakang (cermin; untuk lensa 2F).
 */
export function titikKhas(s: Pick<SpekDiagram, 'elemen' | 'f'>) {
  const af = Math.abs(s.f)
  return { Fdepan: { x: -af, y: 0 }, Fbelakang: { x: af, y: 0 }, Cdepan: { x: -2 * af, y: 0 }, Cbelakang: { x: 2 * af, y: 0 } }
}

/**
 * Menggambar satu aturan (sah atau tidak) secara kualitatif: mesin tidak
 * menilai di sini, hanya menerjemahkan kata menjadi garis, supaya pelajar
 * MELIHAT akibat pilihan yang salah (mis. sinar pusat yang dibelokkan).
 */
export function geometriSinar(s: Pick<SpekDiagram, 'elemen' | 'f' | 'jarakBenda' | 'tinggiBenda'>, sinar: Pick<SinarSiswa, 'masuk' | 'keluar'>): GeometriSinar {
  const k = titikKhas(s)
  const ujung: P2 = { x: -Math.abs(s.jarakBenda), y: s.tinggiBenda }
  const lensa = adalahLensa(s.elemen)
  // Titik bidik masuk: garis dari ujung lewat titik ini sampai x = 0.
  const bidik: P2 | null =
    sinar.masuk === 'sejajar-sumbu'
      ? null
      : sinar.masuk === 'lewat-F-depan'
        ? k.Fdepan
        : sinar.masuk === 'menuju-F-belakang'
          ? k.Fbelakang
          : sinar.masuk === 'menuju-pusat-optik'
            ? { x: 0, y: 0 }
            : sinar.masuk === 'lewat-C'
              ? k.Cdepan
              : k.Cbelakang
  let tiba: P2
  if (bidik === null) tiba = { x: 0, y: ujung.y }
  else if (Math.abs(bidik.x - ujung.x) < 1e-12) tiba = { x: 0, y: ujung.y }
  else {
    const t = (0 - ujung.x) / (bidik.x - ujung.x)
    tiba = { x: 0, y: ujung.y + t * (bidik.y - ujung.y) }
  }
  const arahDatang = norm({ x: tiba.x - ujung.x, y: tiba.y - ujung.y })
  const maju = lensa ? 1 : -1 // arah x sesudah elemen
  let arah: P2
  let titikSemu: P2 | undefined
  switch (sinar.keluar) {
    case 'lewat-F-belakang':
      arah = norm({ x: k.Fbelakang.x - tiba.x, y: k.Fbelakang.y - tiba.y })
      break
    case 'lewat-F-depan':
      arah = norm({ x: k.Fdepan.x - tiba.x, y: k.Fdepan.y - tiba.y })
      break
    case 'seolah-dari-F-depan':
      arah = norm({ x: tiba.x - k.Fdepan.x, y: tiba.y - k.Fdepan.y })
      titikSemu = k.Fdepan
      break
    case 'seolah-dari-F-belakang':
      arah = norm({ x: tiba.x - k.Fbelakang.x, y: tiba.y - k.Fbelakang.y })
      titikSemu = k.Fbelakang
      break
    case 'sejajar-sumbu':
      arah = { x: maju, y: 0 }
      break
    case 'lurus':
      arah = arahDatang
      break
    case 'balik-pada-dirinya':
      arah = { x: -arahDatang.x, y: -arahDatang.y }
      break
  }
  return { datang: [ujung, tiba], pergiDari: tiba, pergiArah: arah, ...(titikSemu ? { titikSemu } : {}) }
}

/** Perpotongan dua garis (titik + arah); null bila sejajar. */
export function potongGaris(a: P2, da: P2, b: P2, db: P2): P2 | null {
  const den = da.x * db.y - da.y * db.x
  if (Math.abs(den) < 1e-12) return null
  const t = ((b.x - a.x) * db.y - (b.y - a.y) * db.x) / den
  return { x: a.x + t * da.x, y: a.y + t * da.y }
}

// ---------------------------------------------------------------- penilaian

export type KodeSalahSinar =
  | 'aturan-tak-sah'
  | 'kurang-sinar'
  | 'sinar-kembar'
  | 'perpanjangan-hilang'
  | 'perpanjangan-tak-perlu'
  | 'wilayah-kosong'
  | 'wilayah-salah'
  | 'sifat-kosong'
  | 'sifat-salah'

export type VonisSinar =
  | { readonly status: 'benar'; readonly perSinar: readonly boolean[] }
  | {
      readonly status: 'salah'
      readonly kode: KodeSalahSinar
      readonly perSinar: readonly boolean[]
      /** Indeks sinar pertama yang bermasalah (untuk aturan/garis). */
      readonly indeks?: number
      readonly miskonsepsi?: string
      /** Dimensi sifat yang salah. */
      readonly dimensiSifat?: keyof SifatBayangan
    }

/** Sinar keluar menyebar (perpanjangan wajib) tepat ketika bayangannya maya. */
export const perluPerpanjangan = (s: Pick<SpekDiagram, 'elemen' | 'f' | 'jarakBenda'>): boolean => {
  const b = bayanganKunci(s)
  return Number.isFinite(b.xAksen) && b.xAksen < 0
}

export function periksaSinar(
  s: SpekDiagram,
  sinar: readonly SinarSiswa[],
  wilayah?: Wilayah | null,
  sifat?: Partial<SifatBayangan> | null,
): VonisSinar {
  const perSinar = sinar.map((r) => aturanSah(s.elemen, r))
  const salahAturan = perSinar.indexOf(false)
  if (salahAturan >= 0) {
    const mis = miskonsepsiPasangan(s.elemen, sinar[salahAturan]!)
    return { status: 'salah', kode: 'aturan-tak-sah', perSinar, indeks: salahAturan, ...(mis ? { miskonsepsi: mis } : {}) }
  }
  const kunciAturan = sinar.map((r) => `${r.masuk}>${r.keluar}`)
  const berbeda = new Set(kunciAturan)
  if (berbeda.size < kunciAturan.length) return { status: 'salah', kode: 'sinar-kembar', perSinar, indeks: kunciAturan.findIndex((k, i) => kunciAturan.indexOf(k) !== i) }
  if (berbeda.size < s.minimalSinar) return { status: 'salah', kode: 'kurang-sinar', perSinar }
  if (s.nilai.includes('jenis-garis')) {
    const perlu = perluPerpanjangan(s)
    const i = sinar.findIndex((r) => r.perpanjanganMaya !== perlu)
    if (i >= 0) return { status: 'salah', kode: perlu ? 'perpanjangan-hilang' : 'perpanjangan-tak-perlu', perSinar, indeks: i }
  }
  const kunci = bayanganKunci(s)
  if (s.nilai.includes('wilayah')) {
    if (!wilayah) return { status: 'salah', kode: 'wilayah-kosong', perSinar }
    if (wilayah !== kunci.wilayah) return { status: 'salah', kode: 'wilayah-salah', perSinar }
  }
  if (s.nilai.includes('sifat')) {
    for (const d of ['jenis', 'tegak', 'ukuran'] as const) {
      if (!sifat?.[d]) return { status: 'salah', kode: 'sifat-kosong', perSinar, dimensiSifat: d }
    }
    for (const d of ['jenis', 'tegak', 'ukuran'] as const) {
      if (sifat![d] !== kunci.sifat[d]) return { status: 'salah', kode: 'sifat-salah', perSinar, dimensiSifat: d }
    }
  }
  return { status: 'benar', perSinar }
}

/**
 * Titik temu (atau titik temu perpanjangan) dari dua sinar sah, dihitung
 * dari GEOMETRI aturan, bukan dari persamaan. Tes memastikan hasilnya sama
 * dengan `bayanganKunci` (pelindung bug tabel ATURAN, 05 §2.5 butir 4).
 */
export function titikTemu(s: SpekDiagram, a: Pick<SinarSiswa, 'masuk' | 'keluar'>, b: Pick<SinarSiswa, 'masuk' | 'keluar'>): P2 | null {
  const ga = geometriSinar(s, a)
  const gb = geometriSinar(s, b)
  return potongGaris(ga.pergiDari, ga.pergiArah, gb.pergiDari, gb.pergiArah)
}
