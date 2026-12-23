import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaBangkuFokus } from '../components/PeragaBangkuFokus.js'
import { lessonO33En } from '../content/en/o33-titik-fokus.js'
import { lessonO33 } from '../content/o33-titik-fokus.js'

/** Lesson #23 (opt.O33), bentuk situs. Node keselamatan: kotak keselamatan tampil sebelum langkah. */
export function LessonO33({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO33En : lessonO33
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o33-titik-fokus"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaBangkuFokus teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} keselamatanDulu />
      </div>
    </div>
  )
}
