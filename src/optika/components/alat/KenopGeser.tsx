/**
 * Kenop geser panggung Unit 5: <input type="range"> asli (panah kiri/kanan
 * di papan ketik, pembaca layar membaca `aria-valuetext`), setinggi 44 px
 * supaya mudah disentuh. Nilai yang ditampilkan disusun pemanggil.
 */
export function KenopGeser({ label, nilaiTeks, min, max, step, nilai, onUbah, nonaktif = false, dataAttr }: {
  readonly label: string
  readonly nilaiTeks: string
  readonly min: number
  readonly max: number
  readonly step: number
  readonly nilai: number
  readonly onUbah: (n: number) => void
  readonly nonaktif?: boolean
  readonly dataAttr: string
}) {
  return (
    <label className={`block text-sm ${nonaktif ? 'text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-200'}`}>
      <span className="flex items-baseline justify-between gap-2">
        <span className="font-medium">{label}</span>
        <span className="font-mono text-xs tabular-nums" data-nilai-kenop={dataAttr}>{nilaiTeks}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={nilai}
        disabled={nonaktif}
        aria-valuetext={nilaiTeks}
        onChange={(e) => onUbah(Number(e.target.value))}
        {...{ [`data-${dataAttr}`]: true }}
        className="block h-11 w-full cursor-pointer accent-indigo-600 disabled:cursor-not-allowed"
      />
    </label>
  )
}
