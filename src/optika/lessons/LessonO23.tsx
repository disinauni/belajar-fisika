import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaAberasi } from '../components/PeragaAberasi.js'
import { lessonO23En } from '../content/en/o23-aberasi.js'
import { lessonO23 } from '../content/o23-aberasi.js'

/** Lesson #34 (opt.O23), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO23({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO23En : lessonO23
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o23-aberasi"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaAberasi teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
