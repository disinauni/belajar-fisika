import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaCangkirKoin } from '../components/PeragaCangkirKoin.js'
import { lessonO24En } from '../content/en/o24-koin-cangkir.js'
import { lessonO24 } from '../content/o24-koin-cangkir.js'

/** Lesson #15 (opt.O24 ⊕ O08), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO24({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO24En : lessonO24
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o24-koin-cangkir"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaCangkirKoin teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
