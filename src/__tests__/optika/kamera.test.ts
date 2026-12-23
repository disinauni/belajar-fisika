import { describe, expect, it } from 'vitest'
import { bercakSensor, jarakSensor, perbesaran } from '../../optika/lib/kamera.js'
import { bayanganLensa } from '../../optika/lib/vergensi.js'

describe('kamera #35 (angka naskah)', () => {
  it('kamera 50 mm: gunung 50,0 mm, bunga 50 cm 55,6 mm (geser 5,56 mm)', () => {
    expect(jarakSensor(20, Infinity) * 1000).toBeCloseTo(50, 10)
    expect(jarakSensor(20, 0.5) * 1000).toBeCloseTo(55.556, 3)
    expect(perbesaran(20, 0.5)).toBeCloseTo(-0.1111, 4)
  })
  it('kamera HP 4 mm: bunga 50 cm 4,0323 mm, geser 32,3 μm', () => {
    expect(jarakSensor(250, Infinity) * 1000).toBeCloseTo(4, 10)
    expect((jarakSensor(250, 0.5) - jarakSensor(250, Infinity)) * 1e6).toBeCloseTo(32.26, 2)
  })
  it('latihan: orang 1 m → 52,6 mm; HP 40 cm → 40,4 μm; 50 mm → 7,1 mm', () => {
    expect(jarakSensor(20, 1) * 1000).toBeCloseTo(52.63, 2)
    expect((jarakSensor(250, 0.4) - 0.004) * 1e6).toBeCloseTo(40.4, 1)
    expect((jarakSensor(20, 0.4) - 0.05) * 1000).toBeCloseTo(7.14, 2)
  })
  it('sama dengan bayanganLensa', () => {
    expect(jarakSensor(20, 0.5)).toBeCloseTo(bayanganLensa(-0.5, 0.05).sAksen, 12)
  })
  it('bercak: nol saat tajam, sebanding dengan bukaan', () => {
    const x = jarakSensor(20, 0.5)
    expect(bercakSensor(0.025, x, x)).toBe(0)
    expect(bercakSensor(0.012, 0.05, x) * 2).toBeCloseTo(bercakSensor(0.024, 0.05, x), 12)
  })
})
