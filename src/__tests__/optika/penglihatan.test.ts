import { describe, expect, it } from 'vitest'
import { BENDA, celahMinimumGelas, kepekaan, MENIT_MAKS, pupilMm, terlihat } from '../../optika/lib/penglihatan.js'

describe('penglihatan (O05)', () => {
  it('10 menit: pupil 2 -> hampir 8 mm, kepekaan naik ribuan kali', () => {
    expect(pupilMm(0)).toBe(2)
    expect(pupilMm(10)).toBeGreaterThan(7.9)
    expect(kepekaan(0)).toBe(1)
    expect(kepekaan(10)).toBeGreaterThan(1000)
    expect(kepekaan(10)).toBeLessThan(10000)
  })

  it('celah nol: tidak ada yang terlihat, berapa lama pun (jawaban tebakan)', () => {
    for (let m = 0; m <= MENIT_MAKS; m++) for (const b of BENDA) expect(terlihat(b, 0, m)).toBe(false)
  })

  it('celah sempit hanya cukup untuk mata yang sudah terbiasa gelap', () => {
    const c = celahMinimumGelas()
    expect(c).toBeCloseTo(0.3, 9)
    expect(terlihat('gelas', c, MENIT_MAKS)).toBe(true)
    expect(terlihat('gelas', c, 0)).toBe(false)
    expect(terlihat('gelas', 2, 0)).toBe(false)
  })

  it('lemari tidak kena berkas, tidak pernah terlihat', () => {
    expect(terlihat('lemari', 2, MENIT_MAKS)).toBe(false)
  })
})
