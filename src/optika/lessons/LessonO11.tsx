import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaDelapanUkur } from '../components/PeragaDelapanUkur.js'
import { lessonO11En } from '../content/en/o11-ukur-delapan-kali.js'
import { lessonO11 } from '../content/o11-ukur-delapan-kali.js'

/** Lesson #10 (opt.O11), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO11({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO11En : lessonO11
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o11-ukur-delapan-kali"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaDelapanUkur teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
