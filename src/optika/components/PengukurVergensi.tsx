/**
 * Pengukur vergensi (F11, optika #27–#30, #33, #35): tiga batang mendatar
 * V (berkas tiba), P (elemen), V′ (berkas pergi), nol di tengah. Kiri =
 * negatif = MENYEBAR (jingga berarsir), kanan = positif = MENGUMPUL (biru
 * penuh). Batang P berpangkal di ujung V, jadi V′ = V + P terbaca sebagai
 * penjumlahan visual. Nilai di luar skala dipotong dengan tanda panah.
 * Semua teks dari pemanggil (konten).
 */
export interface TeksPengukurVergensi {
  readonly judul: string
  readonly V: string
  readonly P: string
  readonly VAksen: string
  readonly menyebar: string
  readonly mengumpul: string
  readonly xAksen: string
  readonly takHingga: string
}

export interface PengukurVergensiProps {
  readonly V: number
  readonly P: number
  readonly teks: TeksPengukurVergensi
  readonly lang: 'id' | 'en'
  /** Batas skala (D), simetris. */
  readonly skala?: number
}

const W = 100
const TENGAH = 50

export function PengukurVergensi({ V, P, teks, lang, skala = 20 }: PengukurVergensiProps) {
  const VA = V + P
  const loc = lang === 'id' ? 'id-ID' : 'en-US'
  const fmt = (n: number, d = 1) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })
  const ke = (d: number) => TENGAH + (Math.max(-skala, Math.min(skala, d)) / skala) * (TENGAH - 4)
  const xA = Math.abs(VA) < 1e-9 ? null : 1 / VA

  const batang = (y: number, dari: number, ke1: number, nilai: number, label: string, data: string) => {
    const a = ke(dari)
    const b = ke(ke1)
    const x = Math.min(a, b)
    const w = Math.max(Math.abs(b - a), 0.4)
    const neg = nilai < 0
    const potong = Math.abs(ke1) > skala
    return (
      <g data-batang={data} data-nilai={nilai.toFixed(3)}>
        <text x={1} y={y + 3.6} fontSize={3.6} fill="currentColor" className="font-semibold">
          {label}
        </text>
        <rect x={x} y={y} width={w} height={5} fill={neg ? 'url(#arsir-menyebar)' : '#38bdf8'} stroke={neg ? '#f59e0b' : '#0284c7'} strokeWidth={0.3} rx={0.6} />
        {potong && <text x={ke1 > 0 ? W - 3.5 : 0.5} y={y + 4} fontSize={4} fill="currentColor">{ke1 > 0 ? '»' : '«'}</text>}
      </g>
    )
  }

  return (
    <div data-pengukur-vergensi className="rounded-lg border border-slate-200 bg-white p-2 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{teks.judul}</div>
      <svg viewBox={`0 0 ${W} 30`} className="mx-auto h-auto w-full max-w-md" aria-hidden="true">
        <defs>
          <pattern id="arsir-menyebar" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="1.6" height="1.6" fill="#fde68a" />
            <line x1="0" y1="0" x2="0" y2="1.6" stroke="#f59e0b" strokeWidth="0.8" />
          </pattern>
        </defs>
        <line x1={TENGAH} y1={0} x2={TENGAH} y2={24} stroke="currentColor" strokeOpacity={0.5} strokeWidth={0.3} />
        {batang(1, 0, V, V, 'V', 'V')}
        {batang(9, V, V + P, P, 'P', 'P')}
        {batang(17, 0, VA, VA, 'V′', 'VAksen')}
        <text x={TENGAH - 2} y={28.5} fontSize={3} textAnchor="end" fill="#d97706">
          ← {teks.menyebar}
        </text>
        <text x={TENGAH + 2} y={28.5} fontSize={3} fill="#0284c7">
          {teks.mengumpul} →
        </text>
      </svg>
      <div className="mt-1 grid grid-cols-3 gap-1 text-center font-mono text-xs sm:text-sm">
        <span data-angka="V">
          {teks.V} = {fmt(V)} D
        </span>
        <span data-angka="P">
          {teks.P} = {fmt(P)} D
        </span>
        <span data-angka="VAksen">
          {teks.VAksen} = {fmt(VA)} D
        </span>
      </div>
      <p className="mt-1 text-center font-mono text-sm" data-x-aksen={xA === null ? 'inf' : xA.toFixed(4)}>
        {teks.xAksen} = 1/V′ = {xA === null ? teks.takHingga : `${fmt(xA, 3)} m`}
      </p>
    </div>
  )
}
