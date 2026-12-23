import { describe, expect, it } from 'vitest'
import { bayanganLampu, F_KELENGKUNGAN, F_UKUR, lebarBercak, statistik, ulangan, SETENGAH_BERKAS } from '../../optika/lib/bangku-fokus.js'
import { berkasSejajar, telusuri, titik, type Elemen } from '../../optika/lib/sinar.js'

describe('bangku fokus (#23)', () => {
  it('makin melengkung, f makin pendek (jawaban tebakan: lebih dekat)', () => {
    for (let i = 1; i < F_KELENGKUNGAN.length; i++) expect(F_KELENGKUNGAN[i]!).toBeLessThan(F_KELENGKUNGAN[i - 1]!)
    expect(F_KELENGKUNGAN.at(-1)).toBe(F_UKUR)
  })

  it('L1/L2 naskah: rata-rata 10,1 cm, rentang 0,6 cm', () => {
    const s = statistik([9.8, 10.3, 10.1, 9.9, 10.4])!
    expect(s.rata).toBeCloseTo(10.1, 9)
    expect(s.rentang).toBeCloseTo(0.6, 9)
  })

  it('derau deterministik, kecil, dan tidak menyentuh kunci latihan (10,1 cm)', () => {
    for (let i = 0; i < 5; i++) {
      const u = ulangan(i)
      expect(u).toEqual(ulangan(i))
      expect(Math.abs(u.fokus - F_UKUR)).toBeLessThanOrEqual(0.4)
      expect(u.fokus).toBeGreaterThan(11)
    }
    expect(new Set([0, 1, 2, 3, 4].map((i) => ulangan(i).fokus.toFixed(3))).size).toBe(5)
  })

  it('lebar bercak minimum tepat di titik kumpul, dan sama dengan penelusuran mesin', () => {
    const u = ulangan(2)
    expect(lebarBercak(u.fokus, u)).toBeCloseTo(u.w0, 9)
    const x = 20
    const lensa: Elemen = { jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: 5, f: u.fokus }
    const layar: Elemen = { jenis: 'layar', id: 'S', a: titik(x, -10), b: titik(x, 10) }
    const ys = berkasSejajar(titik(-15, 0), 0, 2 * SETENGAH_BERKAS, 9).map((s) => telusuri(s, [lensa, layar]).diLayar!.titik.y)
    const geo = Math.max(...ys) - Math.min(...ys)
    expect(Math.hypot(geo, u.w0)).toBeCloseTo(lebarBercak(x, u), 9)
  })

  it('tahap kedua: lampu 40 cm → bercak tajam lebih jauh dari F′ (17,1 cm), f tetap', () => {
    expect(bayanganLampu(40, 12)).toBeCloseTo(17.14, 2)
    expect(bayanganLampu(40, 12)).toBeGreaterThan(12)
  })
})
