import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaTumpukanLensa } from '../components/PeragaTumpukanLensa.js'
import { lessonO38En } from '../content/en/o38-kekuatan-lensa.js'
import { lessonO38 } from '../content/o38-kekuatan-lensa.js'

/** Lesson #26 (opt.O38′, dimajukan sebelum persamaan lensa), bentuk situs. */
export function LessonO38({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO38En : lessonO38
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o38-kekuatan-lensa"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaTumpukanLensa teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
