import { describe, expect, it } from 'vitest'
import { BATAS_BAYANG, diBayang, garisContoh, PILIHAN_N, profilDinding, semutAwal, terangDinding } from '../../optika/lib/jumlah-sinar.js'

describe('jumlah sinar (O03)', () => {
  it('terang dinding tidak menerima jumlah garis: fungsi satu argumen', () => {
    expect(terangDinding.length).toBe(1)
    expect(profilDinding()).toEqual(profilDinding())
  })

  it('jumlah garis tergambar mengikuti slider 3 -> 3000', () => {
    for (const n of PILIHAN_N) expect(garisContoh(n)).toHaveLength(n)
  })

  it('semut awal di antara dua garis teratas (3 garis), dan kena cahaya (jawaban tebakan)', () => {
    const g = garisContoh(3)
    const s = semutAwal()
    expect(s).toBeGreaterThan(g[1]!.y2)
    expect(s).toBeLessThan(g[2]!.y2)
    expect(terangDinding(s)).toBeGreaterThan(0.8)
  })

  it('bayang-bayang balok di dinding: 0 sampai batas garis serempet', () => {
    expect(BATAS_BAYANG).toBeCloseTo(16 - 4 / 0.6, 9)
    expect(diBayang(5)).toBe(true)
    expect(diBayang(10)).toBe(false)
    expect(terangDinding(5)).toBe(0)
  })

  it('garis yang kena balok tidak sampai dinding', () => {
    for (const g of garisContoh(300)) {
      if (!g.kenaBalok) expect(diBayang(g.y2)).toBe(false)
    }
  })
})
