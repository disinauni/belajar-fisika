import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { kategoriRentang, LEBAR_MM, SEED_O11 } from '../../optika/components/PeragaDelapanUkur.js'
import { lessonO11En } from '../../optika/content/en/o11-ukur-delapan-kali.js'
import { lessonO11 } from '../../optika/content/o11-ukur-delapan-kali.js'
import { buatPercobaan, rataRata, rentang, sigmaBercak } from '../../optika/lib/cermin-datar.js'

const DATA = [43, 41, 44, 42, 43, 45, 42, 43]
const soal = (k: typeof lessonO11 | typeof lessonO11En, i: number) => {
  const t = k.latihan[i]
  if (t?.kind !== 'num-satuan') throw new Error('bukan num-satuan')
  return t.soal
}

describe('#10 O11 sebaran', () => {
  it('statistik data latihan: rentang 4, rata-rata 42,875', () => {
    expect(rentang(DATA)).toBe(4)
    expect(rataRata(DATA)).toBe(42.875)
    expect(soal(lessonO11, 0).nilai).toBe(rentang(DATA))
    expect(soal(lessonO11, 1).nilai).toBe(rataRata(DATA))
  })

  it('percobaan deterministik per seed, tengah tidak pernah sama persis (rentang > 0)', () => {
    const a = buatPercobaan(11, 8)
    expect(buatPercobaan(11, 8)).toEqual(a)
    expect(rentang(a.map((p) => p.tengah))).toBeGreaterThan(0)
    // mengklik "catat" tanpa menggeser penanda tetap memberi rentang > 0
    expect(rentang(a.map((p) => p.penandaAwal))).toBeGreaterThan(0)
    for (const p of a) expect(Math.abs(p.penandaAwal - p.tengah)).toBeGreaterThanOrEqual(1.9)
  })

  it('data peraga berbeda dari data latihan (peraga tidak menjawab latihan)', () => {
    const a = buatPercobaan(11, 8).map((p) => p.tengah)
    expect(a).not.toEqual(DATA)
  })

  it('peraga: berkas sempit memberi rentang lebih kecil untuk pembacaan teliti', () => {
    const r = (k: 0 | 1) => rentang(buatPercobaan(SEED_O11[k], 8, 43, 0.7, sigmaBercak(LEBAR_MM[k])).map((p) => p.tengah))
    expect(r(0)).toBeGreaterThan(r(1) + 1)
    expect(r(0)).toBeLessThanOrEqual(5)
  })

  it('kategori rentang untuk menilai tebakan PRED-DIST', () => {
    expect(kategoriRentang(0)).toBe('nol')
    expect(kategoriRentang(3.2)).toBe('kecil')
    expect(kategoriRentang(0.6)).toBe('kecil')
    expect(kategoriRentang(12)).toBe('besar')
  })

  it('L1/L2 menerima jawaban wajar dan menamai jebakan', () => {
    expect(periksaBesaran('4°', soal(lessonO11, 0), 'id').status).toBe('benar')
    const v = periksaBesaran('45°', soal(lessonO11, 0), 'id')
    expect(v.status === 'salah' && v.miskonsepsi).toBe('mis.rentang-terbesar')
    for (const m of ['42,875°', '42,9°', '42,88 derajat', '43°']) expect(periksaBesaran(m, soal(lessonO11, 1), 'id').status).toBe('benar')
    expect(periksaBesaran('42.875 deg', soal(lessonO11En, 1), 'en').status).toBe('benar')
    const w = periksaBesaran('49°', soal(lessonO11, 1), 'id')
    expect(w.status === 'salah' && w.miskonsepsi).toBe('mis.rata-rata-pembagi')
  })
})
