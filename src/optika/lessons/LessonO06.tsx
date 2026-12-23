import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaFoil } from '../components/PeragaFoil.js'
import { lessonO06En } from '../content/en/o06-pantulan-baur.js'
import { lessonO06 } from '../content/o06-pantulan-baur.js'

/** Lesson #6 (opt.O06), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO06({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO06En : lessonO06
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o06-pantulan-baur"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaFoil teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
