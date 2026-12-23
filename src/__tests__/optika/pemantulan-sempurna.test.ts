import { describe, expect, it } from 'vitest'
import { lessonO29 } from '../../optika/content/o29-pemantulan-sempurna.js'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { arahKualitatif } from '../../optika/lib/diagram-sinar-bias.js'
import { jariTanpaBocor, LEBAR_ALIRAN, telusuriAliran } from '../../optika/lib/pemandu-cahaya.js'
import { N_BAHAN, sudutBias, sudutKritisDerajat } from '../../optika/lib/pembiasan.js'

const soal = (i: number) => {
  const t = lessonO29.latihan[i]!
  if (t.kind !== 'num-satuan') throw new Error('tipe')
  return t.soal
}

describe('pemantulan sempurna (O29)', () => {
  it('rentang tantangan 1 mengapit sudut kritis air', () => {
    const c = sudutKritisDerajat(N_BAHAN.air, 1)!
    expect(c).toBeGreaterThan(48.3)
    expect(c).toBeLessThan(49.2)
    expect(sudutBias(48.7, N_BAHAN.air, 1)).not.toBeNull()
    expect(sudutBias(48.8, N_BAHAN.air, 1)).toBeNull()
  })

  it('kunci L1/L2/L4 dari fisika', () => {
    expect(soal(0).nilai).toBeCloseTo(sudutKritisDerajat(1.5, 1)!, 1)
    expect(soal(1).nilai).toBeCloseTo(sudutKritisDerajat(1.5, 1.33)!, 1)
    expect(arahKualitatif(50, 1.5, 1)).toBe(lessonO29.peraga.diagram['sb-kaca-tir'].kunci)
    expect(sudutKritisDerajat(2.42, 1)!).toBeCloseTo(24.4, 1)
  })

  it('jebakan: sinus, angka air dari peraga, kaca-udara di soal kaca-air', () => {
    expect(periksaBesaran('41,8°', soal(0), 'id').status).toBe('benar')
    expect(periksaBesaran('0,667°', soal(0), 'id')).toMatchObject({ miskonsepsi: 'mis.sinus-dianggap-sudut' })
    expect(periksaBesaran('48,8°', soal(0), 'id')).toMatchObject({ miskonsepsi: 'mis.salin-angka-peraga' })
    expect(periksaBesaran('62,5°', soal(1), 'id').status).toBe('benar')
    expect(periksaBesaran('41,8°', soal(1), 'id')).toMatchObject({ miskonsepsi: 'mis.sudut-kritis-sifat-satu-bahan' })
  })

  it('pemandu cahaya: tanpa bocor di lengkung landai, bocor di lengkung tajam, batas ≈ 3× lebar', () => {
    expect(telusuriAliran(20).bocor).toHaveLength(0)
    expect(telusuriAliran(2).bocor.length).toBeGreaterThan(0)
    const batas = jariTanpaBocor()
    expect(batas / LEBAR_ALIRAN).toBeGreaterThan(2.3)
    expect(batas / LEBAR_ALIRAN).toBeLessThan(4)
  })
})
