import { berkasSejajar, telusuri, titik, type CerminLengkung, type Jejak } from './sinar.js'

/**
 * Aberasi sferis cermin cekung (#34, O23). Cermin bola SUNGGUHAN dari mesin
 * sinar.ts (`ideal: false`) dibandingkan dengan mode paraksial (`ideal:
 * true`). Puncak cermin di (0, 0), menghadap ke kiri; berkas sejajar datang
 * dari kiri. Panjang dalam satuan layar.
 */

/** Titik potong sumbu (jarak dari puncak) sinar sejajar setinggi h: R − R/(2 cos θ), sin θ = h/R. */
export function potongSumbu(h: number, R: number): number {
  const cos = Math.sqrt(1 - (h / R) ** 2)
  return R - R / (2 * cos)
}

export function cermin(R: number, setengahTinggi: number, ideal: boolean): CerminLengkung {
  return { jenis: 'cermin-lengkung', id: 'cermin', puncak: titik(0, 0), R, setengahTinggi, ideal }
}

/** Jejak berkas sejajar selebar 2·bukaan (dibatasi tinggi cermin). */
export function jejakBerkas(R: number, lebarCermin: number, bukaan: number, ideal: boolean, jumlah: number, xMulai = -2.5 * R): Jejak[] {
  const a = Math.min(lebarCermin, bukaan) * 0.985
  const el = [cermin(R, lebarCermin, ideal)]
  return berkasSejajar(titik(xMulai, 0), 0, 2 * a, jumlah).map((s) => telusuri(s, el, { jangkauan: 4 * R }))
}

/** Tinggi sinar pantul saat melewati bidang x (null bila tidak melewati). */
export function tinggiDiBidang(j: Jejak, x: number): number | null {
  for (let i = 1; i < j.ruas.length; i++) {
    const r = j.ruas[i]!
    const lo = Math.min(r.a.x, r.b.x)
    const hi = Math.max(r.a.x, r.b.x)
    if (x < lo || x > hi || r.a.x === r.b.x) continue
    return r.a.y + ((x - r.a.x) / (r.b.x - r.a.x)) * (r.b.y - r.a.y)
  }
  return null
}

/** Setengah lebar bercak di bidang fokus paraksial (x = −R/2). */
export function lebarBercak(R: number, lebarCermin: number, bukaan: number, ideal: boolean, jumlah = 41): number {
  let maks = 0
  for (const j of jejakBerkas(R, lebarCermin, bukaan, ideal, jumlah)) {
    const y = tinggiDiBidang(j, -R / 2)
    if (y !== null) maks = Math.max(maks, Math.abs(y))
  }
  return maks
}
