import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaEmberMata } from '../components/PeragaEmberMata.js'
import { lessonO28En } from '../content/en/o28-kedalaman-semu.js'
import { lessonO28 } from '../content/o28-kedalaman-semu.js'

/** Lesson #19 (opt.O28), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO28({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO28En : lessonO28
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o28-kedalaman-semu"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaEmberMata teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
