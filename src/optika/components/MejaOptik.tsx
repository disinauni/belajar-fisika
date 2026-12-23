import { useMemo, type ReactNode } from 'react'
import { telusuri, type Elemen, type Jejak, type Medium, type Sinar, type Titik, type Warna } from '../lib/sinar.js'

/**
 * Tampilan meja optik (M11): elemen + sinar yang ditelusuri mesin, digambar
 * sebagai SVG. Koordinat dunia: x ke kanan, y KE ATAS (seperti buku fisika);
 * SVG membalik y di sini, satu-satunya tempat.
 *
 * Sinar nyata = garis penuh. Perpanjangan ke belakang (untuk bayangan maya)
 * digambar pemanggil lewat `perpanjangan` dengan garis putus-putus -- jenis
 * garis adalah konsep yang dinilai (#12, #13), bukan hiasan.
 *
 * `berasap`: sinar tampak sebagai berkas bercahaya seperti di ruang berasap
 * (#2); tanpa itu, sinar tetap tipis. Animasi tidak dipakai di sini: gerak
 * datang dari pelajar yang menggeser kenop, dan ini aman untuk
 * prefers-reduced-motion.
 */
export interface MejaOptikProps {
  readonly elemen: readonly Elemen[]
  readonly sinar: readonly Sinar[]
  /** Jendela dunia: [xMin, yMin, xMaks, yMaks]. */
  readonly jendela: readonly [number, number, number, number]
  readonly berasap?: boolean
  readonly perpanjangan?: readonly { readonly a: Titik; readonly b: Titik }[]
  readonly tampilkanSumbu?: boolean
  readonly judul: string
  readonly children?: ReactNode
  /** Lapisan tambahan di koordinat dunia (benda, mata, label). */
  readonly lapisan?: (ke: (p: Titik) => Titik) => ReactNode
  /**
   * Gaya isi medium per elemen (opsional, aditif Unit 4): mis. gelembung
   * udara di akuarium harus tampak lebih terang dari air di sekitarnya.
   * Kembalikan undefined untuk gaya bawaan.
   */
  readonly gayaMedium?: (m: Medium) => { readonly fill: string; readonly fillOpacity: number; readonly stroke?: string } | undefined
  /** Lapisan di koordinat dunia yang digambar DI BAWAH sinar (layar, bercak, karton, dinding wadah, penggaris). */
  readonly lapisanBawah?: (ke: (p: Titik) => Titik) => ReactNode
  /** Pengali tebal & keburaman garis sinar (opsional, aditif Unit 4): kipas 200 sinar perlu garis tipis. */
  readonly gayaSinar?: { readonly tebal?: number; readonly opacity?: number }
  /** id elemen yang ditelusuri mesin tetapi tidak digambar (pemanggil menggambarnya sendiri). Opsional, aditif Unit 4. */
  readonly elemenTersembunyi?: readonly string[]
  /** Sinar berwarna dicampur aditif (mix-blend screen): merah+hijau+biru menyatu jadi putih (#21). */
  readonly campurAditif?: boolean
  /** Ketebalan sinar relatif terhadap bawaan (1). */
  readonly skalaTebal?: number
  /** Batas pantulan per sinar (bawaan mesin 40); pemandu cahaya butuh lebih. */
  readonly maksPantulan?: number
}

const WARNA_SINAR: Readonly<Record<Warna, string>> = {
  putih: '#f59e0b',
  merah: '#ef4444',
  jingga: '#f97316',
  kuning: '#eab308',
  hijau: '#22c55e',
  biru: '#3b82f6',
  ungu: '#8b5cf6',
}

export function MejaOptik({ elemen, sinar, jendela, berasap = false, perpanjangan = [], tampilkanSumbu = false, judul, lapisan, gayaMedium, lapisanBawah, gayaSinar, elemenTersembunyi, campurAditif = false, skalaTebal = 1, maksPantulan }: MejaOptikProps) {
  const [x0, y0, x1, y1] = jendela
  const jejak: readonly Jejak[] = useMemo(
    () => sinar.map((s) => telusuri(s, elemen, { jangkauan: (x1 - x0) * 3, ...(maksPantulan !== undefined ? { maksPantulan } : {}) })),
    [sinar, elemen, x0, x1, maksPantulan],
  )
  const ke = (p: Titik): Titik => ({ x: p.x - x0, y: y1 - p.y })
  const lebar = x1 - x0
  const tinggi = y1 - y0
  const tebal = (lebar / 300) * skalaTebal

  return (
    <svg
      role="img"
      aria-label={judul}
      viewBox={`0 0 ${lebar} ${tinggi}`}
      className="h-auto w-full touch-none select-none rounded-md bg-slate-900"
      data-meja-optik
    >
      <defs>
        <filter id="asap" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={tebal * 2.5} />
        </filter>
      </defs>

      {tampilkanSumbu && (
        <line x1={0} y1={ke({ x: 0, y: 0 }).y} x2={lebar} y2={ke({ x: 0, y: 0 }).y} stroke="#475569" strokeWidth={tebal * 0.6} strokeDasharray={`${tebal * 4} ${tebal * 3}`} />
      )}

      {elemen.map((e) => {
        if (elemenTersembunyi?.includes(e.id)) return null
        switch (e.jenis) {
          case 'medium': {
            const g = gayaMedium?.(e)
            return <polygon key={e.id} points={e.titik.map((p) => `${ke(p).x},${ke(p).y}`).join(' ')} fill={g?.fill ?? e.warna ?? '#38bdf8'} fillOpacity={g?.fillOpacity ?? (e.warna ? 0.32 : 0.18)} stroke={g?.stroke ?? e.warna ?? '#7dd3fc'} strokeOpacity={0.5} strokeWidth={tebal * 0.6} data-medium={e.id} />
          }
          case 'cermin-datar': {
            const a = ke(e.a)
            const b = ke(e.b)
            return <line key={e.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#e2e8f0" strokeWidth={tebal * 2.2} strokeLinecap="round" data-elemen="cermin" />
          }
          case 'penghalang': {
            const a = ke(e.a)
            const b = ke(e.b)
            return <line key={e.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#78716c" strokeWidth={tebal * 3} strokeLinecap="round" />
          }
          case 'layar': {
            const a = ke(e.a)
            const b = ke(e.b)
            return <line key={e.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#f1f5f9" strokeOpacity={0.85} strokeWidth={tebal * 3.5} data-elemen="layar" />
          }
          case 'lensa-tipis': {
            const p = ke(e.pusat)
            const h = e.setengahTinggi
            const w = Math.min(h * 0.25, lebar * 0.02)
            const pinggang = w * 0.25
            // Cembung: tepi tipis, tengah tebal. Cekung: tepi tebal, tengah tipis.
            const d =
              e.f > 0
                ? `M ${p.x} ${p.y - h} Q ${p.x + 2 * w} ${p.y} ${p.x} ${p.y + h} Q ${p.x - 2 * w} ${p.y} ${p.x} ${p.y - h} Z`
                : `M ${p.x - w} ${p.y - h} L ${p.x + w} ${p.y - h} Q ${p.x + 2 * pinggang - w} ${p.y} ${p.x + w} ${p.y + h} L ${p.x - w} ${p.y + h} Q ${p.x - 2 * pinggang + w} ${p.y} ${p.x - w} ${p.y - h} Z`
            return <path key={e.id} d={d} fill="#7dd3fc" fillOpacity={0.35} stroke="#bae6fd" strokeWidth={tebal * 0.8} data-elemen="lensa" />
          }
          case 'cermin-lengkung': {
            const p = ke(e.puncak)
            const r = Math.abs(e.R)
            const h = e.setengahTinggi
            const sapuan = e.R > 0 ? 0 : 1
            const tepiX = p.x - Math.sign(e.R) * (r - Math.sqrt(Math.max(r * r - h * h, 0)))
            return (
              <path key={e.id} d={`M ${tepiX} ${p.y - h} A ${r} ${r} 0 0 ${sapuan} ${tepiX} ${p.y + h}`} fill="none" stroke="#e2e8f0" strokeWidth={tebal * 2.2} strokeLinecap="round" data-elemen="cermin-lengkung" />
            )
          }
        }
      })}

      {lapisanBawah?.(ke)}

      {perpanjangan.map((g, i) => {
        const a = ke(g.a)
        const b = ke(g.b)
        return <line key={`p${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fbbf24" strokeOpacity={0.7} strokeWidth={tebal * 0.8} strokeDasharray={`${tebal * 3} ${tebal * 2.5}`} data-garis="maya" />
      })}

      {jejak.map((j, i) => (
        <g key={i} data-sinar={i} opacity={(sinar[i]?.kecerahan ?? 1) * (gayaSinar?.opacity ?? 1)} style={campurAditif ? { mixBlendMode: 'screen' } : undefined}>
          {j.ruas.map((r, k) => {
            const a = ke(r.a)
            const b = ke(r.b)
            const warna = WARNA_SINAR[j.warna]
            return (
              <g key={k}>
                {berasap && <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={warna} strokeOpacity={0.45} strokeWidth={tebal * 5} filter="url(#asap)" />}
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={warna} strokeWidth={tebal * (gayaSinar?.tebal ?? 1)} strokeLinecap="round" data-garis="nyata" />
              </g>
            )
          })}
        </g>
      ))}

      {lapisan?.(ke)}
    </svg>
  )
}
