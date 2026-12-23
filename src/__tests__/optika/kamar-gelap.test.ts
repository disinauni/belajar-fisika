import { describe, expect, it } from 'vitest'
import { lihatDariPintu } from '../../optika/lib/kamar-gelap.js'

const gelap = (sudutSenter: number, senterNyala = true) => lihatDariPintu({ lampu: false, senterNyala, sudutSenter })

describe('kamar gelap (O01)', () => {
  it('lampu menyala: semua benda terlihat', () => {
    expect(lihatDariPintu({ lampu: true, senterNyala: false, sudutSenter: 90 }).terlihat).toHaveLength(5)
  })

  it('lampu mati tanpa senter: hanya bara (jawaban tebakan)', () => {
    expect(gelap(90, false).terlihat).toEqual(['bara'])
  })

  it('ketiga benda syarat bisa dicapai dengan langkah putar 15° dari 90°', () => {
    const dicapai = new Set<string>()
    for (let s = 0; s < 360; s += 15) for (const b of gelap(s).terlihat) dicapai.add(b)
    expect([...dicapai].sort()).toEqual(['bara', 'bola', 'kertas', 'kucing'])
  })

  it('cermin yang disorot tidak terlihat dari pintu: pantulannya menjauh dari mata', () => {
    for (let s = 0; s < 360; s += 1) expect(gelap(s).terlihat).not.toContain('cermin')
  })

  it('menyorot ke pintu = silau, bukan cahaya dari benda', () => {
    expect(gelap(270).silau).toBe(true)
    expect(gelap(90).silau).toBe(false)
  })

  it('jendela pandang: kertas di kiri, kucing di kanan', () => {
    const p = gelap(90).posisi
    expect(p.kertas!).toBeLessThan(0.5)
    expect(p.kucing!).toBeGreaterThan(0.5)
  })
})
