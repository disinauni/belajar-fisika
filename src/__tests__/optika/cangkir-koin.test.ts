import { describe, expect, it } from 'vitest'
import { ISI_MAKS, lihatKoin, tinggiMuncul } from '../../optika/lib/cangkir-koin.js'

describe('cangkir dan koin (O24 ⊕ O08)', () => {
  it('cangkir kosong: koin tersembunyi di balik bibir', () => {
    expect(lihatKoin(0, 'air').kejelasan).toBe('tidak')
  })

  it('air dituang: koin muncul sekitar 60 % tinggi cangkir (naskah: ±60 %)', () => {
    const h = tinggiMuncul('air')!
    expect(h / ISI_MAKS).toBeGreaterThan(0.55)
    expect(h / ISI_MAKS).toBeLessThan(0.75)
    expect(lihatKoin(ISI_MAKS, 'air').kejelasan).toBe('jelas')
  })

  it('koin tampak naik makin tinggi saat air bertambah', () => {
    expect(lihatKoin(ISI_MAKS, 'air').naik).toBeGreaterThan(lihatKoin(4, 'air').naik)
    expect(lihatKoin(4, 'air').naik).toBeGreaterThan(lihatKoin(0, 'air').naik)
  })

  it('kaca membelokkan lebih kuat dari air: koin muncul lebih awal', () => {
    expect(tinggiMuncul('kaca')!).toBeLessThan(tinggiMuncul('air')!)
  })

  it('tembus/baur/tak tembus pada tinggi penuh', () => {
    expect(lihatKoin(ISI_MAKS, 'kaca').kejelasan).toBe('jelas')
    expect(lihatKoin(ISI_MAKS, 'kertas').kejelasan).toBe('kabur')
    expect(lihatKoin(ISI_MAKS, 'kayu').kejelasan).toBe('tidak')
  })
})
