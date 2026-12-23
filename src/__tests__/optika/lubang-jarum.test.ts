import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { lessonO07En } from '../../optika/content/en/o07-lubang-jarum.js'
import { lessonO07 } from '../../optika/content/o07-lubang-jarum.js'
import {
  AMBANG_BESAR,
  AMBANG_KECIL,
  kabur,
  LAYAR_AWAL,
  LAYAR_MAKS,
  LAYAR_MIN,
  lubangTerbaik,
  perbesaran,
  periksaLewatLubang,
  tahap3Tercapai,
  tinggiBayangan,
  tinggiGambarPohonCm,
  UKURAN_LUBANG,
} from '../../optika/lib/lubang-jarum.js'

describe('lubang jarum (O07)', () => {
  it('gambar terbalik: ujung atas (A) mendarat di bawah (jawaban tebakan)', () => {
    expect(tinggiBayangan(5, LAYAR_AWAL)).toBeCloseTo(-2.5, 9)
    expect(tinggiBayangan(-5, LAYAR_AWAL)).toBeCloseTo(2.5, 9)
  })

  it('segitiga kembar: perbesaran = s′/s, ×1 tepat di 30 cm', () => {
    expect(perbesaran(30)).toBe(1)
    expect(perbesaran(45)).toBe(1.5)
    expect(tahap3Tercapai(30.5)).toBe(true)
    expect(tahap3Tercapai(31)).toBe(false)
  })

  it('lubang besar: kabur geometris (bentuk lubang); lubang sangat kecil: kabur difraksi', () => {
    expect(kabur(10, LAYAR_AWAL).dominan).toBe('geometri')
    expect(kabur(0.2, LAYAR_AWAL).dominan).toBe('difraksi')
    const terbaik = lubangTerbaik(LAYAR_AWAL)
    expect(terbaik).toBeGreaterThan(0.3)
    expect(terbaik).toBeLessThan(0.5)
    // kabur di 0,2 mm lebih besar daripada di ukuran terbaik: "kabur lagi"
    expect(kabur(0.2, LAYAR_AWAL).lebarMm).toBeGreaterThan(kabur(terbaik, LAYAR_AWAL).lebarMm * 1.5)
  })

  it('slider lubang mencapai kedua ambang tahap 2', () => {
    expect(UKURAN_LUBANG.some((d) => d >= AMBANG_BESAR)).toBe(true)
    expect(UKURAN_LUBANG.some((d) => d <= AMBANG_KECIL)).toBe(true)
  })

  it('L1 lewat-lubang: kunci dan prioritas pesan', () => {
    expect(periksaLewatLubang({ aturanA: 'lurus-terus', aturanB: 'lurus-terus', daratA: 'bawah', daratB: 'atas' })).toEqual({ benar: true })
    expect(periksaLewatLubang({ aturanA: 'mendatar-dari-lubang', aturanB: 'berhenti-di-lubang', daratA: 'tengah', daratB: 'tengah' })).toMatchObject({ kode: 'berhenti' })
    expect(periksaLewatLubang({ aturanA: 'lurus-terus', aturanB: 'lurus-terus', daratA: 'atas', daratB: 'bawah' })).toMatchObject({ kode: 'a-mendarat' })
    expect(periksaLewatLubang({ aturanA: 'lurus-terus', aturanB: null, daratA: 'bawah', daratB: 'atas' })).toMatchObject({ kode: 'belum-lengkap' })
  })

  it('L2: 6 m × 20 cm / 30 m = 4 cm; diterima 0,04 m dan 40 mm; jebakan naskah', () => {
    expect(tinggiGambarPohonCm()).toBeCloseTo(4, 9)
    for (const [k, lang] of [[lessonO07, 'id'], [lessonO07En, 'en']] as const) {
      const t = k.latihan.find((x) => x.id === 'num-pohon')
      if (!t || t.kind !== 'num-satuan') throw new Error('num-pohon hilang')
      expect(periksaBesaran('4 cm', t.soal, lang).status).toBe('benar')
      expect(periksaBesaran(lang === 'id' ? '0,04 m' : '0.04 m', t.soal, lang).status).toBe('benar')
      expect(periksaBesaran('40 mm', t.soal, lang).status).toBe('benar')
      expect(periksaBesaran('900 m', t.soal, lang)).toMatchObject({ kode: 'jebakan', miskonsepsi: 'mis.rasio-terbalik' })
      expect(periksaBesaran('4 m', t.soal, lang)).toMatchObject({ kode: 'jebakan' })
      expect(periksaBesaran('6 m', t.soal, lang)).toMatchObject({ kode: 'jebakan', miskonsepsi: 'mis.citra-seukuran-benda' })
    }
  })

  it('peraga tidak membocorkan L2: perbesaran peraga tidak pernah 1/150', () => {
    expect(perbesaran(LAYAR_MIN)).toBeGreaterThan(1 / 10)
    expect(perbesaran(LAYAR_MAKS)).toBeLessThan(2)
  })
})
