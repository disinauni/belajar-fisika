import { describe, expect, it } from 'vitest'
import { bayanganKunci, periksaSinar } from '../../optika/lib/diagram-sinar.js'
import { lessonO34, spekO34Palet } from '../../optika/content/o34-tiga-sinar.js'
import { lessonO35, spekO35AntaraF2F, spekO35DalamF } from '../../optika/content/o35-tutup-separuh.js'

describe('konten Unit 4: lint diagram sinar & kunci', () => {
  it('lint 05 §2.5: miskonsepsi yang ditanam #24 punya penawar yang benar-benar ada di #25', () => {
    expect(spekO34Palet.miskonsepsiYangDitanam).toContain('mis.hanya-tiga-sinar')
    const [node, id] = spekO34Palet.penawar.replace(/^fis\./, '').split('.')
    expect(`opt.${node}`).toBe(lessonO35.node)
    expect(lessonO35.peraga.idPred).toBe(id)
    expect(lessonO34.latihan.some((t) => t.id === 'diag-palet')).toBe(true)
  })

  it('#25: kunci wilayah ada di pilihan, angka naskah (x′ = +30, m = −2; x′ = −15, m = +2,5)', () => {
    const a = bayanganKunci(spekO35AntaraF2F)
    expect(a.xAksen).toBeCloseTo(30, 6)
    expect(a.m).toBeCloseTo(-2, 6)
    expect(spekO35AntaraF2F.pilihanWilayah).toContain(a.wilayah)
    const b = bayanganKunci(spekO35DalamF)
    expect(b.xAksen).toBeCloseTo(-15, 6)
    expect(b.m).toBeCloseTo(2.5, 6)
    expect(spekO35DalamF.pilihanWilayah).toContain(b.wilayah)
  })

  it('#25 L2: jawaban lengkap dengan perpanjangan dinilai benar', () => {
    const v = periksaSinar(
      spekO35DalamF,
      [
        { masuk: 'sejajar-sumbu', keluar: 'lewat-F-belakang', perpanjanganMaya: true },
        { masuk: 'menuju-pusat-optik', keluar: 'lurus', perpanjanganMaya: true },
      ],
      'sisi-benda-maya',
      { jenis: 'maya', tegak: 'tegak', ukuran: 'diperbesar' },
    )
    expect(v.status).toBe('benar')
  })
})
