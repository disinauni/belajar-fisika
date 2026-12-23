import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { ANAK, bukaanCukup } from '../../optika/components/PeragaSelotipCermin.js'
import { diagO15En, lessonO15En } from '../../optika/content/en/o15-medan-pandang-cermin.js'
import { diagO15, lessonO15 } from '../../optika/content/o15-medan-pandang-cermin.js'
import { rentangTerlihat } from '../../optika/lib/cermin-datar.js'
import { kunciBadan, periksaTitikPantulBadan } from '../../optika/lib/diag-cermin.js'

describe('#14 O15 peraga selotip', () => {
  it('bukaan awal 125–175: terlihat 100 (pinggang) sampai di atas ubun-ubun, tidak bergantung jarak', () => {
    expect(rentangTerlihat(ANAK.mata, 125, 175)).toEqual({ dari: 100, sampai: 200 })
  })
  it('jawaban mesin tantangan: 75–155, bukaan 80 = setengah 160', () => {
    expect(bukaanCukup(75, 155)).toBe(true)
    expect(bukaanCukup(76, 155)).toBe(false)
    expect(bukaanCukup(75, 154)).toBe(false)
    expect(bukaanCukup(70, 160)).toBe(false) // 90 cm > 82
    expect(bukaanCukup(74, 156)).toBe(true) // 82 cm
  })
})

describe('#14 O15 latihan', () => {
  it('L1 kunci kaki 79, ubun 164; miskonsepsi dipetakan', () => {
    for (const d of [diagO15, diagO15En]) {
      expect(kunciBadan(d.spek)).toEqual({ kaki: 79, ubun: 164 })
      expect(d.spek.penanda).toContain(79)
      expect(d.spek.penanda).toContain(164)
      expect(periksaTitikPantulBadan(d.spek, { kaki: 79, ubun: 164 }).vonis.benar).toBe(true)
      const v = periksaTitikPantulBadan(d.spek, { kaki: 85, ubun: 164 }).vonis
      expect(!v.benar && v.miskonsepsi).toBe('mis.titik-pantul-tengah-badan')
      const w = periksaTitikPantulBadan(d.spek, { kaki: 79, ubun: 170 }).vonis
      expect(!w.benar && w.kode).toBe('ubun-setinggi-badan')
      const b = periksaTitikPantulBadan(d.spek, { kaki: null, ubun: 164 }).vonis
      expect(!b.benar && b.kode).toBe('belum')
    }
  })
  it('L2 86 cm (menerima 0,86 m), jebakan 172 cm', () => {
    for (const k of [lessonO15, lessonO15En]) {
      const l = k.latihan[1]
      if (l.kind !== 'num-satuan') throw new Error()
      expect(l.soal.nilai).toBe((172 + 160) / 2 - 160 / 2)
    }
    const l = lessonO15.latihan[1]
    if (l.kind !== 'num-satuan') throw new Error()
    expect(periksaBesaran('0,86 m', l.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('86 cm', l.soal, 'id').status).toBe('benar')
    const v = periksaBesaran('172 cm', l.soal, 'id')
    expect(v.status === 'salah' && v.miskonsepsi).toBe('mis.cermin-setinggi-badan')
  })
  it('L3 adik: titik pantul kaki 55 cm di bawah tepi 80; terlihat dari 50 cm', () => {
    expect(rentangTerlihat(110, 80, 166).dari).toBe(50)
  })
})
