import { describe, expect, it } from 'vitest'
import { lessonO25 } from '../../optika/content/o25-arah-belok.js'
import { arahKualitatif, periksaSinarBias, sudutGambarKandidat } from '../../optika/lib/diagram-sinar-bias.js'
import { N_BAHAN } from '../../optika/lib/pembiasan.js'

describe('SINAR-BIAS biner (G1)', () => {
  it('arah kualitatif dari pasangan bahan', () => {
    expect(arahKualitatif(35, N_BAHAN.air, N_BAHAN.udara)).toBe('menjauhi-normal')
    expect(arahKualitatif(35, N_BAHAN.air, N_BAHAN.berlian)).toBe('mendekati-normal')
    expect(arahKualitatif(35, N_BAHAN.air, N_BAHAN.air)).toBe('lurus')
    expect(arahKualitatif(0, N_BAHAN.air, N_BAHAN.udara)).toBe('lurus')
    expect(arahKualitatif(50, N_BAHAN.kaca, N_BAHAN.udara)).toBe('tidak-ada')
  })

  it('kunci konten #16 sesuai fisika', () => {
    expect(arahKualitatif(40, N_BAHAN.udara, N_BAHAN.kaca)).toBe(lessonO25.peraga.diagram['sb-udara-kaca'].kunci)
    expect(arahKualitatif(25, N_BAHAN.kaca, N_BAHAN.udara)).toBe(lessonO25.peraga.diagram['sb-kaca-udara'].kunci)
  })

  it('kandidat digambar benar secara kualitatif', () => {
    expect(sudutGambarKandidat('mendekati-normal', 40)!).toBeLessThan(40)
    expect(sudutGambarKandidat('menjauhi-normal', 40)!).toBeGreaterThan(40)
    expect(sudutGambarKandidat('menjauhi-normal', 80)!).toBeLessThan(90)
    expect(sudutGambarKandidat('lurus', 40)).toBe(40)
    expect(sudutGambarKandidat('tidak-ada', 40)).toBeNull()
  })

  it('dinilai eksak: normal dan arah', () => {
    const spek = { sudut: 40, kunci: 'mendekati-normal', arah: 'turun' } as const
    expect(periksaSinarBias(spek, 'tegak', 'mendekati-normal').benar).toBe(true)
    expect(periksaSinarBias(spek, 'sejajar', 'mendekati-normal')).toEqual({ normal: false, arah: true, benar: false })
    expect(periksaSinarBias(spek, 'tegak', 'menjauhi-normal').benar).toBe(false)
    expect(periksaSinarBias(spek, null, null).benar).toBe(false)
  })
})
