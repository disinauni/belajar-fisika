import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaLingkaranSnell } from '../components/PeragaLingkaranSnell.js'
import { lessonO26En } from '../content/en/o26-indeks-bias.js'
import { lessonO26 } from '../content/o26-indeks-bias.js'

/** Lesson #17 (opt.O26), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO26({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO26En : lessonO26
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o26-indeks-bias"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLingkaranSnell teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
