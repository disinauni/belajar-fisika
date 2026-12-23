import { describe, expect, it } from 'vitest'
import {
  arahSesudah, fPembuatLensa, jalurDuaPermukaan, KUNCI_DUA_PERMUKAAN, periksaDuaPermukaan, poligonBikonveks, tebalTengah,
} from '../../optika/lib/lensa-dua-permukaan.js'
import { telusuri, titik, type Elemen } from '../../optika/lib/sinar.js'

const BENTUK = { R: 8, h: 5 }

/** x tempat ruas terakhir memotong sumbu y = 0. */
const potongSumbu = (a: { x: number; y: number }, b: { x: number; y: number }) => a.x + ((0 - a.y) * (b.x - a.x)) / (b.y - a.y)

function adegan(nIsi: number, nSekitar: number): Elemen[] {
  const el: Elemen[] = []
  if (nSekitar !== 1) el.push({ jenis: 'medium', id: 'akuarium', n: nSekitar, titik: [titik(-60, 30), titik(60, 30), titik(60, -30), titik(-60, -30)] })
  el.push({ jenis: 'medium', id: 'lensa', n: nIsi, titik: poligonBikonveks(BENTUK) })
  return el
}

describe('rumus pembuat lensa (#22 Hitung)', () => {
  it('kaca di air 3,9× lebih lemah dari kaca di udara; gelembung udara di air negatif, |f| 2,0×', () => {
    const udara = fPembuatLensa(1.5, 1, 8)
    const air = fPembuatLensa(1.5, 1.33, 8)
    const gelembung = fPembuatLensa(1, 1.33, 8)
    expect(udara).toBeCloseTo(8, 9)
    expect(air / udara).toBeCloseTo(3.9, 1)
    expect(gelembung).toBeLessThan(0)
    expect(Math.abs(gelembung) / udara).toBeCloseTo(2.0, 1)
    expect(fPembuatLensa(1.33, 1.33, 8)).toBe(Infinity)
  })

  it('tebal tengah bentuk peraga', () => {
    expect(tebalTengah(BENTUK)).toBeCloseTo(3.51, 2)
  })
})

describe('Snell eksak di dua permukaan (medium poligon)', () => {
  const sinarDekat = (nIsi: number, nSekitar: number, y = 2) => {
    const j = telusuri({ asal: titik(-40, y), arah: titik(1, 0) }, adegan(nIsi, nSekitar), { jangkauan: 200 })
    return j
  }

  it('kaca di udara: dua kali belok, sinar dekat sumbu memotong sumbu dekat f model tipis', () => {
    const j = sinarDekat(1.5, 1)
    expect(j.ruas.filter((r) => r.akhir === 'bias')).toHaveLength(2)
    const r = j.ruas[2]!
    expect(potongSumbu(r.a, r.b)).toBeGreaterThan(8)
    expect(potongSumbu(r.a, r.b)).toBeLessThan(9.2)
  })

  it('kaca di air: masih mengumpul, ±3,9× lebih jauh', () => {
    // ruas[2] = di air sesudah lensa (ruas berikutnya sudah keluar dinding akuarium)
    const r = sinarDekat(1.5, 1.33).ruas[2]!
    const x = potongSumbu(r.a, r.b)
    expect(x).toBeGreaterThan(29)
    expect(x).toBeLessThan(33)
  })

  it('gelembung udara di air: menyebar (sinar keluar naik menjauhi sumbu)', () => {
    const r = sinarDekat(1, 1.33).ruas[2]!
    expect(r.b.y).toBeGreaterThan(r.a.y)
  })

  it('isi air di air: tidak ada belokan', () => {
    const j = sinarDekat(1.33, 1.33)
    const r = j.ruas.at(-1)!
    expect(r.b.y).toBeCloseTo(2, 9)
  })
})

describe('instrumen SINAR-BIAS dua permukaan (#22 L1)', () => {
  it('kunci: normal ke pusat; mendekati lalu menjauhi; hasil akhir menuju sumbu', () => {
    expect(periksaDuaPermukaan(KUNCI_DUA_PERMUKAAN).status).toBe('benar')
    const j = jalurDuaPermukaan(BENTUK, 3, 1.5, 'mendekati-normal', 'menjauhi-normal', -20)
    expect(j.arahAkhir).not.toBeNull()
    expect(j.arahAkhir!.y).toBeLessThan(0)
    expect(j.arahAkhir!.x).toBeGreaterThan(0)
  })

  it('kode salah per dimensi', () => {
    const k = (p: Partial<typeof KUNCI_DUA_PERMUKAAN> | Record<string, string | null>) => {
      const v = periksaDuaPermukaan({ ...KUNCI_DUA_PERMUKAAN, ...p } as never)
      return v.status === 'salah' ? v.kode : 'benar'
    }
    expect(k({ normal1: 'mendatar' })).toBe('normal-mendatar')
    expect(k({ normal2: 'tegak' })).toBe('normal-tegak')
    expect(k({ normal2: null })).toBe('normal-kosong')
    expect(k({ belok2: 'mendekati-normal' })).toBe('belok2-mendekati')
    expect(k({ belok1: 'menjauhi-normal' })).toBe('belok1-menjauhi')
  })

  it('kandidat kualitatif: "menjauhi" di permukaan masuk berbelok ke sisi lain dengan simpangan sama', () => {
    const nrm = titik(-Math.cos(0.4), Math.sin(0.4))
    const d = titik(1, 0)
    const benar = arahSesudah(d, nrm, 1, 1.5, 'mendekati-normal')
    const lawan = arahSesudah(d, nrm, 1, 1.5, 'menjauhi-normal')
    const sb = Math.atan2(benar.y, benar.x)
    const sl = Math.atan2(lawan.y, lawan.x)
    expect(sl).toBeCloseTo(-sb, 9)
    expect(arahSesudah(d, nrm, 1, 1.5, 'lurus')).toEqual(d)
  })
})
