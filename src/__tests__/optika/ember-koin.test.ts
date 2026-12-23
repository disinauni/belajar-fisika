import { describe, expect, it } from 'vitest'
import { lessonO28 } from '../../optika/content/o28-kedalaman-semu.js'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { DALAM_EMBER, lihatEmber } from '../../optika/lib/ember-koin.js'

describe('ember dan mata (O28)', () => {
  it('pandangan tegak: koin tampak ±30 cm (40/1,33), bukan 40', () => {
    expect(lihatEmber(0).dalamTampak).toBeCloseTo(DALAM_EMBER / 1.33, 0)
  })
  it('makin miring makin dangkal, di bawah h/n', () => {
    let lalu = lihatEmber(0).dalamTampak
    for (const s of [20, 40, 60, 75]) {
      const d = lihatEmber(s).dalamTampak
      expect(d).toBeLessThan(lalu)
      lalu = d
    }
    expect(lihatEmber(60).dalamTampak).toBeLessThan(DALAM_EMBER / 1.33 - 8)
  })
  it('bayangan bergeser ke arah mata', () => {
    expect(lihatEmber(60).bayangan.x).toBeGreaterThan(0)
  })
  it('kunci latihan', () => {
    const [l1, l2] = lessonO28.latihan
    if (l1.kind !== 'num-satuan' || l2.kind !== 'num-satuan') throw new Error('tipe')
    expect(periksaBesaran('1,50 m', l1.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('150 cm', l1.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('2,66 m', l1.soal, 'id')).toMatchObject({ miskonsepsi: 'mis.air-memperdalam' })
    expect(periksaBesaran('2,0 m', l1.soal, 'id')).toMatchObject({ kode: 'jebakan' })
    expect(periksaBesaran('0,80 m', l2.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('0,45 m', l2.soal, 'id')).toMatchObject({ kode: 'jebakan' })
  })
})

describe('geometri ember jujur', () => {
  it('pada semua posisi mata, sinar keluar di dalam ember dan lolos di atas bibir (x = 39,5, y = 1,5)', () => {
    for (let s = 0; s <= 75; s += 5) {
      for (const r of lihatEmber(s).sinar) {
        expect(Math.abs(r.P.x)).toBeLessThan(38)
        if (r.mata.x > 39.5) {
          const t = (39.5 - r.P.x) / (r.mata.x - r.P.x)
          expect(t * r.mata.y).toBeGreaterThan(1.5)
        }
      }
    }
  })
})
