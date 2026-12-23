/**
 * Instrumen DIAG urutan (G5 naskah Unit 3): kartu disusun menjadi satu
 * urutan, dinilai eksak. Diagnosis: urutan terbalik penuh, "hampir"
 * (paling banyak 2 pasangan bertukar = jarak Kendall ≤ 2), atau salah.
 */
export type VonisUrutan = 'benar' | 'terbalik' | 'hampir' | 'salah'

export function jarakKendall(kunci: readonly string[], jawaban: readonly string[]): number {
  const pos = new Map(kunci.map((k, i) => [k, i]))
  const p = jawaban.map((j) => pos.get(j) ?? -1)
  let n = 0
  for (let i = 0; i < p.length; i++) for (let k = i + 1; k < p.length; k++) if (p[i]! > p[k]!) n++
  return n
}

export function periksaUrutan(kunci: readonly string[], jawaban: readonly string[]): VonisUrutan {
  if (kunci.length !== jawaban.length || new Set(jawaban).size !== kunci.length || !jawaban.every((j) => kunci.includes(j))) return 'salah'
  const d = jarakKendall(kunci, jawaban)
  if (d === 0) return 'benar'
  if (d === (kunci.length * (kunci.length - 1)) / 2) return 'terbalik'
  return d <= 2 ? 'hampir' : 'salah'
}
