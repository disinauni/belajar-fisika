import { describe, expect, it } from 'vitest'
import { lessonO27 } from '../../optika/content/o27-hukum-snell.js'
import { lessonO27En } from '../../optika/content/en/o27-hukum-snell.js'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { arahKualitatif } from '../../optika/lib/diagram-sinar-bias.js'
import { ruasSnell } from '../../optika/lib/lingkaran-snell.js'
import { N_BAHAN, sudutBias } from '../../optika/lib/pembiasan.js'

const soal = (i: number) => {
  const t = lessonO27.latihan[i]!
  if (t.kind !== 'num-satuan') throw new Error('tipe')
  return t.soal
}

describe('hukum Snell (O27)', () => {
  it('peraga: sinus berlipat ×1,53 di kedua sisi, sudut tidak', () => {
    const a = ruasSnell(40, 1.33, 1)
    const b = ruasSnell(80, 1.33, 1)
    expect(b.a / a.a).toBeCloseTo(1.532, 2)
    expect(b.b / a.b).toBeCloseTo(1.532, 2)
    expect(b.theta2 / a.theta2).toBeCloseTo(1.653, 2)
  })

  it('kunci L1/L2 dihitung ulang dari Snell', () => {
    expect(soal(0).nilai).toBeCloseTo(sudutBias(50, 1, 1.5)!, 1)
    expect(soal(1).nilai).toBeCloseTo(sudutBias(30, 1.33, 1)!, 1)
    expect(arahKualitatif(30, N_BAHAN.berlian, N_BAHAN.air)).toBe(lessonO27.peraga.diagram['sb-berlian-air'].kunci)
  })

  it('L1: 30,7° benar, 33,3° sin dicoret, 0,51° sinus', () => {
    expect(periksaBesaran('30,7°', soal(0), 'id').status).toBe('benar')
    expect(periksaBesaran('31 derajat', soal(0), 'id').status).toBe('benar')
    expect(periksaBesaran('33,3°', soal(0), 'id')).toMatchObject({ kode: 'jebakan', miskonsepsi: 'mis.sin-dicoret' })
    expect(periksaBesaran('0,51°', soal(0), 'id')).toMatchObject({ kode: 'jebakan' })
  })

  it('L2: 41,7° benar; 22,1° indeks tertukar; 39,9° sin dicoret; <30° menjauhi', () => {
    expect(periksaBesaran('41.7°', soal(1), 'en').status).toBe('benar')
    expect(periksaBesaran('22,1°', soal(1), 'id')).toMatchObject({ miskonsepsi: 'mis.indeks-tertukar' })
    expect(periksaBesaran('39,9°', soal(1), 'id')).toMatchObject({ miskonsepsi: 'mis.sin-dicoret' })
    expect(periksaBesaran('25°', soal(1), 'id')).toMatchObject({ miskonsepsi: 'mis.selalu-mendekati' })
  })

  it('pesan jebakan EN tetap berbahasa Inggris', () => {
    const t = lessonO27En.latihan[0]
    if (t.kind !== 'num-satuan') throw new Error('tipe')
    expect(periksaBesaran('33.3°', t.soal, 'en')).toMatchObject({ pesanKhusus: expect.stringMatching(/^You divided/) })
  })
})
