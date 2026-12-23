import { describe, expect, it } from 'vitest'
import { lessonO26 } from '../../optika/content/o26-indeks-bias.js'
import { banyakSudutBerjauhan, kemiringanLewatNol, ruasSnell } from '../../optika/lib/lingkaran-snell.js'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'

describe('lingkaran Snell (O26)', () => {
  it('a/b = n untuk setiap sudut dan setiap jari-jari', () => {
    for (const R of [5, 10, 20])
      for (const t of [10, 20, 45, 70, 85]) {
        const { a, b } = ruasSnell(t, 1.33, R)
        expect(a / b).toBeCloseTo(1.33, 9)
      }
  })

  it('sudut berjauhan ≥15°: dihitung serakah', () => {
    const r = (t: number) => ({ theta1: t, a: 1, b: 1 })
    expect(banyakSudutBerjauhan([r(20), r(25), r(40), r(55), r(70)])).toBe(4)
    expect(banyakSudutBerjauhan([r(20), r(30), r(40), r(50)])).toBe(2)
    expect(banyakSudutBerjauhan([r(20), r(20), r(20), r(20)])).toBe(1)
  })

  it('kemiringan lewat nol dari data L2 (bahan Y) = 1,47', () => {
    const data = [
      { theta1: 0, a: 3.0, b: 2.04 },
      { theta1: 0, a: 5.0, b: 3.4 },
      { theta1: 0, a: 7.0, b: 4.76 },
    ]
    expect(kemiringanLewatNol(data)!).toBeCloseTo(1.4706, 3)
  })

  it('kunci latihan: 1,5 benar, 0,667 rasio terbalik, 1,5 cm tak perlu satuan, 1,47 benar', () => {
    const [l1, l2] = lessonO26.latihan
    if (l1.kind !== 'num-satuan' || l2.kind !== 'num-satuan') throw new Error('tipe')
    expect(periksaBesaran('1,5', l1.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('0,667', l1.soal, 'id')).toMatchObject({ kode: 'jebakan', miskonsepsi: 'mis.rasio-terbalik' })
    expect(periksaBesaran('1,5 cm', l1.soal, 'id')).toMatchObject({ kode: 'satuan-tidak-perlu' })
    expect(periksaBesaran('1,47', l2.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('1,33', l2.soal, 'id').status).toBe('salah')
    expect(periksaBesaran('0,68', l2.soal, 'id')).toMatchObject({ kode: 'jebakan' })
  })
})
