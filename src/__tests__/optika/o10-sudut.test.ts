import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { diagO10En, lessonO10En } from '../../optika/content/en/o10-sudut-datang-pantul.js'
import { diagO10, lessonO10 } from '../../optika/content/o10-sudut-datang-pantul.js'
import { arahPantulLaser, sudutDatang, arahKeLaser } from '../../optika/lib/cermin-datar.js'
import { periksaLabelSudut } from '../../optika/lib/diag-cermin.js'

const soalL2 = (k: typeof lessonO10 | typeof lessonO10En) => {
  const t = k.latihan[1]
  if (t.kind !== 'num-satuan') throw new Error('L2 harus num-satuan')
  return t.soal
}

describe('#9 O10 peraga laser', () => {
  it('sudut datang = sudut laser dari normal, sinar pantul simetris', () => {
    for (const i of [0, 40, 85]) {
      expect(sudutDatang(arahKeLaser(i), 90)).toBe(i)
      expect(arahPantulLaser(i)).toBe(90 - i)
    }
  })
})

describe('#9 O10 latihan', () => {
  it('L2: 55° benar dalam beberapa ejaan; jebakan 35° menamai mis.sudut-ke-permukaan', () => {
    const s = soalL2(lessonO10)
    for (const m of ['55°', '55 °', '55 derajat', '55 deg']) expect(periksaBesaran(m, s, 'id').status).toBe('benar')
    const v = periksaBesaran('35°', s, 'id')
    expect(v.status === 'salah' && v.miskonsepsi).toBe('mis.sudut-ke-permukaan')
    expect(periksaBesaran('55.2°', soalL2(lessonO10En), 'en').status).toBe('benar')
    expect(periksaBesaran('56°', s, 'id').status).toBe('salah')
  })

  it('L3 Rina: 90 − 62 = 28; 118 adalah deret lain', () => {
    expect(diagO10.rina.soal.nilai).toBe(90 - 62)
    expect(diagO10.rina.soal.jebakan[1].nilai).toBe(180 - 62)
    const v = periksaBesaran('118°', diagO10En.rina.soal, 'en')
    expect(v.status === 'salah' && v.miskonsepsi).toBe('mis.salah-deret-busur')
  })

  it('L1 label-sudut: kunci a/c; b → sudut ke permukaan; d → antar sinar', () => {
    for (const d of [diagO10, diagO10En]) {
      expect(periksaLabelSudut(d.label.spek, { datang: 'a', pantul: 'c' }).vonis.benar).toBe(true)
      const b = periksaLabelSudut(d.label.spek, { datang: 'b', pantul: 'c' }).vonis
      expect(b.benar === false && b.miskonsepsi).toBe('mis.sudut-ke-permukaan')
      const dd = periksaLabelSudut(d.label.spek, { datang: 'a', pantul: 'd' }).vonis
      expect(dd.benar === false && dd.miskonsepsi).toBe('mis.sudut-datang-antar-sinar')
      expect(periksaLabelSudut(d.label.spek, { datang: 'a', pantul: 'a' }).vonis.benar === false).toBe(true)
      expect(periksaLabelSudut(d.label.spek, { datang: null, pantul: 'c' }).vonis.benar).toBe(false)
    }
  })
})
