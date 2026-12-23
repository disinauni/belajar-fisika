import { describe, expect, it } from 'vitest'
import { KANDIDAT_TITIK, periksaPilihTitik, snapMm, SOAL_PILIH_TITIK, telusuriKartu, tinggiDiDinding, titikKembali } from '../../optika/lib/kartu-berlubang.js'
import { lessonO02En } from '../../optika/content/en/o02-cahaya-lurus.js'
import { lessonO02 } from '../../optika/content/o02-cahaya-lurus.js'

describe('kartu berlubang (O02)', () => {
  it('ketiga lubang segaris: cahaya sampai dinding, bercak di garis', () => {
    const h = telusuriKartu(0)
    expect(h.berhentiDi).toBe('dinding')
    expect(h.bercakDinding![0]).toBeLessThan(0)
    expect(h.bercakDinding![1]).toBeGreaterThan(0)
  })

  it('kartu tengah naik 1 cm: dinding gelap, bercak di muka kartu tengah 1 cm di bawah lubangnya (jawaban tebakan)', () => {
    const h = telusuriKartu(1)
    expect(h.fraksi).toBe(0)
    expect(h.berhentiDi).toBe(1)
    const pusat = (h.bercakKartu![0] + h.bercakKartu![1]) / 2
    expect(pusat).toBeCloseTo(0, 6)
  })

  it('jendela lolos ±1,5 mm di sekitar garis', () => {
    expect(titikKembali(0.15)).toBe(true)
    expect(titikKembali(-0.15)).toBe(true)
    expect(titikKembali(0.2)).toBe(false)
    expect(titikKembali(-0.3)).toBe(false)
  })

  it('snap 1 mm dan batas ±3 cm', () => {
    expect(snapMm(0.137)).toBe(0.1)
    expect(snapMm(9)).toBe(3)
  })

  it('L1 pilih-titik: garis bohlam lewat lubang mendarat di 2 cm, hanya t2 benar', () => {
    expect(tinggiDiDinding(SOAL_PILIH_TITIK)).toBe(2)
    expect(KANDIDAT_TITIK.filter(periksaPilihTitik)).toEqual(['t2'])
  })

  it('konten: setiap distraktor diag punya umpan balik ID dan EN', () => {
    for (const k of KANDIDAT_TITIK.filter((k) => !periksaPilihTitik(k))) {
      expect((lessonO02.peraga.diag.umpanBalik as Record<string, string>)[k]).toBeTruthy()
      expect((lessonO02En.peraga.diag.umpanBalik as Record<string, string>)[k]).toBeTruthy()
    }
  })

  it('peraga tidak membocorkan L1: geometri peraga mendatar, L1 miring', () => {
    expect(telusuriKartu(0).kipas[0]).toBeCloseTo(-telusuriKartu(0).kipas[1], 9)
  })
})
