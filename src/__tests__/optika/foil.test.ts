import { describe, expect, it } from 'vitest'
import { acakFacet, ARAH_A, ARAH_B, JUMLAH_FACET, LANGKAH, pantulFacet, samaTerang, terangMata } from '../../optika/lib/foil.js'

describe('foil (O06)', () => {
  it('acak facet deterministik (mulberry32, seed tetap)', () => {
    expect(acakFacet()).toEqual(acakFacet())
    expect(acakFacet()).toHaveLength(JUMLAH_FACET)
  })

  it('foil mulus: semua cahaya ke mata A, mata B gelap (jawaban tebakan)', () => {
    expect(terangMata(0, ARAH_A)).toBeCloseTo(1, 9)
    expect(terangMata(0, ARAH_B)).toBeLessThan(1e-6)
  })

  it('facet datar memantul i = r', () => {
    const r = pantulFacet(0)!
    expect((Math.atan2(r.y, r.x) * 180) / Math.PI).toBeCloseTo(ARAH_A, 9)
  })

  it('makin kusut: A meredup, B makin terang', () => {
    expect(terangMata(0.6, ARAH_A)).toBeLessThan(terangMata(0.1, ARAH_A))
    expect(terangMata(0.6, ARAH_B)).toBeGreaterThan(terangMata(0.1, ARAH_B))
  })

  it('tantangan sama terang tercapai di kisi slider', () => {
    const bisa = Array.from({ length: Math.round(1 / LANGKAH) + 1 }, (_, i) => i * LANGKAH).filter(samaTerang)
    expect(bisa.length).toBeGreaterThanOrEqual(3)
    expect(samaTerang(0)).toBe(false)
  })
})
