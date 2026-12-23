import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaDuaDunia } from '../components/PeragaDuaDunia.js'
import { lessonO14En } from '../content/en/o14-maya-nyata.js'
import { lessonO14 } from '../content/o14-maya-nyata.js'

/** Lesson #13 (opt.O14), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO14({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO14En : lessonO14
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o14-maya-nyata"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaDuaDunia teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
