import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaJumlahSinar } from '../components/PeragaJumlahSinar.js'
import { lessonO03En } from '../content/en/o03-sinar-gambar.js'
import { lessonO03 } from '../content/o03-sinar-gambar.js'

/** Lesson #3 (opt.O03), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO03({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO03En : lessonO03
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o03-sinar-gambar"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaJumlahSinar teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
