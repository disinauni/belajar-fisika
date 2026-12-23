import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { tigaPosisiTersebar } from '../../optika/components/PeragaDuaPengamat.js'
import { diagO13En, lessonO13En } from '../../optika/content/en/o13-bayangan-cermin-datar.js'
import { diagO13, lessonO13 } from '../../optika/content/o13-bayangan-cermin-datar.js'
import { jarak } from '../../optika/lib/cermin-datar.js'
import { bayanganBenda, periksaTitikPantul, temuPerpanjangan, type SinarPilihan } from '../../optika/lib/diag-cermin.js'

const s = (titik: number | null, garis: SinarPilihan['garis']): SinarPilihan => ({ titik, garis })

describe('#12 O13 diagram titik-pantul', () => {
  it('semua pasangan penanda berbeda bertemu di bayangan geometris (−20, 0) = wilayah kunci', () => {
    const sp = diagO13.spek
    const kunci = sp.wilayah.find((w) => w.id === sp.kunci)!
    const bay = bayanganBenda(sp)
    expect(jarak(bay, kunci)).toBeLessThan(1e-9)
    for (let i = 0; i < sp.penanda.length; i++)
      for (let j = i + 1; j < sp.penanda.length; j++) {
        const q = temuPerpanjangan(sp, i, j)!
        expect(jarak(q, bay)).toBeLessThan(1e-9)
      }
  })

  it('urutan vonis: jumlah → kembar → jenis garis → wilayah', () => {
    for (const d of [diagO13, diagO13En]) {
      const sp = d.spek
      const kode = (x: SinarPilihan[], w: string | null) => {
        const v = periksaTitikPantul(sp, x, w).vonis
        return v.benar ? 'benar' : v.kode
      }
      expect(kode([s(1, 'putus'), s(null, null)], 'belakang-20')).toBe('kurang-sinar')
      expect(kode([s(1, 'putus'), s(1, 'putus')], 'belakang-20')).toBe('sinar-kembar')
      expect(kode([s(1, 'penuh'), s(3, 'putus')], 'belakang-20')).toBe('garis-penuh')
      expect(kode([s(1, 'tanpa'), s(3, 'putus')], 'belakang-20')).toBe('perpanjangan-hilang')
      expect(kode([s(1, 'putus'), s(3, 'putus')], 'permukaan')).toBe('wilayah-permukaan')
      expect(kode([s(0, 'putus'), s(4, 'putus')], 'belakang-20')).toBe('benar')
      const v = periksaTitikPantul(sp, [s(1, 'penuh'), s(3, 'putus')], null)
      expect(v.perSinar).toEqual([false, true])
    }
  })
})

describe('#12 O13 peraga dan latihan', () => {
  it('tiga posisi mata saling ≥ 20 cm', () => {
    expect(tigaPosisiTersebar([-40, -20, 0])).toBe(true)
    expect(tigaPosisiTersebar([-40, -30, -20, -10])).toBe(false)
    expect(tigaPosisiTersebar([-40, -25, -20, 0])).toBe(true)
    expect(tigaPosisiTersebar([-40, -30, -25])).toBe(false)
  })

  it('L2 3,0 m (menerima 300 cm), L3 2,0 m dengan jebakan 2,5 m', () => {
    for (const k of [lessonO13, lessonO13En]) {
      const l2 = k.latihan[1]
      const l3 = k.latihan[2]
      if (l2.kind !== 'num-satuan' || l3.kind !== 'num-satuan') throw new Error()
      expect(l2.soal.nilai).toBe(2 * 1.5)
      expect(l3.soal.nilai).toBe(2 * (1.5 - 0.5))
    }
    const l2 = lessonO13.latihan[1]
    const l3 = lessonO13.latihan[2]
    if (l2.kind !== 'num-satuan' || l3.kind !== 'num-satuan') throw new Error()
    expect(periksaBesaran('300 cm', l2.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('3,0 m', l2.soal, 'id').status).toBe('benar')
    const v = periksaBesaran('2,5 m', l3.soal, 'id')
    expect(v.status === 'salah' && v.miskonsepsi).toBe('mis.bayangan-diam')
  })
})
