import { describe, expect, it } from 'vitest'
import { jejakBerkas, lebarBercak, potongSumbu } from '../../optika/lib/aberasi.js'

describe('aberasi sferis #34 (angka naskah)', () => {
  it('titik potong sumbu: 0,1R → 0,4975R … 0,8R → 0,167R', () => {
    const R = 1
    expect(potongSumbu(0.1, R)).toBeCloseTo(0.4975, 4)
    expect(potongSumbu(0.3, R)).toBeCloseTo(0.476, 3)
    expect(potongSumbu(0.5, R)).toBeCloseTo(0.423, 3)
    expect(potongSumbu(0.6, R)).toBeCloseTo(0.375, 3)
    expect(potongSumbu(0.8, R)).toBeCloseTo(0.167, 3)
  })
  it('mesin sinar.ts (bola sungguhan) memotong sumbu di tempat yang sama', () => {
    const R = 20
    const [j] = jejakBerkas(R, 0.8 * R, 0.8 * R, false, 1)
    // berkas satu sinar = sinar sumbu; uji sinar tepi lewat berkas 2 sinar
    expect(j).toBeDefined()
    const tepi = jejakBerkas(R, 0.6 * R / 0.985, 0.6 * R / 0.985, false, 2)[1]!
    const r = tepi.ruas[1]!
    const t = -r.a.y / (r.b.y - r.a.y)
    const x = r.a.x + t * (r.b.x - r.a.x)
    expect(-x).toBeCloseTo(potongSumbu(0.6 * R, R), 6)
  })
  it('makin lebar makin kabur; paraksial selalu tajam', () => {
    const R = 20
    const b3 = lebarBercak(R, 0.3 * R, 0.3 * R, false)
    const b6 = lebarBercak(R, 0.6 * R, 0.6 * R, false)
    expect(b6).toBeGreaterThan(5 * b3)
    expect(lebarBercak(R, 0.8 * R, 0.8 * R, true)).toBeLessThan(1e-9)
  })
  it('diafragma mengembalikan ketajaman tanpa paraksial', () => {
    const R = 20
    expect(lebarBercak(R, 0.8 * R, 0.3 * R, false)).toBeCloseTo(lebarBercak(R, 0.3 * R, 0.3 * R, false), 9)
  })
})
