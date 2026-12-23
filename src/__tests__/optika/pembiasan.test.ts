import { describe, expect, it } from 'vitest'
import { bayanganSemu, N_BAHAN, sudutBias, sudutDariSinus, sudutKritisDerajat, titikBiasKeMata } from '../../optika/lib/pembiasan.js'
import { fresnel, indeksUntukWarna, radian, type Medium } from '../../optika/lib/sinar.js'

describe('pembiasan: Snell dalam derajat', () => {
  it('angka naskah #16: air ke bahan lain pada 35°', () => {
    expect(sudutBias(35, N_BAHAN.air, N_BAHAN.udara)!).toBeCloseTo(49.7, 1)
    expect(sudutBias(35, N_BAHAN.air, N_BAHAN.minyak)!).toBeCloseTo(31.3, 1)
    expect(sudutBias(35, N_BAHAN.air, N_BAHAN.kaca)!).toBeCloseTo(30.6, 1)
    expect(sudutBias(35, N_BAHAN.air, N_BAHAN.berlian)!).toBeCloseTo(18.4, 1)
    expect(sudutBias(35, N_BAHAN.air, N_BAHAN.air)!).toBeCloseTo(35, 9)
  })

  it('angka naskah #18: 40° -> 28,90°, 80° -> 47,77° (bukan dua kali lipat)', () => {
    expect(sudutBias(40, 1, 1.33)!).toBeCloseTo(28.9, 1)
    expect(sudutBias(80, 1, 1.33)!).toBeCloseTo(47.77, 1)
  })

  it('sudut kritis: air 48,75°, kaca 41,8°, kaca-air 62,5°, tidak ada dari n kecil', () => {
    expect(sudutKritisDerajat(1.33, 1)!).toBeCloseTo(48.75, 1)
    expect(sudutKritisDerajat(1.5, 1)!).toBeCloseTo(41.81, 1)
    expect(sudutKritisDerajat(1.5, 1.33)!).toBeCloseTo(62.46, 1)
    expect(sudutKritisDerajat(1, 1.5)).toBeNull()
    expect(sudutBias(50, 1.5, 1)).toBeNull()
  })

  it('sudut dari sinus: dibulatkan 0,1°, null di luar [0, 1]', () => {
    expect(sudutDariSinus(0.7405)).toBe(47.8)
    expect(sudutDariSinus(1)).toBe(90)
    expect(sudutDariSinus(1.149)).toBeNull()
    expect(sudutDariSinus(-0.1)).toBeNull()
  })
})

describe('pelacakan ke mata dan bayangan semu', () => {
  it('titik bias memenuhi Snell', () => {
    const s = { x: 0, y: -40 }
    const m = { x: 30, y: 40 }
    const P = titikBiasKeMata(s, m, 0, 1.33)
    const sinB = (P.x - s.x) / Math.hypot(P.x - s.x, P.y - s.y)
    const sinA = (m.x - P.x) / Math.hypot(m.x - P.x, m.y - P.y)
    expect(1.33 * sinB).toBeCloseTo(sinA, 8)
  })

  it('pandangan tegak: kedalaman semu ≈ h/n (40 cm -> 30,1 cm)', () => {
    const { bayangan } = bayanganSemu({ x: 0, y: -40 }, { x: 0, y: 50 }, 0, 1.33, 0.6)
    expect(-bayangan.y).toBeCloseTo(40 / 1.33, 1)
  })

  it('pandangan miring: lebih dangkal dari h/n', () => {
    const sd = radian(60)
    const { bayangan } = bayanganSemu({ x: 0, y: -40 }, { x: 50 * Math.sin(sd), y: 50 * Math.cos(sd) }, 0, 1.33, 0.6)
    expect(-bayangan.y).toBeLessThan(40 / 1.33 - 5)
  })
})

describe('tambahan aditif sinar.ts', () => {
  it('fresnel: kecil di tegak, naik perlahan, 1 di atas sudut kritis', () => {
    const r0 = fresnel(1.33, 1, 1)
    expect(r0).toBeCloseTo(0.02, 2)
    const r40 = fresnel(1.33, 1, Math.cos(radian(40)))
    const r48 = fresnel(1.33, 1, Math.cos(radian(48.5)))
    expect(r40).toBeGreaterThan(r0)
    expect(r48).toBeGreaterThan(r40)
    expect(r48).toBeLessThan(1)
    expect(fresnel(1.33, 1, Math.cos(radian(50)))).toBe(1)
  })

  it('nPerWarna menimpa dispersi linear', () => {
    const m: Medium = { jenis: 'medium', id: 'p', n: 1.517, dispersi: 0.02, nPerWarna: { merah: 1.514, ungu: 1.53 }, titik: [] }
    expect(indeksUntukWarna(m, 'merah')).toBe(1.514)
    expect(indeksUntukWarna(m, 'ungu')).toBe(1.53)
    expect(indeksUntukWarna(m, 'putih')).toBe(1.517)
    expect(indeksUntukWarna(m, 'hijau')).toBeCloseTo(1.517 + 0.02 * 0.2, 9)
  })
})
