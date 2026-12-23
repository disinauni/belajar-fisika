import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaKamera } from '../components/PeragaKamera.js'
import { lessonO42En } from '../content/en/o42-kamera.js'
import { lessonO42 } from '../content/o42-kamera.js'

/** Lesson #35 (opt.O42), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO42({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO42En : lessonO42
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o42-kamera"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKamera teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
