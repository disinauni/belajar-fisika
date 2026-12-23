import { describe, expect, it } from 'vitest'
import { bayanganLensa } from '../../optika/lib/vergensi.js'
import { lebarBercakLubang, lewatTeleskop, perbesaranBerguna, perbesaranTeleskop, sebaranKeluar, sudutBercak } from '../../optika/lib/teleskop.js'

describe('teleskop (#36)', () => {
  it('peraga: objektif +2 D, menara 200 m → bayangan antara 50,1 cm', () => {
    expect(1 / (-0.005 + 2) * 100).toBeCloseTo(50.13, 2)
  })
  it('L = f_ob + f_ok = 55 cm: sinar keluar sejajar; M = 10, sinar akhir terbalik', () => {
    expect(sebaranKeluar(50, 5, 55, 5, 0.01)).toBeLessThan(1e-12)
    expect(sebaranKeluar(50, 5, 50, 5, 0.01)).toBeGreaterThan(0.05)
    const r = lewatTeleskop({ y: 0, u: 0.001 }, 50, 5, 55)
    expect(r.uAkhir / 0.001).toBeCloseTo(-10, 9)
    expect(perbesaranTeleskop(50, 5)).toBe(10)
  })
  it('difraksi: sudut bercak dan perbesaran berguna 9×, 22×, 43×', () => {
    expect(sudutBercak(0.05)).toBeCloseTo(1.34e-5, 7)
    expect(Math.round(perbesaranBerguna(0.02))).toBe(9)
    expect(Math.round(perbesaranBerguna(0.05))).toBe(22)
    expect(Math.round(perbesaranBerguna(0.1))).toBe(43)
  })
  it('#7: lubang 0,2 mm di layar 15 cm → bercak ±1,0 mm', () => {
    expect(lebarBercakLubang(0.15, 0.0002) * 1000).toBeCloseTo(1.0, 1)
  })
  it('L1: objektif f = 40, pohon 200 cm → +50 cm; okuler benda 5 cm di F → tak hingga', () => {
    expect(bayanganLensa(-200, 40).sAksen).toBeCloseTo(50, 9)
    expect(Number.isFinite(bayanganLensa(-5, 5).sAksen)).toBe(false)
  })
  it('L3: +1,25 D dan +25 D → M = 20, panjang 84 cm', () => {
    expect(perbesaranTeleskop(100 / 1.25, 100 / 25)).toBeCloseTo(20, 9)
    expect(100 / 1.25 + 100 / 25).toBeCloseTo(84, 9)
  })
})
