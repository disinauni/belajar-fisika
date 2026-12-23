import { titik, type Sinar, type Titik } from './sinar.js'

/**
 * Kipas N sinar dari satu titik benda (F6, optika #24/#25/#27/#28).
 *
 * Sinar disebar merata menurut TINGGI tempatnya mengenai bidang lensa
 * (x = 0), sedikit melewati tepi lensa (sinar yang tidak mengenai lensa
 * jalan terus). Untuk N ≥ 3, tiga sinar istimewa disisipkan TEPAT
 * (menggantikan sinar seragam terdekat), supaya "mencari sinar yang bisa
 * diramal" di antara 200 sinar benar-benar mungkin.
 */
export type Istimewa = 'sejajar' | 'fokus' | 'pusat'

export interface SinarKipas extends Sinar {
  /** Tinggi tempat sinar memotong bidang lensa x = 0. */
  readonly tinggi: number
  readonly istimewa?: Istimewa
}

export interface SusunanKipas {
  /** Ujung benda (x < 0). */
  readonly ujung: Titik
  /** Setengah tinggi lensa. */
  readonly h: number
  /** Panjang fokus bertanda (konvergen positif). */
  readonly f: number
  /** Jangkauan kipas relatif terhadap tepi lensa (1,15 = sedikit melewati tepi). */
  readonly lebih?: number
}

/** Tinggi di lensa untuk tiga sinar istimewa (konvergen: lewat F depan; divergen: menuju F belakang). */
export function tinggiIstimewa(s: SusunanKipas): Readonly<Record<Istimewa, number>> {
  const { ujung, f } = s
  const af = Math.abs(f)
  // titik bidik sinar "fokus": F depan (−|f|) untuk lensa konvergen, F′ belakang (+|f|) untuk divergen
  const xb = f > 0 ? -af : af
  const fokus = ujung.y + ((0 - ujung.x) * (0 - ujung.y)) / (xb - ujung.x)
  return { sejajar: ujung.y, fokus, pusat: 0 }
}

export function kipasSinar(s: SusunanKipas, n: number): SinarKipas[] {
  const lebih = s.lebih ?? 1.15
  const atas = s.h * lebih
  const bawah = -s.h * lebih
  const tinggiSeragam = n === 1 ? [0] : Array.from({ length: n }, (_, i) => atas - ((atas - bawah) * i) / (n - 1))
  const daftar: { tinggi: number; istimewa?: Istimewa }[] = tinggiSeragam.map((t) => ({ tinggi: t }))
  if (n >= 3) {
    const ist = tinggiIstimewa(s)
    for (const nama of ['sejajar', 'fokus', 'pusat'] as const) {
      const t = ist[nama]
      if (Math.abs(t) > s.h) continue
      let terdekat = -1
      let jarak = Infinity
      daftar.forEach((d, i) => {
        if (d.istimewa) return
        const j = Math.abs(d.tinggi - t)
        if (j < jarak) {
          jarak = j
          terdekat = i
        }
      })
      if (terdekat >= 0) daftar[terdekat] = { tinggi: t, istimewa: nama }
    }
  } else if (n === 1) daftar[0] = { tinggi: 0, istimewa: 'pusat' }
  return daftar.map((d) => ({
    asal: s.ujung,
    arah: titik(0 - s.ujung.x, d.tinggi - s.ujung.y),
    tinggi: d.tinggi,
    ...(d.istimewa ? { istimewa: d.istimewa } : {}),
  }))
}

/** Jarak titik p ke ruas a–b. */
export function jarakKeRuas(p: Titik, a: Titik, b: Titik): number {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const l2 = dx * dx + dy * dy
  const t = l2 === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2))
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy))
}

/**
 * Sinar yang dipilih sentuhan: sinar terdekat (menurut polyline jejaknya),
 * lalu "ditarik" ke sinar istimewa bila tinggi lensanya berselisih ≤ `tarik`
 * (jari tidak sepresisi garis 1 piksel).
 */
export function pilihSinar(p: Titik, kipas: readonly SinarKipas[], jejak: readonly (readonly Titik[])[], tarik: number): number {
  let terbaik = -1
  let jarak = Infinity
  jejak.forEach((garis, i) => {
    for (let k = 0; k + 1 < garis.length; k++) {
      const j = jarakKeRuas(p, garis[k]!, garis[k + 1]!)
      if (j < jarak) {
        jarak = j
        terbaik = i
      }
    }
  })
  if (terbaik < 0) return -1
  const t = kipas[terbaik]!.tinggi
  let ist = -1
  let selisih = tarik
  kipas.forEach((s, i) => {
    if (s.istimewa && Math.abs(s.tinggi - t) <= selisih) {
      selisih = Math.abs(s.tinggi - t)
      ist = i
    }
  })
  return ist >= 0 ? ist : terbaik
}

/**
 * Benda jauh di luar jendela gambar: sinar dipindah maju sepanjang arahnya
 * sampai x = xMin, supaya kipas tetap tampak datang dari arah yang benar
 * (#27, #28: lilin sampai 3 m, jendela hanya puluhan cm).
 */
export function majukanKeJendela<T extends Sinar>(sinar: readonly T[], xMin: number): T[] {
  return sinar.map((s) => {
    if (s.asal.x >= xMin || s.arah.x <= 0) return s
    const t = (xMin - s.asal.x) / s.arah.x
    return { ...s, asal: titik(xMin, s.asal.y + s.arah.y * t) }
  })
}
