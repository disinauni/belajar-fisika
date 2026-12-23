import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { TitikPantulCermin } from '../components/diagram/TitikPantulCermin.js'
import { PeragaDuaPengamat } from '../components/PeragaDuaPengamat.js'
import { diagO13En, lessonO13En } from '../content/en/o13-bayangan-cermin-datar.js'
import { diagO13, lessonO13 } from '../content/o13-bayangan-cermin-datar.js'

/** Lesson #12 (opt.O13), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO13({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO13En : lessonO13
  const d = lang === 'en' ? diagO13En : diagO13
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o13-bayangan-cermin-datar"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaDuaPengamat teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-titik-pantul': (onSelesai) => <TitikPantulCermin spek={d.spek} teks={d} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
