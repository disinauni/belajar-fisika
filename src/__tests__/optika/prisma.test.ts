import { describe, expect, it } from 'vitest'
import { hasilPrisma, sebaran } from '../../optika/lib/prisma.js'
import { periksaUrutan } from '../../optika/lib/urutan.js'
import { sudutBias } from '../../optika/lib/pembiasan.js'

const KUNCI = ['merah', 'jingga', 'kuning', 'hijau', 'biru', 'ungu']

describe('prisma (O31)', () => {
  it('putih: keenam warna tiba di dinding, terpisah, ungu paling dibelokkan (paling rendah)', () => {
    const { dinding } = hasilPrisma('putih', false, false)
    expect(dinding).toHaveLength(6)
    const y = Object.fromEntries(dinding.map((d) => [d.warna, d.y]))
    for (let i = 1; i < KUNCI.length; i++) expect(y[KUNCI[i]!]!).toBeLessThan(y[KUNCI[i - 1]!]!)
    expect(sebaran(dinding)).toBeGreaterThan(1)
  })
  it('merah saja: satu titik merah, tidak ada warna baru', () => {
    const { dinding } = hasilPrisma('merah', false, false)
    expect(dinding.map((d) => d.warna)).toEqual(['merah'])
  })
  it('prisma kedua terbalik menyatukan warna kembali (sebaran jauh lebih kecil)', () => {
    const satu = sebaran(hasilPrisma('putih', false, false).dinding)
    const dua = hasilPrisma('putih', true, false).dinding
    expect(dua).toHaveLength(6)
    expect(sebaran(dua)).toBeLessThan(satu / 5)
  })
  it('pembesar ×10 memperlebar sebaran', () => {
    expect(hasilPrisma('putih', false, true).dinding).toHaveLength(6)
    expect(sebaran(hasilPrisma('putih', false, true).dinding)).toBeGreaterThan(5 * sebaran(hasilPrisma('putih', false, false).dinding))
  })
  it('L3: selisih sudut bias merah–ungu pada 45° = 0,32°', () => {
    expect(sudutBias(45, 1, 1.514)! - sudutBias(45, 1, 1.53)!).toBeCloseTo(0.316, 2)
  })
})

describe('urutan (G5)', () => {
  it('benar, terbalik, hampir, salah', () => {
    expect(periksaUrutan(KUNCI, KUNCI)).toBe('benar')
    expect(periksaUrutan(KUNCI, [...KUNCI].reverse())).toBe('terbalik')
    expect(periksaUrutan(KUNCI, ['jingga', 'merah', 'kuning', 'hijau', 'biru', 'ungu'])).toBe('hampir')
    expect(periksaUrutan(KUNCI, ['jingga', 'merah', 'kuning', 'hijau', 'ungu', 'biru'])).toBe('hampir')
    expect(periksaUrutan(KUNCI, ['ungu', 'kuning', 'merah', 'biru', 'hijau', 'jingga'])).toBe('salah')
  })
})

import { lessonO31 } from '../../optika/content/o31-prisma-dispersi.js'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'

describe('kunci latihan #21', () => {
  it('L3: 0,32° benar (juga 0,3° dari pembulatan per sudut); 27,8° satu sudut', () => {
    const t = lessonO31.latihan[2]
    if (t.kind !== 'num-satuan') throw new Error('tipe')
    expect(periksaBesaran('0,32°', t.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('0,3°', t.soal, 'id').status).toBe('benar')
    expect(periksaBesaran('27,8°', t.soal, 'id')).toMatchObject({ kode: 'jebakan' })
    expect(periksaBesaran('27,5°', t.soal, 'id')).toMatchObject({ kode: 'jebakan' })
  })
})
