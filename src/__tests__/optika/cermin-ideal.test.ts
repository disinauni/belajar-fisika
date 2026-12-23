import { describe, expect, it } from 'vitest'
import { bayanganCermin, jenisSinarIstimewa, pantulIdeal, tinggiIstimewa } from '../../optika/lib/cermin-ideal.js'

describe('cermin ideal (#32)', () => {
  const R = 30
  it('sinar sejajar dipantulkan lewat F = R/2', () => {
    const y = 4
    const u = pantulIdeal(R, y, 0)
    expect(y + u * (R / 2)).toBeCloseTo(0, 12)
  })
  it('sinar lewat C dipantulkan balik lewat C', () => {
    const y = 5
    const u = pantulIdeal(R, y, y / R)
    expect(y + u * R).toBeCloseTo(0, 12)
  })
  it('sinar lewat F dipantulkan sejajar; sinar ke puncak simetris', () => {
    expect(pantulIdeal(R, 3, 3 / (R / 2))).toBeCloseTo(0, 12)
    expect(pantulIdeal(R, 0, 0.2)).toBeCloseTo(0.2, 12)
  })
  it('tinggi istimewa dari ujung lilin dikenali', () => {
    for (const j of ['sejajar', 'fokus', 'pusat', 'puncak'] as const) {
      expect(jenisSinarIstimewa(R, 45, 3, tinggiIstimewa(R, 45, 3, j))).toBe(j)
    }
    expect(jenisSinarIstimewa(R, 45, 3, 1.3)).toBeNull()
  })
  it('angka naskah: R = 30, lilin 45 cm → x′ = 22,5 cm, m = −0,5; L3 f = 10, benda 30 → 15 cm', () => {
    const a = bayanganCermin(0.3, 0.45)
    expect(a.xAksen).toBeCloseTo(0.225, 6)
    expect(a.m).toBeCloseTo(-0.5, 6)
    expect(bayanganCermin(0.2, 0.3).xAksen).toBeCloseTo(0.15, 6)
  })
})
