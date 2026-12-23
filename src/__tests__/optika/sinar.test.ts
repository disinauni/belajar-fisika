import { describe, expect, it } from 'vitest'
import {
  berkasSejajar, biaskan, derajat, radian, sudutKritis, telusuri, titik, arahDariSudut, normalkan,
  type CerminLengkung, type Elemen, type LensaTipis, type Medium,
} from '../../optika/lib/sinar.js'
import { bayanganLensa, kekuatanGabungan } from '../../optika/lib/vergensi.js'

const kolam: Medium = { jenis: 'medium', id: 'air', n: 1.33, titik: [titik(-100, 0), titik(100, 0), titik(100, -100), titik(-100, -100)] }

/** Titik potong sinar keluar (ruas terakhir) dengan sumbu y = 0. */
function potongSumbu(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return a.x + ((0 - a.y) * (b.x - a.x)) / (b.y - a.y)
}

describe('pemantulan cermin datar', () => {
  it('sudut datang = sudut pantul terhadap normal, untuk berbagai sudut', () => {
    const cermin: Elemen = { jenis: 'cermin-datar', id: 'c', a: titik(-50, 0), b: titik(50, 0), duaSisi: true }
    for (const i of [10, 30, 45, 70]) {
      const arah = arahDariSudut(radian(-90 + i)) // datang dari atas, condong ke kanan
      const k = 40 / Math.abs(arah.y) // sinar mengenai titik (0, 0)
      const j = telusuri({ asal: titik(-arah.x * k, 40), arah }, [cermin])
      const keluar = j.ruas[1]!
      const d = normalkan({ x: keluar.b.x - keluar.a.x, y: keluar.b.y - keluar.a.y })
      expect(derajat(Math.acos(d.y))).toBeCloseTo(i, 6)
      expect(j.ruas[0]!.akhir).toBe('pantul')
    }
  })

  it('punggung cermin satu sisi menyerap', () => {
    const cermin: Elemen = { jenis: 'cermin-datar', id: 'c', a: titik(50, 0), b: titik(-50, 0) }
    const j = telusuri({ asal: titik(0, 20), arah: titik(0, -1) }, [cermin])
    expect(j.ruas[0]!.akhir).toBe('terhalang')
  })
})

describe('pembiasan', () => {
  it('memenuhi n₁ sin θ₁ = n₂ sin θ₂ (udara ke air)', () => {
    for (const t1 of [15, 30, 45, 60]) {
      const arah = arahDariSudut(radian(-90 + t1))
      const j = telusuri({ asal: titik((-arah.x * 50) / Math.abs(arah.y), 50), arah }, [kolam])
      const r = j.ruas[1]!
      const d = normalkan({ x: r.b.x - r.a.x, y: r.b.y - r.a.y })
      const t2 = Math.asin(Math.abs(d.x))
      expect(Math.sin(radian(t1))).toBeCloseTo(1.33 * Math.sin(t2), 9)
      expect(derajat(t2)).toBeLessThan(t1) // mendekati normal
    }
  })

  it('pemantulan sempurna di atas sudut kritis, bias di bawahnya', () => {
    const kritis = derajat(sudutKritis(1.33, 1)!)
    expect(kritis).toBeCloseTo(48.75, 1)
    for (const [sudut, harap] of [[40, 'bias'], [55, 'pantul-sempurna']] as const) {
      const arah = arahDariSudut(radian(90 - sudut)) // dari dalam air ke atas
      const j = telusuri({ asal: titik(-arah.x * 50, -arah.y * 50), arah }, [kolam])
      expect(j.ruas[0]!.akhir).toBe(harap)
    }
  })

  it('biaskan mengembalikan null tepat saat tidak ada sudut bias', () => {
    const n = titik(0, -1)
    expect(biaskan(arahDariSudut(radian(90 - 50)), n, 1.33, 1)).toBeNull()
    expect(biaskan(arahDariSudut(radian(90 - 45)), n, 1.33, 1)).not.toBeNull()
  })
})

describe('lensa tipis ideal', () => {
  const lensa: LensaTipis = { jenis: 'lensa-tipis', id: 'L', pusat: titik(0, 0), setengahTinggi: 40, f: 20 }

  it('sinar sejajar sumbu berkumpul tepat di titik fokus, semua tinggi', () => {
    for (const s of berkasSejajar(titik(-50, 0), 0, 60, 7)) {
      if (s.asal.y === 0) continue
      const j = telusuri(s, [lensa])
      const r = j.ruas[1]!
      expect(potongSumbu(r.a, r.b)).toBeCloseTo(20, 9)
    }
  })

  it('lensa cekung: perpanjangan ke belakang bertemu di fokus maya', () => {
    const cekung: LensaTipis = { ...lensa, f: -20 }
    const j = telusuri({ asal: titik(-50, 10), arah: titik(1, 0) }, [cekung])
    const r = j.ruas[1]!
    expect(potongSumbu(r.a, r.b)).toBeCloseTo(-20, 9)
  })

  it('sinar dari benda bertemu di bayangan yang diramalkan vergensi', () => {
    // benda 30 cm di kiri, f = 20 cm -> s' = +60 cm, m = -2
    const h = bayanganLensa(-0.3, 0.2)
    expect(h.sAksen).toBeCloseTo(0.6, 12)
    expect(h.m).toBeCloseTo(-2, 12)
    expect(h.nyata).toBe(true)
    const benda = titik(-30, 5)
    const tiba = [-0.3, 0, 0.2].map((k) => {
      const j = telusuri({ asal: benda, arah: normalkan(titik(30, -5 + k * 30)) }, [lensa])
      const r = j.ruas[1]!
      const t = (60 - r.a.x) / (r.b.x - r.a.x)
      return r.a.y + t * (r.b.y - r.a.y)
    })
    for (const y of tiba) expect(y).toBeCloseTo(-10, 9)
  })
})

describe('vergensi', () => {
  it('lup: benda di dalam fokus -> bayangan maya tegak diperbesar', () => {
    const h = bayanganLensa(-0.05, 0.1)
    expect(h.sAksen).toBeCloseTo(-0.1, 12)
    expect(h.m).toBeCloseTo(2, 12)
    expect(h.nyata).toBe(false)
  })
  it('benda di fokus -> keluar sejajar', () => {
    expect(bayanganLensa(-0.1, 0.1).sAksen).toBe(Infinity)
  })
  it('kekuatan lensa bersentuhan dijumlahkan', () => {
    expect(kekuatanGabungan(2, -0.5)).toBe(1.5)
  })
})

describe('cermin lengkung', () => {
  const sejajar = berkasSejajar(titik(-80, 0), 0, 70, 15)
  const bentuk = (ideal: boolean, setengahTinggi: number): CerminLengkung => ({ jenis: 'cermin-lengkung', id: 'M', puncak: titik(0, 0), R: 40, setengahTinggi, ideal })

  it('mode ideal: semua sinar sejajar lewat fokus R/2 di depan cermin', () => {
    for (const s of sejajar) {
      if (s.asal.y === 0) continue
      const j = telusuri(s, [bentuk(true, 40)])
      const r = j.ruas[1]!
      expect(potongSumbu(r.a, r.b)).toBeCloseTo(-20, 9)
    }
  })

  it('mode sferis: dekat sumbu fokus ≈ R/2, tepi cermin lebar memotong lebih dekat (aberasi)', () => {
    const potong = (h: number) => {
      const j = telusuri({ asal: titik(-80, h), arah: titik(1, 0) }, [bentuk(false, 35)])
      const r = j.ruas[1]!
      return potongSumbu(r.a, r.b)
    }
    expect(potong(1)).toBeCloseTo(-20, 1)
    expect(potong(30)).toBeGreaterThan(-15) // lebih dekat ke cermin
  })
})
