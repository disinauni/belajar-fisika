/**
 * Logika peraga #1 (O01), terpisah dari tampilan supaya bisa diuji.
 * Denah kamar 100 × 80 (y ke atas), pintu di tengah dinding bawah, mata
 * di ambang pintu. Model yang dipakai (dinyatakan di label peraga):
 *  - benda baur (kertas, bola, kucing) terlihat dari pintu bila disinari
 *    lampu atau oleh kerucut senter;
 *  - cermin hanya terlihat terang bila pantulan senter mengarah ke mata
 *    (i = r terhadap normal dinding), yang dari posisi senter ini tidak
 *    pernah terjadi: kejutan kecil yang dibayar penuh di #6;
 *  - bara obat nyamuk adalah sumber lemah: selalu terlihat, tidak
 *    menerangi benda lain.
 */
export type IdBenda = 'cermin' | 'kertas' | 'bola' | 'kucing' | 'bara'

export interface BendaKamar {
  readonly id: IdBenda
  readonly x: number
  readonly y: number
}

export const BENDA_KAMAR: readonly BendaKamar[] = [
  { id: 'cermin', x: 1, y: 45 },
  { id: 'kertas', x: 22, y: 58 },
  { id: 'bola', x: 78, y: 62 },
  { id: 'kucing', x: 82, y: 24 },
  { id: 'bara', x: 18, y: 18 },
]

export const MATA = { x: 50, y: 3 } as const
export const SENTER = { x: 50, y: 30, setengahSudut: (10 * Math.PI) / 180 } as const

const sudutKe = (dari: { x: number; y: number }, ke: { x: number; y: number }) => Math.atan2(ke.y - dari.y, ke.x - dari.x)
const selisihSudut = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))

export interface KeadaanKamar {
  readonly lampu: boolean
  readonly senterNyala: boolean
  /** Arah senter dalam derajat (0 = ke kanan, 90 = ke dalam kamar). */
  readonly sudutSenter: number
}

export interface Pandangan {
  readonly terlihat: readonly IdBenda[]
  /** Posisi tiap benda di jendela pandang, 0 = paling kiri, 1 = paling kanan. */
  readonly posisi: Readonly<Partial<Record<IdBenda, number>>>
  /** Senter menyorot langsung ke mata. */
  readonly silau: boolean
}

export function disorotSenter(k: KeadaanKamar, titik: { x: number; y: number }): boolean {
  if (!k.senterNyala) return false
  const arah = (k.sudutSenter * Math.PI) / 180
  return selisihSudut(arah, sudutKe(SENTER, titik)) <= SENTER.setengahSudut + 1e-9
}

/** Cermin di dinding kiri (normal = +x): pantulan senter mengenai mata? */
function cerminMemantulKeMata(k: KeadaanKamar, cermin: BendaKamar): boolean {
  if (!disorotSenter(k, cermin)) return false
  const datang = sudutKe(SENTER, cermin)
  const pantul = Math.atan2(Math.sin(datang), -Math.cos(datang)) // balik komponen x
  return selisihSudut(pantul, sudutKe(cermin, MATA)) <= SENTER.setengahSudut
}

export function lihatDariPintu(k: KeadaanKamar): Pandangan {
  const terlihat: IdBenda[] = []
  for (const b of BENDA_KAMAR) {
    const tampak =
      k.lampu ||
      b.id === 'bara' ||
      (b.id === 'cermin' ? cerminMemantulKeMata(k, b) : disorotSenter(k, b))
    if (tampak) terlihat.push(b.id)
  }
  const posisi: Partial<Record<IdBenda, number>> = {}
  for (const b of BENDA_KAMAR) {
    const a = sudutKe(MATA, b) // 0 = kanan, π = kiri
    posisi[b.id] = Math.min(0.97, Math.max(0.03, 1 - a / Math.PI))
  }
  return { terlihat, posisi, silau: !k.lampu && disorotSenter(k, MATA) }
}
