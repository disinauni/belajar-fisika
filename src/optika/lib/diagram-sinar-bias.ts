/**
 * Instrumen M12 `SINAR-BIAS` biner (G1 naskah Unit 3), kelas A: pelajar
 * memasang garis normal lalu memilih sinar bias dari palet tertutup.
 * Dinilai eksak pada dua dimensi: normal (tegak lurus permukaan) dan arah
 * kualitatif (tepat satu kandidat). Kandidat digambar pada sudut yang
 * benar SECARA KUALITATIF, bukan sudut sebenarnya -- besar sudut dinilai
 * di soal NUM ("pindah ke NUM").
 */
export type KandidatBias = 'mendekati-normal' | 'menjauhi-normal' | 'lurus' | 'tidak-ada'
export const SEMUA_KANDIDAT: readonly KandidatBias[] = ['mendekati-normal', 'menjauhi-normal', 'lurus', 'tidak-ada']

export type PilihanNormal = 'tegak' | 'sejajar'

export interface SpekSinarBias {
  /** Sudut datang terhadap normal (°). */
  readonly sudut: number
  readonly kunci: KandidatBias
  /** 'turun': cahaya dari bahan atas ke bawah; 'naik': dari bawah ke atas. */
  readonly arah: 'turun' | 'naik'
}

/** Arah belok yang benar untuk pasangan n1 -> n2 pada sudut θ (°). */
export function arahKualitatif(theta: number, n1: number, n2: number): KandidatBias {
  if (theta === 0 || n1 === n2) return 'lurus'
  const s = (n1 / n2) * Math.sin((theta * Math.PI) / 180)
  if (s > 1) return 'tidak-ada'
  return n2 > n1 ? 'mendekati-normal' : 'menjauhi-normal'
}

/**
 * Sudut gambar kandidat (°, terhadap normal, di bahan tujuan). Untuk
 * 'tidak-ada' yang digambar adalah sinar pantul di bahan asal (null di sini).
 */
export function sudutGambarKandidat(k: KandidatBias, theta: number): number | null {
  switch (k) {
    case 'mendekati-normal':
      return theta * 0.55
    case 'menjauhi-normal':
      return Math.min(84, theta + (90 - theta) * 0.55)
    case 'lurus':
      return theta
    case 'tidak-ada':
      return null
  }
}

export interface HasilSinarBias {
  readonly normal: boolean
  readonly arah: boolean
  readonly benar: boolean
}

export function periksaSinarBias(spek: SpekSinarBias, normal: PilihanNormal | null, sinar: KandidatBias | null): HasilSinarBias {
  const n = normal === 'tegak'
  const a = sinar === spek.kunci
  return { normal: n, arah: a, benar: n && a }
}
