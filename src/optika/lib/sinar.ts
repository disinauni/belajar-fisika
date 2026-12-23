/**
 * Mesin meja optik (M11 korpus optika geometris): penelusur sinar 2D yang
 * deterministik. Tidak ada physics engine; setiap belokan dihitung dengan
 * hukum yang juga diajarkan di lesson:
 *   - pemantulan: sudut datang = sudut pantul terhadap NORMAL (#11);
 *   - pembiasan: n₁ sin θ₁ = n₂ sin θ₂, dan pemantulan sempurna bila tidak
 *     ada sudut bias (#18, #20);
 *   - lensa tipis ideal: sinar setinggi h dari sumbu dibelokkan sehingga
 *     kemiringannya berkurang h/f (#24-#27), tepat untuk semua sinar --
 *     model "bidang tipis";
 *   - cermin lengkung: busur lingkaran sungguhan (pemantulan terhadap
 *     normal = jari-jari), sehingga aberasi sferis muncul SENDIRI di tepi
 *     cermin lebar (#34), atau mode `ideal` yang berperilaku seperti lensa
 *     tipis (sakelar paraksial).
 *
 * Satuan panjang bebas (peraga memakai "cm layar"); sudut dalam radian di
 * dalam lib, derajat hanya di tampilan.
 */

export interface Titik {
  readonly x: number
  readonly y: number
}

export const titik = (x: number, y: number): Titik => ({ x, y })
const tambah = (a: Titik, b: Titik): Titik => ({ x: a.x + b.x, y: a.y + b.y })
const kurang = (a: Titik, b: Titik): Titik => ({ x: a.x - b.x, y: a.y - b.y })
const kali = (a: Titik, k: number): Titik => ({ x: a.x * k, y: a.y * k })
const dot = (a: Titik, b: Titik): number => a.x * b.x + a.y * b.y
const silang = (a: Titik, b: Titik): number => a.x * b.y - a.y * b.x
const panjang = (a: Titik): number => Math.hypot(a.x, a.y)
export const normalkan = (a: Titik): Titik => {
  const p = panjang(a)
  return p === 0 ? a : { x: a.x / p, y: a.y / p }
}
export const arahDariSudut = (rad: number): Titik => ({ x: Math.cos(rad), y: Math.sin(rad) })

/** Warna sinar untuk dispersi (#21); 'putih' = tanpa dispersi. */
export type Warna = 'putih' | 'merah' | 'jingga' | 'kuning' | 'hijau' | 'biru' | 'ungu'

/** Medium bias berupa poligon tertutup (urutan titik searah atau berlawanan jarum jam). */
export interface Medium {
  readonly jenis: 'medium'
  readonly id: string
  readonly titik: readonly Titik[]
  /** Indeks bias untuk cahaya putih/kuning. */
  readonly n: number
  /** Selisih indeks antara ungu dan merah (0 = tanpa dispersi). Kaca ±0,02. */
  readonly dispersi?: number
  /**
   * Indeks per warna yang ditulis langsung (mis. tabel kaca §0.1 naskah
   * Unit 3: merah 1,514 ... ungu 1,530). Bila ada, menimpa `dispersi`.
   */
  readonly nPerWarna?: Partial<Readonly<Record<Warna, number>>>
  /** Warna isian tampilan (CSS); tanpa ini MejaOptik memakai biru air. */
  readonly warna?: string
}

export interface CerminDatar {
  readonly jenis: 'cermin-datar'
  readonly id: string
  readonly a: Titik
  readonly b: Titik
  /** true = memantul di kedua sisi; false = punggung cermin menyerap (sisi kiri a→b memantul). */
  readonly duaSisi?: boolean
}

export interface Penghalang {
  readonly jenis: 'penghalang'
  readonly id: string
  readonly a: Titik
  readonly b: Titik
}

/** Layar: menyerap dan mencatat di mana sinar tiba (bayangan nyata tertangkap di sini). */
export interface Layar {
  readonly jenis: 'layar'
  readonly id: string
  readonly a: Titik
  readonly b: Titik
}

/**
 * Lensa tipis vertikal ideal di x = pusat.x, setinggi `setengahTinggi`.
 * f > 0 cembung (konvergen), f < 0 cekung (divergen).
 */
export interface LensaTipis {
  readonly jenis: 'lensa-tipis'
  readonly id: string
  readonly pusat: Titik
  readonly setengahTinggi: number
  readonly f: number
}

/**
 * Cermin lengkung vertikal dengan puncak di `puncak`, menghadap ke kiri
 * (cahaya datang dari kiri). R > 0 cekung (pusat kelengkungan di kiri),
 * R < 0 cembung. `ideal: true` memakai aturan fokus tepat (paraksial
 * sempurna); `false` memakai busur lingkaran sungguhan.
 */
export interface CerminLengkung {
  readonly jenis: 'cermin-lengkung'
  readonly id: string
  readonly puncak: Titik
  readonly R: number
  readonly setengahTinggi: number
  readonly ideal: boolean
}

export type Elemen = Medium | CerminDatar | Penghalang | Layar | LensaTipis | CerminLengkung

export interface Sinar {
  readonly asal: Titik
  readonly arah: Titik
  readonly warna?: Warna
  /** 0..1, hanya untuk tampilan (mis. sinar pantul lemah Fresnel). Bawaan 1. */
  readonly kecerahan?: number
}

export type Peristiwa = 'mulai' | 'pantul' | 'bias' | 'pantul-sempurna' | 'lensa' | 'layar' | 'terhalang' | 'lepas'

export interface Ruas {
  readonly a: Titik
  readonly b: Titik
  /** Peristiwa yang mengakhiri ruas ini di titik b. */
  readonly akhir: Peristiwa
  /** id elemen yang mengakhiri ruas, bila ada. */
  readonly elemen?: string
  /** Indeks bias medium tempat ruas ini merambat. */
  readonly n: number
}

export interface Jejak {
  readonly ruas: readonly Ruas[]
  readonly warna: Warna
  /** Titik tiba di layar, bila sinar berakhir di layar. */
  readonly diLayar?: { readonly id: string; readonly titik: Titik }
}

export interface OpsiTelusur {
  readonly maksPantulan?: number
  /** Jarak lepas: sinar yang tidak mengenai apa pun berhenti sejauh ini. */
  readonly jangkauan?: number
}

const EPS = 1e-9

/** Indeks bias medium untuk warna tertentu (urutan merah < ... < ungu). */
const URUT_WARNA: readonly Warna[] = ['merah', 'jingga', 'kuning', 'hijau', 'biru', 'ungu']
export function indeksUntukWarna(m: Medium, w: Warna): number {
  const tertulis = w === 'putih' ? undefined : m.nPerWarna?.[w]
  if (tertulis !== undefined) return tertulis
  if (w === 'putih' || !m.dispersi) return m.n
  const i = URUT_WARNA.indexOf(w)
  // kuning (indeks 2) = n; merah n − 0,4·dispersi; ungu n + 0,6·dispersi
  return m.n + m.dispersi * ((i - 2) / 5)
}

/** Titik di dalam poligon (ray casting). */
export function diDalam(p: Titik, poligon: readonly Titik[]): boolean {
  let dalam = false
  for (let i = 0, j = poligon.length - 1; i < poligon.length; j = i++) {
    const a = poligon[i]!
    const b = poligon[j]!
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) dalam = !dalam
  }
  return dalam
}

/** Perpotongan sinar (p + t·d, t > EPS) dengan ruas a–b. */
function potongRuas(p: Titik, d: Titik, a: Titik, b: Titik): { t: number; u: number } | null {
  const e = kurang(b, a)
  const den = silang(d, e)
  if (Math.abs(den) < 1e-12) return null
  const ap = kurang(a, p)
  const t = silang(ap, e) / den
  const u = silang(ap, d) / den
  if (t <= EPS || u < -1e-9 || u > 1 + 1e-9) return null
  return { t, u }
}

/** Pantulan vektor d terhadap normal satuan nrm: d − 2(d·n)n. Inilah i = r. */
export function pantulkan(d: Titik, nrm: Titik): Titik {
  return kurang(d, kali(nrm, 2 * dot(d, nrm)))
}

/**
 * Pembiasan vektor satuan d melewati batas dengan normal satuan nrm
 * (menghadap ke medium asal), n1 -> n2. null = pemantulan sempurna.
 */
export function biaskan(d: Titik, nrm: Titik, n1: number, n2: number): Titik | null {
  let n = nrm
  let cosi = -dot(d, n)
  if (cosi < 0) {
    n = kali(n, -1)
    cosi = -cosi
  }
  const eta = n1 / n2
  const k = 1 - eta * eta * (1 - cosi * cosi)
  if (k < 0) return null
  return normalkan(tambah(kali(d, eta), kali(n, eta * cosi - Math.sqrt(k))))
}

/**
 * Bagian cahaya yang dipantulkan di batas n1 -> n2 (rumus Fresnel, rata-rata
 * dua polarisasi), dari kosinus sudut datang. 1 bila pemantulan sempurna.
 * Dipakai untuk kecerahan sinar pantul parsial yang menguat perlahan
 * mendekati sudut kritis (#20), bukan muncul tiba-tiba.
 */
export function fresnel(n1: number, n2: number, cosi: number): number {
  const ci = Math.min(1, Math.abs(cosi))
  const sint = (n1 / n2) * Math.sqrt(Math.max(0, 1 - ci * ci))
  if (sint >= 1) return 1
  const ct = Math.sqrt(1 - sint * sint)
  const rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct)
  const rp = (n1 * ct - n2 * ci) / (n1 * ct + n2 * ci)
  return (rs * rs + rp * rp) / 2
}

/** Sudut kritis (radian) dari medium n1 ke n2 < n1; null bila tak ada. */
export function sudutKritis(n1: number, n2: number): number | null {
  return n2 >= n1 ? null : Math.asin(n2 / n1)
}

interface Tabrakan {
  readonly t: number
  readonly elemen: Elemen
  readonly normal: Titik
  /** Untuk medium: indeks bias di sisi seberang batas. */
  readonly nSeberang?: number
  readonly u?: number
}

function nDiTitik(p: Titik, elemen: readonly Elemen[], w: Warna): number {
  let n = 1
  for (const e of elemen) if (e.jenis === 'medium' && diDalam(p, e.titik)) n = indeksUntukWarna(e, w)
  return n
}

function tabrakanTerdekat(p: Titik, d: Titik, elemen: readonly Elemen[], abaikan: string | null): Tabrakan | null {
  let terbaik: Tabrakan | null = null
  const catat = (t: Tabrakan) => {
    if (terbaik === null || t.t < terbaik.t) terbaik = t
  }
  for (const e of elemen) {
    switch (e.jenis) {
      case 'medium': {
        for (let i = 0; i < e.titik.length; i++) {
          const a = e.titik[i]!
          const b = e.titik[(i + 1) % e.titik.length]!
          const h = potongRuas(p, d, a, b)
          if (!h) continue
          const nrm = normalkan({ x: -(b.y - a.y), y: b.x - a.x })
          catat({ t: h.t, elemen: e, normal: nrm })
        }
        break
      }
      case 'cermin-datar':
      case 'penghalang':
      case 'layar': {
        const h = potongRuas(p, d, e.a, e.b)
        if (!h) break
        let nrm = normalkan({ x: -(e.b.y - e.a.y), y: e.b.x - e.a.x })
        if (dot(nrm, d) > 0) nrm = kali(nrm, -1)
        catat({ t: h.t, elemen: e, normal: nrm, u: h.u })
        break
      }
      case 'lensa-tipis': {
        if (e.id === abaikan) break
        const a = titik(e.pusat.x, e.pusat.y - e.setengahTinggi)
        const b = titik(e.pusat.x, e.pusat.y + e.setengahTinggi)
        const h = potongRuas(p, d, a, b)
        if (h) catat({ t: h.t, elemen: e, normal: titik(d.x > 0 ? -1 : 1, 0) })
        break
      }
      case 'cermin-lengkung': {
        if (e.ideal) {
          if (e.id === abaikan) break
          const a = titik(e.puncak.x, e.puncak.y - e.setengahTinggi)
          const b = titik(e.puncak.x, e.puncak.y + e.setengahTinggi)
          const h = potongRuas(p, d, a, b)
          if (h) catat({ t: h.t, elemen: e, normal: titik(-1, 0) })
          break
        }
        // Busur lingkaran: pusat di puncak − (R, 0).
        const c = titik(e.puncak.x - e.R, e.puncak.y)
        const r = Math.abs(e.R)
        const oc = kurang(p, c)
        const B = dot(oc, d)
        const C = dot(oc, oc) - r * r
        const disk = B * B - C
        if (disk < 0) break
        const akar = Math.sqrt(disk)
        for (const t of [-B - akar, -B + akar]) {
          if (t <= EPS) continue
          const q = tambah(p, kali(d, t))
          if (Math.abs(q.y - e.puncak.y) > e.setengahTinggi + 1e-9) continue
          // Hanya busur di sisi puncak (dekat x puncak), bukan lingkaran penuh.
          if (e.R > 0 ? q.x < c.x : q.x > c.x) continue
          let nrm = normalkan(kurang(q, c))
          if (dot(nrm, d) > 0) nrm = kali(nrm, -1)
          catat({ t, elemen: e, normal: nrm })
          break
        }
        break
      }
    }
  }
  return terbaik
}

/** Menelusuri satu sinar sampai diserap, lepas, atau batas pantulan. */
export function telusuri(sinar: Sinar, elemen: readonly Elemen[], opsi: OpsiTelusur = {}): Jejak {
  const maks = opsi.maksPantulan ?? 40
  const jangkauan = opsi.jangkauan ?? 2000
  const w = sinar.warna ?? 'putih'
  const ruas: Ruas[] = []
  let p = sinar.asal
  let d = normalkan(sinar.arah)
  let abaikan: string | null = null

  for (let langkah = 0; langkah <= maks; langkah++) {
    const nSini = nDiTitik(tambah(p, kali(d, 1e-6)), elemen, w)
    const h = tabrakanTerdekat(p, d, elemen, abaikan)
    abaikan = null
    if (h === null) {
      ruas.push({ a: p, b: tambah(p, kali(d, jangkauan)), akhir: 'lepas', n: nSini })
      return { ruas, warna: w }
    }
    const q = tambah(p, kali(d, h.t))
    const e = h.elemen
    switch (e.jenis) {
      case 'penghalang':
        ruas.push({ a: p, b: q, akhir: 'terhalang', elemen: e.id, n: nSini })
        return { ruas, warna: w }
      case 'layar':
        ruas.push({ a: p, b: q, akhir: 'layar', elemen: e.id, n: nSini })
        return { ruas, warna: w, diLayar: { id: e.id, titik: q } }
      case 'cermin-datar': {
        // Sisi memantul: kiri dari a→b (normal kiri). Punggung menyerap.
        const kiri = normalkan({ x: -(e.b.y - e.a.y), y: e.b.x - e.a.x })
        if (!e.duaSisi && dot(d, kiri) > 0) {
          ruas.push({ a: p, b: q, akhir: 'terhalang', elemen: e.id, n: nSini })
          return { ruas, warna: w }
        }
        ruas.push({ a: p, b: q, akhir: 'pantul', elemen: e.id, n: nSini })
        d = pantulkan(d, h.normal)
        break
      }
      case 'medium': {
        const sesudah = tambah(q, kali(d, 1e-6))
        const nSana = nDiTitik(sesudah, elemen, w)
        const baru = biaskan(d, h.normal, nSini, nSana)
        if (baru === null) {
          ruas.push({ a: p, b: q, akhir: 'pantul-sempurna', elemen: e.id, n: nSini })
          d = pantulkan(d, h.normal)
        } else {
          ruas.push({ a: p, b: q, akhir: 'bias', elemen: e.id, n: nSini })
          d = baru
        }
        break
      }
      case 'lensa-tipis': {
        ruas.push({ a: p, b: q, akhir: 'lensa', elemen: e.id, n: nSini })
        // Kemiringan dalam kerangka arah rambat (dy per satuan maju) berkurang h/f.
        const tinggi = q.y - e.pusat.y
        const arahX = Math.sign(d.x) || 1
        const s0 = d.y / Math.abs(d.x)
        d = normalkan(titik(arahX, s0 - tinggi / e.f))
        abaikan = e.id
        break
      }
      case 'cermin-lengkung': {
        ruas.push({ a: p, b: q, akhir: 'pantul', elemen: e.id, n: nSini })
        if (e.ideal) {
          // "Dibuka lipatannya": lensa tipis berfokus R/2, lalu arah x dibalik.
          const f = e.R / 2
          const tinggi = q.y - e.puncak.y
          const arahX = Math.sign(d.x) || 1
          const s0 = d.y / Math.abs(d.x)
          d = normalkan(titik(-arahX, s0 - tinggi / f))
          abaikan = e.id
        } else {
          d = pantulkan(d, h.normal)
        }
        break
      }
    }
    p = q
  }
  return { ruas, warna: w }
}

/** Bentuk "lampu": sekumpulan sinar dari satu titik, menyebar merata. */
export function berkasTitik(asal: Titik, sudutTengah: number, lebarSudut: number, jumlah: number, warna?: Warna): Sinar[] {
  if (jumlah === 1) return [{ asal, arah: arahDariSudut(sudutTengah), ...(warna ? { warna } : {}) }]
  return Array.from({ length: jumlah }, (_, i) => ({
    asal,
    arah: arahDariSudut(sudutTengah - lebarSudut / 2 + (lebarSudut * i) / (jumlah - 1)),
    ...(warna ? { warna } : {}),
  }))
}

/** Berkas sejajar selebar `lebar`, tegak lurus arah rambat. */
export function berkasSejajar(tengah: Titik, sudut: number, lebar: number, jumlah: number, warna?: Warna): Sinar[] {
  const arah = arahDariSudut(sudut)
  const tegak = titik(-arah.y, arah.x)
  return Array.from({ length: jumlah }, (_, i) => ({
    asal: tambah(tengah, kali(tegak, jumlah === 1 ? 0 : -lebar / 2 + (lebar * i) / (jumlah - 1))),
    arah,
    ...(warna ? { warna } : {}),
  }))
}

/** Sudut (radian, 0..π/2) antara arah sinar dan garis normal. */
export function sudutTerhadapNormal(d: Titik, nrm: Titik): number {
  const c = Math.abs(dot(normalkan(d), normalkan(nrm)))
  return Math.acos(Math.min(1, c))
}

export const derajat = (rad: number): number => (rad * 180) / Math.PI
export const radian = (deg: number): number => (deg * Math.PI) / 180
