import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { TitikPantulBadanCermin } from '../components/diagram/TitikPantulBadanCermin.js'
import { PeragaSelotipCermin } from '../components/PeragaSelotipCermin.js'
import { diagO15En, lessonO15En } from '../content/en/o15-medan-pandang-cermin.js'
import { diagO15, lessonO15 } from '../content/o15-medan-pandang-cermin.js'

/** Lesson #14 (opt.O15), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO15({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO15En : lessonO15
  const d = lang === 'en' ? diagO15En : diagO15
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o15-medan-pandang-cermin"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaSelotipCermin teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-titik-pantul-badan': (onSelesai) => <TitikPantulBadanCermin spek={d.spek} teks={d} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
