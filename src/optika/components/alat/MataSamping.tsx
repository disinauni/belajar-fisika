import { useId, type ReactNode } from 'react'

/**
 * Mata model tampak samping (F13), digambar dalam cm: lensa tunggal di
 * x = 0, retina di x = 2,0 cm (bagian belakang bola mata). Sinar dihitung,
 * bukan dilukis: setiap kipas ditentukan oleh vergensi berkas yang masuk
 * (V, dioptri) dan kemiringan sinar utama (sinar lewat pusat lensa).
 *   kemiringan masuk  = k − y·V        (y dalam m)
 *   kemiringan keluar = k − y·(V + P)  (lensa tipis, sama dengan sinar.ts)
 * Sinar berhenti di retina; titik temu yang meleset dari retina tampil
 * sebagai bercak. Ukuran huruf boleh dibesarkan pemanggil (k), karena
 * letak titik temu tidak bergantung pada k (paraksial).
 */
export interface KipasMata {
  readonly warna: string
  /** Vergensi berkas yang masuk mata (D). */
  readonly V: number
  /** Kemiringan sinar utama (tanpa satuan; positif = naik ke kanan). */
  readonly k: number
}

export interface MataSampingProps {
  readonly P: number
  readonly kipas: readonly KipasMata[]
  readonly judul: string
  /** Setengah bukaan pupil (cm). */
  readonly pupil?: number
  readonly jumlahSinar?: number
  readonly labelLensa?: string
  readonly labelRetina?: string
  /** Lapisan tambahan dalam koordinat cm (y ke atas). */
  readonly lapisan?: (ke: (x: number, y: number) => { x: number; y: number }) => ReactNode
}

const PUSAT_BOLA = 0.95
const JARI_BOLA = 1.05
const X0 = -0.75
const X1 = 2.25
const Y0 = -1.15
const Y1 = 1.15

/** Titik potong sinar (x0,y0)+t(1,s) dengan sisi belakang bola mata. */
function keRetina(y0: number, s: number): { x: number; y: number } {
  // (x − c)² + (y0 + s x)² = r²
  const a = 1 + s * s
  const b = -2 * PUSAT_BOLA + 2 * y0 * s
  const c = PUSAT_BOLA * PUSAT_BOLA + y0 * y0 - JARI_BOLA * JARI_BOLA
  const d = Math.max(0, b * b - 4 * a * c)
  const x = (-b + Math.sqrt(d)) / (2 * a)
  return { x, y: y0 + s * x }
}

export function MataSamping({ P, kipas, judul, pupil = 0.22, jumlahSinar = 5, labelLensa, labelRetina, lapisan }: MataSampingProps) {
  const id = useId().replace(/:/g, '')
  const ke = (x: number, y: number) => ({ x: x - X0, y: Y1 - y })
  const w = X1 - X0
  const h = Y1 - Y0
  // Ketebalan lensa digambar mengikuti kekuatan (lebih cembung = lebih kuat).
  const tebal = Math.max(0.05, 0.1 + (P - 50) * 0.035)
  const tinggiLensa = 0.42
  const L = ke(0, 0)
  const lensa = `M ${L.x} ${L.y - tinggiLensa} Q ${L.x + tebal * 2} ${L.y} ${L.x} ${L.y + tinggiLensa} Q ${L.x - tebal * 2} ${L.y} ${L.x} ${L.y - tinggiLensa} Z`
  const bola = ke(PUSAT_BOLA, 0)
  const sudutRetina = (55 * Math.PI) / 180
  const r1 = ke(PUSAT_BOLA + JARI_BOLA * Math.cos(sudutRetina), JARI_BOLA * Math.sin(sudutRetina))
  const r2 = ke(PUSAT_BOLA + JARI_BOLA * Math.cos(sudutRetina), -JARI_BOLA * Math.sin(sudutRetina))
  const tebalGaris = 0.012

  return (
    <svg role="img" aria-label={judul} viewBox={`0 0 ${w} ${h}`} className="h-auto w-full select-none rounded-md bg-slate-900" data-mata-samping data-p={P.toFixed(2)}>
      <defs>
        <marker id={`panah-${id}`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#e2e8f0" />
        </marker>
      </defs>
      {/* bola mata */}
      <circle cx={bola.x} cy={bola.y} r={JARI_BOLA} fill="#1e293b" stroke="#64748b" strokeWidth={tebalGaris * 1.5} />
      {/* retina: layar tetap */}
      <path d={`M ${r1.x} ${r1.y} A ${JARI_BOLA} ${JARI_BOLA} 0 0 1 ${r2.x} ${r2.y}`} fill="none" stroke="#f472b6" strokeWidth={tebalGaris * 4} strokeOpacity={0.8} data-retina />
      {/* sumbu */}
      <line x1={0} y1={L.y} x2={w} y2={L.y} stroke="#475569" strokeWidth={tebalGaris * 0.7} strokeDasharray="0.04 0.03" />
      {/* iris */}
      <rect x={L.x - 0.03} y={L.y - 0.62} width={0.035} height={0.62 - pupil} fill="#92400e" />
      <rect x={L.x - 0.03} y={L.y + pupil} width={0.035} height={0.62 - pupil} fill="#92400e" />
      <path d={lensa} fill="#7dd3fc" fillOpacity={0.4} stroke="#bae6fd" strokeWidth={tebalGaris} className="transition-[d] duration-200 motion-reduce:transition-none" data-lensa-mata />
      {kipas.map((kp, i) => {
        const garis: ReactNode[] = []
        for (let j = 0; j < jumlahSinar; j++) {
          const y = jumlahSinar === 1 ? 0 : -pupil * 0.92 + (2 * pupil * 0.92 * j) / (jumlahSinar - 1)
          const sMasuk = kp.k - (y / 100) * kp.V
          const sKeluar = kp.k - (y / 100) * (kp.V + P)
          const a = ke(X0, y - sMasuk * (0 - X0))
          const m = ke(0, y)
          const t = keRetina(y, sKeluar)
          const b = ke(t.x, t.y)
          garis.push(
            <g key={j}>
              <line x1={a.x} y1={a.y} x2={(a.x + m.x) / 2} y2={(a.y + m.y) / 2} stroke={kp.warna} strokeWidth={tebalGaris} markerEnd={`url(#panah-${id})`} />
              <line x1={(a.x + m.x) / 2} y1={(a.y + m.y) / 2} x2={m.x} y2={m.y} stroke={kp.warna} strokeWidth={tebalGaris} />
              <line x1={m.x} y1={m.y} x2={b.x} y2={b.y} stroke={kp.warna} strokeWidth={tebalGaris} strokeOpacity={0.9} />
              <circle cx={b.x} cy={b.y} r={0.018} fill={kp.warna} />
            </g>,
          )
        }
        return <g key={i} data-kipas-mata={i}>{garis}</g>
      })}
      {labelLensa && (
        <text x={L.x} y={L.y - tinggiLensa - 0.25} textAnchor="middle" fontSize={0.1} fill="#cbd5e1">
          {labelLensa}
        </text>
      )}
      {labelRetina && (
        <text x={r1.x - 0.05} y={r1.y - 0.06} textAnchor="end" fontSize={0.1} fill="#f9a8d4">
          {labelRetina}
        </text>
      )}
      {lapisan?.(ke)}
    </svg>
  )
}
