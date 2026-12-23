import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaKamarGelap } from '../components/PeragaKamarGelap.js'
import { lessonO01En } from '../content/en/o01-sumber-cahaya.js'
import { lessonO01 } from '../content/o01-sumber-cahaya.js'

/** Lesson #1 (opt.O01), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO01({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO01En : lessonO01
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o01-sumber-cahaya"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKamarGelap teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
