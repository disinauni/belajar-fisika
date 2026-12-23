import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../inti/lib/besaran/periksa.js'
import { STIKER_O12 } from '../../optika/components/PeragaCerminPutar.js'
import { diagO12En } from '../../optika/content/en/o12-hukum-pemantulan.js'
import { diagO12, lessonO12 } from '../../optika/content/o12-hukum-pemantulan.js'
import { arahPantul, datangCerminPutar, pantulCerminPutar, selisihArah, sudutDatang } from '../../optika/lib/cermin-datar.js'
import { periksaPasangGaris } from '../../optika/lib/diag-cermin.js'

describe('#11 O12 cermin putar', () => {
  it('cermin 10° → berkas 20° (kunci tebakan)', () => {
    expect(pantulCerminPutar(10) - pantulCerminPutar(0)).toBe(lessonO12.peraga.kunciTebakan)
  })
  it('i = r di setiap posisi, dan kedua stiker bisa dikenai dengan langkah 1°', () => {
    for (let d = -15; d <= 15; d++) {
      const n = 90 + d
      expect(selisihArah(pantulCerminPutar(d), n)).toBeCloseTo(datangCerminPutar(d))
    }
    for (const s of STIKER_O12) {
      const d = (s.arah - 30) / 2
      expect(Number.isInteger(d) && d !== 10 && Math.abs(d) <= 15).toBe(true)
    }
  })
})

describe('#11 O12 latihan', () => {
  it('L1: kunci = pantulan sinar dari 160° pada normal 120° (i = r = 40°)', () => {
    for (const d of [diagO12, diagO12En]) {
      expect(sudutDatang(160, 120)).toBe(40)
      expect(d.spek.kunci).toBe(arahPantul(160, 120))
      expect(periksaPasangGaris(d.spek, 80).benar).toBe(true)
      const v = periksaPasangGaris(d.spek, 20)
      expect(v.benar === false && v.miskonsepsi).toBe('mis.normal-selalu-vertikal')
      expect(selisihArah(20, d.spek.kunci)).toBe(60)
    }
  })
  it('L2: 28° ke permukaan → i = 62° → 124°', () => {
    const t = lessonO12.latihan[1]
    if (t.kind !== 'num-satuan') throw new Error()
    expect(t.soal.nilai).toBe(2 * (90 - 28))
    expect(periksaBesaran('124°', t.soal, 'id').status).toBe('benar')
    const v = periksaBesaran('56°', t.soal, 'id')
    expect(v.status === 'salah' && v.miskonsepsi).toBe('mis.sudut-ke-permukaan')
  })
})
