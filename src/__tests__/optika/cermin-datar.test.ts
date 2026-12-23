import { describe, expect, it } from 'vitest'
import { diagO09En } from '../../optika/content/en/o09-garis-normal.js'
import { diagO09 } from '../../optika/content/o09-garis-normal.js'
import {
  arahPantul,
  bacaanJarum,
  cerminkanTitik,
  jepitJarum,
  norm360,
  SENDOK,
  selisihArah,
  selisihGaris,
  titikKenaKeMata,
  titikSendok,
} from '../../optika/lib/cermin-datar.js'
import { periksaPasangGaris } from '../../optika/lib/diag-cermin.js'

describe('geometri dasar Unit 2', () => {
  it('selisih arah dan garis', () => {
    expect(selisihArah(350, 10)).toBe(20)
    expect(selisihGaris(30, 210)).toBe(0)
    expect(selisihGaris(30, 120)).toBe(90)
  })

  it('hukum pantul: sinar dari 150° pada normal 90° keluar ke 30°', () => {
    expect(arahPantul(150, 90)).toBe(30)
    expect(norm360(arahPantul(90, 90))).toBe(90) // sudut datang 0 → balik ke asal
  })

  it('cerminan titik terhadap garis cermin x = 0', () => {
    const q = cerminkanTitik({ x: 30, y: -10 }, { x: 0, y: -30 }, { x: 0, y: 30 })
    expect(q.x).toBeCloseTo(-30)
    expect(q.y).toBeCloseTo(-10)
  })

  it('#12: Ani dan Budi melihat kelereng di titik kaca yang berbeda (y = −20 dan y = 6,7)', () => {
    const A = { x: 0, y: -30 }
    const B = { x: 0, y: 30 }
    const kelereng = { x: 30, y: -10 }
    expect(titikKenaKeMata(kelereng, { x: 60, y: -40 }, A, B)?.y).toBeCloseTo(-20)
    expect(titikKenaKeMata(kelereng, { x: 60, y: 40 }, A, B)?.y).toBeCloseTo(20 / 3)
  })
})

describe('#8 O09 punggung sendok', () => {
  it('setiap titik kena punya arah siku kelipatan 15° (jarum bisa tepat siku)', () => {
    for (let i = 0; i < SENDOK.sudutTitik.length; i++) {
      const t = titikSendok(i)
      expect(t.normal % 15).toBe(0)
      expect(bacaanJarum(t.normal, t.singgung)).toBe(90)
    }
  })

  it('normal di titik berbeda tidak sejajar (menyebar, bukan semua tegak)', () => {
    const arah = SENDOK.sudutTitik.map((_, i) => titikSendok(i).normal)
    expect(new Set(arah).size).toBe(5)
  })

  it('jarum dijepit di sisi luar permukaan dan ber-snap 15°', () => {
    const t = titikSendok(2)
    expect(bacaanJarum(jepitJarum(t.singgung + 97, t.singgung), t.singgung)).toBe(90)
    expect(bacaanJarum(jepitJarum(t.singgung - 30, t.singgung), t.singgung)).toBe(0)
    expect(bacaanJarum(jepitJarum(t.singgung + 200, t.singgung), t.singgung)).toBe(180)
  })
})

describe('#8 O09 diagram pasang-garis', () => {
  for (const [nama, d] of [['id', diagO09], ['en', diagO09En]] as const) {
    it(`${nama}: kunci siku dengan permukaan, di sisi cahaya datang`, () => {
      expect(selisihGaris(d.datar.spek.kunci, 30)).toBe(90)
      expect(selisihArah(d.datar.spek.kunci, 165)).toBeLessThan(90) // sisi yang sama dengan sumber
      expect(selisihGaris(d.cekung.spek.kunci, 315 + 90)).toBe(90)
      expect(periksaPasangGaris(d.datar.spek, 120).benar).toBe(true)
      expect(periksaPasangGaris(d.cekung.spek, 135).benar).toBe(true)
    })

    it(`${nama}: arah meleset menamai miskonsepsinya, tidak ada yang sama dengan kunci`, () => {
      const v = periksaPasangGaris(d.datar.spek, 90)
      expect(v.benar === false && v.miskonsepsi).toBe('mis.normal-selalu-vertikal')
      const v2 = periksaPasangGaris(d.cekung.spek, 90)
      expect(v2.benar === false && v2.miskonsepsi).toBe('mis.normal-satu-arah')
      for (const s of [d.datar.spek, d.cekung.spek]) for (const m of s.meleset) expect(selisihArah(m.arah, s.kunci)).toBeGreaterThan(0)
      const v3 = periksaPasangGaris(d.datar.spek, 75)
      expect(v3.benar === false && v3.kode).toBe('lainnya')
    })
  }
})
