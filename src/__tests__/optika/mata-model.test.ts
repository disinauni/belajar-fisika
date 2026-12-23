import { describe, expect, it } from 'vitest'
import {
  kekuatanDipakai, kekuatanMaks, kekuatanPerlu, kekuatanSantai, lebarBercak, lup, PENGAMAT_NORMAL, rantaiKacamata, RETINA, tajam, titikTemu, ukuranTampak, vergensiBenda, V_RETINA,
} from '../../optika/lib/mata-model.js'
import { bayanganLensa } from '../../optika/lib/vergensi.js'

describe('mata model #29 (angka naskah)', () => {
  it('retina 2,0 cm menuntut V′ = +50 D', () => {
    expect(V_RETINA).toBeCloseTo(50, 10)
  })
  it('P perlu = 50 − V: jauh 50, 1 m 51, 25 cm 54, 15 cm 56,7', () => {
    expect(kekuatanPerlu(vergensiBenda(Infinity))).toBeCloseTo(50, 10)
    expect(kekuatanPerlu(vergensiBenda(1))).toBeCloseTo(51, 10)
    expect(kekuatanPerlu(vergensiBenda(0.25))).toBeCloseTo(54, 10)
    expect(kekuatanPerlu(vergensiBenda(0.15))).toBeCloseTo(56.667, 3)
  })
  it('mata normal: P santai 50, P maks 54 (titik dekat 25 cm)', () => {
    expect(kekuatanSantai(PENGAMAT_NORMAL)).toBeCloseTo(50, 10)
    expect(kekuatanMaks(PENGAMAT_NORMAL)).toBeCloseTo(54, 10)
  })
  it('15 cm: otot maksimal pun tidak tajam', () => {
    const V = vergensiBenda(0.15)
    const P = kekuatanDipakai(PENGAMAT_NORMAL, V)
    expect(P).toBeCloseTo(54, 10)
    expect(tajam(V, P)).toBe(false)
  })
  it('kartu mendekat dengan otot terkunci: titik temu di belakang retina', () => {
    expect(titikTemu(vergensiBenda(0.25), 50)).toBeGreaterThan(RETINA)
    expect(lebarBercak(vergensiBenda(0.25), 50, 0.004)).toBeGreaterThan(0)
    expect(lebarBercak(vergensiBenda(0.25), 54, 0.004)).toBeCloseTo(0, 10)
  })
  it('sama dengan bayanganLensa (vergensi.ts)', () => {
    const h = bayanganLensa(-0.3, 1 / (50 + 1 / 0.3))
    expect(h.sAksen).toBeCloseTo(RETINA, 10)
    expect(h.m).toBeCloseTo(-0.0667, 3)
  })
  it('latihan: 20 cm → 55 D; P maks 51,5 → titik dekat 66,7 cm', () => {
    expect(kekuatanPerlu(vergensiBenda(0.2))).toBeCloseTo(55, 10)
    expect(-1 / (V_RETINA - 51.5)).toBeCloseTo(0.6667, 3)
  })
})

describe('rantai kacamata #30', () => {
  const rabun = { titikDekat: 0.1, titikJauh: 0.5 }
  const kakek = { titikDekat: 1.0, titikJauh: Infinity }
  it('rabun jauh: P santai 52 D', () => {
    expect(kekuatanSantai(rabun)).toBeCloseTo(52, 10)
  })
  it('pohon jauh, otot terkunci: hanya −2,00 D yang tajam', () => {
    expect(rantaiKacamata(rabun, 0, -2, true).tajam).toBe(true)
    expect(rantaiKacamata(rabun, 0, -2, true).xKacamata).toBeCloseTo(-0.5, 10)
    expect(rantaiKacamata(rabun, 0, -1.75, true).tajam).toBe(false)
    expect(rantaiKacamata(rabun, 0, -2.25, true).tajam).toBe(false)
    expect(rantaiKacamata(rabun, 0, 0, true).tajam).toBe(false)
  })
  it('kakek: koran 25 cm, +3,00 D paling lemah yang tajam; bayangan di 100 cm, 4× tinggi', () => {
    const V = vergensiBenda(0.25)
    expect(rantaiKacamata(kakek, V, 2.75).tajam).toBe(false)
    const r = rantaiKacamata(kakek, V, 3)
    expect(r.tajam).toBe(true)
    expect(r.xKacamata).toBeCloseTo(-1, 10)
    const m = V / r.V2
    expect(m).toBeCloseTo(4, 10)
    expect(ukuranTampak(m * 0.01, 1)).toBeCloseTo(ukuranTampak(0.01, 0.25), 10)
  })
  it('latihan L1–L3: −33,3 cm; −1,25 D; +2 D', () => {
    expect(1 / (vergensiBenda(2) - 2.5)).toBeCloseTo(-0.3333, 3)
    expect(vergensiBenda(0.8) - 0).toBeCloseTo(-1.25, 10)
    expect(vergensiBenda(0.5) - vergensiBenda(0.25)).toBeCloseTo(2, 10)
  })
})

describe('lup #31', () => {
  it('huruf di F (5 cm) lup +20 D: sejajar, ukuran tampak 0,04', () => {
    const l = lup(20, 0.05, 0.002)
    expect(l.sejajar).toBe(true)
    expect(l.VAksen).toBeCloseTo(0, 10)
    expect(l.ukuranTampak).toBeCloseTo(0.04, 10)
  })
  it('perbesaran adik/dewasa/nenek = 2, 5, 10', () => {
    for (const [d, M] of [[0.1, 2], [0.25, 5], [0.5, 10]] as const) expect(0.04 / ukuranTampak(0.002, d)).toBeCloseTo(M, 10)
  })
  it('di luar ±2 mm dari F tidak dianggap sejajar', () => {
    expect(lup(20, 0.0525, 0.002).sejajar).toBe(false)
    expect(lup(20, 0.048, 0.002).sejajar).toBe(true)
  })
})
