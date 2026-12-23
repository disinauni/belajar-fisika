import { describe, expect, it } from 'vitest'
import { fokusSusunan, kekuatanSusunan } from '../../optika/lib/tumpukan-lensa.js'
import { berkasSejajar, telusuri, titik } from '../../optika/lib/sinar.js'

describe('tumpukan lensa (#26)', () => {
  it('Hitung naskah: 1A 50 cm, 2A 25 cm, 3A 16,7 cm, A+B tak hingga', () => {
    expect(fokusSusunan({ a: 1, b: 0 })).toBeCloseTo(0.5, 9)
    expect(fokusSusunan({ a: 2, b: 0 })).toBeCloseTo(0.25, 9)
    expect(fokusSusunan({ a: 3, b: 0 })).toBeCloseTo(0.1667, 4)
    expect(fokusSusunan({ a: 1, b: 1 })).toBe(Infinity)
    expect(kekuatanSusunan({ a: 2, b: 1 })).toBe(2)
  })

  it('jawaban tebakan: dua lensa A memfokuskan di 25 cm, bukan 100 atau 12,5', () => {
    const f = fokusSusunan({ a: 2, b: 0 }) * 100
    expect(f).not.toBeCloseTo(100)
    expect(f).not.toBeCloseTo(12.5)
    expect(f).toBeCloseTo(25, 9)
  })

  it('lensa tipis berkekuatan 0 (f = ∞) di mesin: berkas tetap sejajar', () => {
    for (const s of berkasSejajar(titik(-20, 0), 0, 6, 5)) {
      const r = telusuri(s, [{ jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: 5, f: Infinity }]).ruas.at(-1)!
      expect(r.b.y).toBeCloseTo(r.a.y, 9)
    }
  })
})
