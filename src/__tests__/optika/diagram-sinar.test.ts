import { describe, expect, it } from 'vitest'
import {
  ATURAN, aturanSah, bayanganKunci, geometriSinar, miskonsepsiPasangan, PALET, periksaSinar, perluPerpanjangan, titikTemu,
  type ElemenDiagram, type SinarSiswa, type SpekDiagram,
} from '../../optika/lib/diagram-sinar.js'

const spek = (elemen: ElemenDiagram, f: number, jarakBenda: number, nilai: SpekDiagram['nilai'] = ['sinar', 'jenis-garis', 'wilayah', 'sifat']): SpekDiagram => ({
  elemen, f, jarakBenda, tinggiBenda: 3, minimalSinar: 2, nilai,
})

describe('bayanganKunci (persamaan vergensi)', () => {
  it('lensa cembung f = 10: tabel #25 L3 (30, 20, 15, 6 cm)', () => {
    const t = [30, 20, 15, 6].map((s) => bayanganKunci(spek('lensa-cembung', 10, s)))
    expect(t.map((b) => Number(b.xAksen.toFixed(4)))).toEqual([15, 20, 30, -15])
    expect(t.map((b) => Number(b.m.toFixed(4)))).toEqual([-0.5, -1, -2, 2.5])
    expect(t.map((b) => b.wilayah)).toEqual(['antara-F-2F', 'di-2F', 'di-luar-2F', 'sisi-benda-maya'])
    expect(t.map((b) => b.sifat.ukuran)).toEqual(['diperkecil', 'sama', 'diperbesar', 'diperbesar'])
    expect(t[3]!.sifat).toEqual({ jenis: 'maya', tegak: 'tegak', ukuran: 'diperbesar' })
  })

  it('#24 L3: f = 10, benda 25 → x′ = +16,7 (antara F′ dan 2F′)', () => {
    const b = bayanganKunci(spek('lensa-cembung', 10, 25))
    expect(b.xAksen).toBeCloseTo(16.667, 2)
    expect(b.wilayah).toBe('antara-F-2F')
  })

  it('#28: lensa cekung selalu maya, tegak, diperkecil, di antara F dan lensa', () => {
    for (const s of [2, 5, 20, 25, 30, 100, 300]) {
      const b = bayanganKunci(spek('lensa-cekung', 20, s))
      expect(b.sifat).toEqual({ jenis: 'maya', tegak: 'tegak', ukuran: 'diperkecil' })
      expect(b.wilayah).toBe('antara-F-dan-lensa-sisi-benda')
    }
    expect(bayanganKunci(spek('lensa-cekung', 20, 30)).xAksen).toBeCloseTo(-12, 6)
  })

  it('benda di F lensa cembung: tak hingga', () => {
    expect(bayanganKunci(spek('lensa-cembung', 10, 10)).wilayah).toBe('tak-hingga')
  })

  it('cermin cekung: nyata di depan (xRuang negatif); cembung: di balik cermin', () => {
    const c = bayanganKunci(spek('cermin-cekung', 10, 30))
    expect(c.xRuang).toBeCloseTo(-15, 6)
    expect(c.wilayah).toBe('antara-F-dan-C')
    expect(bayanganKunci(spek('cermin-cembung', 10, 30)).wilayah).toBe('di-balik-cermin-dalam-f')
  })
})

describe('geometri aturan = persamaan (pelindung bug tabel ATURAN)', () => {
  const kasus: [ElemenDiagram, number, number][] = [
    ['lensa-cembung', 10, 25], ['lensa-cembung', 10, 15], ['lensa-cembung', 10, 6], ['lensa-cembung', 8, 20],
    ['lensa-cekung', 20, 30], ['lensa-cekung', 25, 10], ['cermin-cekung', 10, 30], ['cermin-cekung', 10, 5], ['cermin-cembung', 10, 20],
  ]
  for (const [e, f, s] of kasus) {
    it(`${e} f=${f} s=${s}: setiap pasangan aturan sah bertemu di bayangan kunci`, () => {
      const sp = spek(e, f, s)
      const kunci = bayanganKunci(sp)
      const a = ATURAN[e]
      for (let i = 0; i < a.length; i++)
        for (let j = i + 1; j < a.length; j++) {
          const p = titikTemu(sp, { masuk: a[i]![0], keluar: a[i]![1] }, { masuk: a[j]![0], keluar: a[j]![1] })
          expect(p).not.toBeNull()
          expect(p!.x).toBeCloseTo(kunci.xRuang, 6)
          expect(p!.y).toBeCloseTo(kunci.m * sp.tinggiBenda, 6)
        }
    })
  }

  it('sinar pusat lensa lurus: arah datang = arah pergi', () => {
    const g = geometriSinar(spek('lensa-cembung', 10, 25), { masuk: 'menuju-pusat-optik', keluar: 'lurus' })
    expect(g.pergiDari.y).toBeCloseTo(0, 9)
    expect(g.pergiArah.y / g.pergiArah.x).toBeCloseTo(-3 / 25, 9)
  })
})

describe('palet', () => {
  it('setiap aturan sah tersedia di palet elemennya', () => {
    for (const e of Object.keys(ATURAN) as ElemenDiagram[]) {
      const p = PALET[e.startsWith('lensa') ? 'lensa' : 'cermin']
      for (const [m, k] of ATURAN[e]) {
        expect(p.masuk).toContain(m)
        expect(p.keluar).toContain(k)
      }
    }
  })

  it('pasangan keliru dikenal menamai miskonsepsinya', () => {
    expect(miskonsepsiPasangan('lensa-cembung', { masuk: 'sejajar-sumbu', keluar: 'balik-pada-dirinya' })).toBe('mis.palet-cermin-di-lensa')
    expect(miskonsepsiPasangan('lensa-cembung', { masuk: 'menuju-pusat-optik', keluar: 'lewat-F-belakang' })).toBe('mis.pusat-optik-membiaskan')
    expect(miskonsepsiPasangan('lensa-cekung', { masuk: 'sejajar-sumbu', keluar: 'lewat-F-belakang' })).toBe('mis.cekung-dianggap-memusatkan')
    expect(miskonsepsiPasangan('cermin-cekung', { masuk: 'lewat-C', keluar: 'lurus' })).toBe('mis.sinar-C-tak-dipantulkan')
    expect(aturanSah('lensa-cembung', { masuk: 'menuju-pusat-optik', keluar: 'lurus' })).toBe(true)
  })
})

describe('periksaSinar', () => {
  const r = (masuk: SinarSiswa['masuk'], keluar: SinarSiswa['keluar'], perpanjanganMaya = false): SinarSiswa => ({ masuk, keluar, perpanjanganMaya })
  const s24 = spek('lensa-cembung', 10, 25, ['sinar', 'jenis-garis'])

  it('#24 L3: dua aturan sah berbeda, garis penuh → benar', () => {
    expect(periksaSinar(s24, [r('sejajar-sumbu', 'lewat-F-belakang'), r('menuju-pusat-optik', 'lurus')]).status).toBe('benar')
  })

  it('sinar kembar, kurang sinar, aturan tak sah', () => {
    const k = periksaSinar(s24, [r('sejajar-sumbu', 'lewat-F-belakang'), r('sejajar-sumbu', 'lewat-F-belakang')])
    expect(k.status === 'salah' && k.kode).toBe('sinar-kembar')
    const kurang = periksaSinar(s24, [r('sejajar-sumbu', 'lewat-F-belakang')])
    expect(kurang.status === 'salah' && kurang.kode).toBe('kurang-sinar')
    const tak = periksaSinar(s24, [r('sejajar-sumbu', 'lewat-F-belakang'), r('menuju-pusat-optik', 'lewat-F-belakang')])
    expect(tak.status === 'salah' && tak.kode).toBe('aturan-tak-sah')
    expect(tak.status === 'salah' && tak.miskonsepsi).toBe('mis.pusat-optik-membiaskan')
    expect(tak.perSinar).toEqual([true, false])
  })

  it('perpanjangan: tak perlu untuk bayangan nyata, wajib untuk maya', () => {
    const v = periksaSinar(s24, [r('sejajar-sumbu', 'lewat-F-belakang', true), r('menuju-pusat-optik', 'lurus')])
    expect(v.status === 'salah' && v.kode).toBe('perpanjangan-tak-perlu')
    const s6 = spek('lensa-cembung', 10, 6)
    expect(perluPerpanjangan(s6)).toBe(true)
    const h = periksaSinar(s6, [r('sejajar-sumbu', 'lewat-F-belakang'), r('menuju-pusat-optik', 'lurus')])
    expect(h.status === 'salah' && h.kode).toBe('perpanjangan-hilang')
  })

  it('#25 L1: wilayah dan sifat dinilai per dimensi', () => {
    const s = spek('lensa-cembung', 10, 15)
    const sinar = [r('sejajar-sumbu', 'lewat-F-belakang'), r('lewat-F-depan', 'sejajar-sumbu')]
    expect(periksaSinar(s, sinar, null).status === 'salah' && (periksaSinar(s, sinar, null) as { kode: string }).kode).toBe('wilayah-kosong')
    const w = periksaSinar(s, sinar, 'antara-F-2F')
    expect(w.status === 'salah' && w.kode).toBe('wilayah-salah')
    const u = periksaSinar(s, sinar, 'di-luar-2F', { jenis: 'nyata', tegak: 'terbalik', ukuran: 'diperkecil' })
    expect(u.status === 'salah' && u.kode === 'sifat-salah' && u.dimensiSifat).toBe('ukuran')
    expect(periksaSinar(s, sinar, 'di-luar-2F', { jenis: 'nyata', tegak: 'terbalik', ukuran: 'diperbesar' }).status).toBe('benar')
  })

  it('#28 L3: lensa cekung, perpanjangan wajib, wilayah antara F dan lensa', () => {
    const s = spek('lensa-cekung', 20, 30)
    const sinar = [r('sejajar-sumbu', 'seolah-dari-F-depan', true), r('menuju-pusat-optik', 'lurus', true)]
    expect(periksaSinar(s, sinar, 'antara-F-dan-lensa-sisi-benda', { jenis: 'maya', tegak: 'tegak', ukuran: 'diperkecil' }).status).toBe('benar')
  })
})
