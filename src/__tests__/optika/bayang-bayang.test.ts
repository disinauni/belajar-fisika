import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { ATURAN_TEPI, daerah, fraksiTerlihat, lebarBayangSoal, lebarUmbraSoal, PANJANG_MAKS, PANJANG_MIN, periksaSinarTepi, selangTerhalang } from '../../optika/lib/bayang-bayang.js'
import { lessonO04En } from '../../optika/content/en/o04-bayang-bayang.js'
import { lessonO04 } from '../../optika/content/o04-bayang-bayang.js'

const lebarUmbra = (L: number) => {
  let n = 0
  for (let y = -30; y <= 30; y += 0.05) if (daerah(y, L) === 'tidak') n++
  return n * 0.05
}

describe('bayang-bayang (O04)', () => {
  it('selang terhalang cocok dengan jarak titik ke garis (cek numerik)', () => {
    const y = 5
    const t = selangTerhalang(y)!
    const jarak = (s: number) => Math.abs(s * 40 + 40 * y) / Math.hypot(80, y - s)
    expect(jarak(t[0])).toBeCloseTo(4, 6)
    expect(jarak(t[1])).toBeCloseTo(4, 6)
    expect(jarak((t[0] + t[1]) / 2)).toBeLessThan(4)
  })

  it('lampu kecil: bayang-bayang tajam, kira-kira dua kali bola (bola di tengah jalan)', () => {
    expect(lebarUmbra(PANJANG_MIN)).toBeGreaterThan(14)
    expect(fraksiTerlihat(0, 1)).toBe(0)
  })

  it('lampu memanjang: umbra mengecil tapi tetap ada sampai batas slider (jawaban tebakan)', () => {
    let lalu = Infinity
    for (let L = PANJANG_MIN; L <= PANJANG_MAKS; L++) {
      const u = lebarUmbra(L)
      expect(u).toBeLessThan(lalu)
      expect(u).toBeGreaterThan(0)
      lalu = u
    }
  })

  it('dengan L ≥ 10 ketiga daerah tercapai di kisi 1 cm semut', () => {
    for (const L of [10, 12, 14]) {
      const ada = new Set<string>()
      for (let y = -30; y <= 30; y++) ada.add(daerah(y, L))
      expect([...ada].sort()).toEqual(['sebagian', 'tidak', 'utuh'])
    }
  })

  it('L1 sinar tepi: hanya {atas-atas, bawah-bawah} benar', () => {
    expect(periksaSinarTepi(new Set(['atas-atas', 'bawah-bawah']))).toEqual({ benar: true })
    expect(periksaSinarTepi(new Set(['atas-bawah', 'bawah-atas']))).toMatchObject({ kode: 'bersilang' })
    expect(periksaSinarTepi(new Set(['atas-atas']))).toMatchObject({ kode: 'satu' })
    expect(ATURAN_TEPI).toHaveLength(4)
  })

  it('L1/L2 angka naskah: umbra ±9 (lebar 18), penumbra sampai ±15', () => {
    expect(lebarUmbraSoal()).toBe(18)
    expect(lebarBayangSoal()).toBe(30)
  })

  it('L2: kunci, satuan lain, dan jebakan (ID + EN)', () => {
    for (const [k, lang] of [[lessonO04, 'id'], [lessonO04En, 'en']] as const) {
      const t = k.latihan[1]
      if (t.kind !== 'num-satuan') throw new Error('tahap 2 harus num-satuan')
      expect(periksaBesaran('18 cm', t.soal, lang).status).toBe('benar')
      expect(periksaBesaran(lang === 'id' ? '0,18 m' : '0.18 m', t.soal, lang).status).toBe('benar')
      expect(periksaBesaran('12 cm', t.soal, lang)).toMatchObject({ kode: 'jebakan', miskonsepsi: 'mis.bayang-seukuran-benda' })
      expect(periksaBesaran('30 cm', t.soal, lang)).toMatchObject({ kode: 'jebakan' })
      expect(periksaBesaran('6 cm', t.soal, lang)).toMatchObject({ kode: 'jebakan' })
    }
  })

  it('peraga tidak membocorkan L2: umbra peraga tidak pernah 18 cm', () => {
    for (let L = PANJANG_MIN; L <= PANJANG_MAKS; L++) expect(Math.abs(lebarUmbra(L) - 18)).toBeGreaterThan(1)
  })
})
