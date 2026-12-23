import { describe, expect, it } from 'vitest'
import { lessonO14En } from '../../optika/content/en/o14-maya-nyata.js'
import { lessonO14 } from '../../optika/content/o14-maya-nyata.js'
import { bayanganDunia1, lebarBercakDinding, pandanganDunia1, tangkapanDunia1, tangkapanDunia2 } from '../../optika/lib/dua-dunia.js'

describe('#13 O14 model dua dunia', () => {
  it('panah 15 cm: bayangan nyata terbalik di 30 cm, 2 cm; bercak dinding ≈ 13 cm', () => {
    const b = bayanganDunia1(15)
    expect(b.nyata).toBe(true)
    expect(b.x).toBeCloseTo(30, 9)
    expect(b.tinggi).toBeCloseTo(-2, 9)
    expect(Math.round(lebarBercakDinding(b.x))).toBe(13)
    expect(tangkapanDunia1(15)).toBe('tajam')
  })
  it('panah 5 cm: bayangan maya tegak ×2 di −10 cm; layar hanya bercak', () => {
    const b = bayanganDunia1(5)
    expect(b.nyata).toBe(false)
    expect(b.x).toBeCloseTo(-10, 9)
    expect(b.tinggi).toBeCloseTo(2, 9)
    expect(tangkapanDunia1(5)).toBe('kabur')
    expect(pandanganDunia1(5, true)).toBe('tegakBesar')
  })
  it('mata: terhalang layar, melayang tanpa layar; cermin: gelap di balik, rata di depan', () => {
    expect(pandanganDunia1(15, true)).toBe('terhalang')
    expect(pandanganDunia1(15, false)).toBe('terbalikMelayang')
    expect(tangkapanDunia2('balik')).toBe('gelap')
    expect(tangkapanDunia2('depan')).toBe('rata')
  })
  it('kunci COCOK identik ID/EN, 3 nyata + 3 maya', () => {
    const kunci = (k: typeof lessonO14 | typeof lessonO14En) => {
      const c = k.latihan[0]
      if (c.kind !== 'cocok') throw new Error()
      return c.butir.map((b) => `${b.id}:${b.kunci}`)
    }
    expect(kunci(lessonO14En)).toEqual(kunci(lessonO14))
    expect(kunci(lessonO14).filter((x) => x.endsWith(':nyata'))).toHaveLength(3)
  })
})
