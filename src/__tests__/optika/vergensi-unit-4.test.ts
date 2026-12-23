import { describe, expect, it } from 'vitest'
import { bayanganLensa } from '../../optika/lib/vergensi.js'

describe('angka kunci #27–#28 (konvensi kiri negatif vergensi.ts)', () => {
  it('#27 tantangan: lilin −16,7 cm → x′ = +25 cm ± 0,3 (V = −6, V′ = +4)', () => {
    const h = bayanganLensa(-0.167, 0.1)
    expect(Math.abs(h.sAksen * 100 - 25)).toBeLessThanOrEqual(0.3)
    expect(bayanganLensa(-1 / 6, 0.1).VAksen).toBeCloseTo(4, 9)
    expect(bayanganLensa(-1 / 6, 0.1).m).toBeCloseTo(-1.5, 9)
  })
  it('#27 L1–L3: +5 D/50 cm → +0,333 m, m = −0,667; +4 D/20 cm → −1,0 m, m = +5', () => {
    const a = bayanganLensa(-0.5, 0.2)
    expect(a.sAksen).toBeCloseTo(1 / 3, 9)
    expect(a.m).toBeCloseTo(-2 / 3, 9)
    const b = bayanganLensa(-0.2, 0.25)
    expect(b.sAksen).toBeCloseTo(-1, 9)
    expect(b.m).toBeCloseTo(5, 9)
  })
  it('#28 Hitung naskah (P = −4 D): selalu di antara 0 dan −25 cm', () => {
    const t = [5, 25, 100, 300].map((s) => bayanganLensa(-s / 100, -0.25).sAksen * 100)
    expect(t.map((v) => Number(v.toFixed(1)))).toEqual([-4.2, -12.5, -20, -23.1])
    for (let s = 2; s <= 300; s += 1) {
      const x = bayanganLensa(-s / 100, -0.25).sAksen * 100
      expect(x).toBeLessThan(0)
      expect(x).toBeGreaterThan(-25)
    }
  })
  it('#28 L1–L2: −5 D/30 cm → −12 cm, m = +0,40', () => {
    const h = bayanganLensa(-0.3, -0.2)
    expect(h.sAksen).toBeCloseTo(-0.12, 9)
    expect(h.m).toBeCloseTo(0.4, 9)
  })
})

describe('#28 kenop log & daerah, spek diagram cekung', async () => {
  const { jarakDariKenop, kenopDariJarak, daerahLilin } = await import('../../optika/components/PeragaCariBayangan.js')
  const { bayanganKunci } = await import('../../optika/lib/diagram-sinar.js')
  const { spekO37Cekung } = await import('../../optika/content/o37-lensa-cekung.js')
  it('kenop log menjangkau 2…300 cm dan bolak-balik', () => {
    expect(jarakDariKenop(0)).toBeCloseTo(2, 9)
    expect(jarakDariKenop(1000)).toBeCloseTo(300, 9)
    expect(Math.abs(jarakDariKenop(kenopDariJarak(40)) - 40)).toBeLessThan(0.3)
  })
  it('tiga daerah lilin', () => {
    expect([10, 30, 80].map(daerahLilin)).toEqual(['dalam-F', 'F-2F', 'luar-2F'])
  })
  it('L3: bayangan maya, tegak, diperkecil, antara F dan lensa', () => {
    const k = bayanganKunci(spekO37Cekung)
    expect(k.wilayah).toBe('antara-F-dan-lensa-sisi-benda')
    expect(k.sifat).toEqual({ jenis: 'maya', tegak: 'tegak', ukuran: 'diperkecil' })
  })
})
