import { describe, expect, it } from 'vitest'
import { kipasSinar, pilihSinar, tinggiIstimewa } from '../../optika/lib/kipas-sinar.js'
import { telusuri, titik, type Elemen } from '../../optika/lib/sinar.js'
import { bayanganLensa } from '../../optika/lib/vergensi.js'

const S = { ujung: titik(-20, 3), h: 5, f: 8 }
const lensa: Elemen = { jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: 5, f: 8 }

describe('kipas sinar (#24)', () => {
  it('tinggi istimewa: sejajar = tinggi benda, lewat F = −hb·f/(s−f), pusat = 0', () => {
    const t = tinggiIstimewa(S)
    expect(t.sejajar).toBe(3)
    expect(t.fokus).toBeCloseTo(-2, 9)
    expect(t.pusat).toBe(0)
  })

  it('200 sinar: tepat tiga istimewa; semua yang mengenai lensa bertemu di SATU titik bayangan', () => {
    const k = kipasSinar(S, 200)
    expect(k).toHaveLength(200)
    expect(k.filter((s) => s.istimewa).map((s) => s.istimewa).sort()).toEqual(['fokus', 'pusat', 'sejajar'])
    const xb = bayanganLensa(-0.2, 0.08).sAksen * 100
    const yb = bayanganLensa(-0.2, 0.08).m * 3
    let kena = 0
    for (const s of k) {
      if (Math.abs(s.tinggi) > 5) continue
      kena++
      const r = telusuri(s, [lensa]).ruas[1]!
      const t = (xb - r.a.x) / (r.b.x - r.a.x)
      expect(r.a.y + t * (r.b.y - r.a.y)).toBeCloseTo(yb, 6)
    }
    expect(kena).toBeGreaterThan(150)
  })

  it('sinar istimewa keluar sesuai palet: sejajar → lewat F′, lewat F → sejajar, pusat → lurus', () => {
    const k = kipasSinar(S, 200)
    const keluar = (n: string) => telusuri(k.find((s) => s.istimewa === n)!, [lensa]).ruas[1]!
    const a = keluar('sejajar')
    expect(a.a.x + ((0 - a.a.y) * (a.b.x - a.a.x)) / (a.b.y - a.a.y)).toBeCloseTo(8, 6)
    const b = keluar('fokus')
    expect(b.b.y - b.a.y).toBeCloseTo(0, 9)
    const c = keluar('pusat')
    expect((c.b.y - c.a.y) / (c.b.x - c.a.x)).toBeCloseTo(-3 / 20, 9)
  })

  it('sentuhan dekat sinar istimewa ditarik ke sinar itu', () => {
    const k = kipasSinar(S, 200)
    const jejak = k.map((s) => telusuri(s, [lensa], { jangkauan: 60 }).ruas.flatMap((r) => [r.a, r.b]))
    const i = pilihSinar(titik(-10, 3.05), k, jejak, 0.35)
    expect(k[i]!.istimewa).toBe('sejajar')
  })

  it('satu sinar = sinar pusat', () => {
    expect(kipasSinar(S, 1)[0]!.istimewa).toBe('pusat')
  })
})
