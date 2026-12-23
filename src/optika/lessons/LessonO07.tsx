import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagLewatLubang } from '../components/diagram/DiagLewatLubang.js'
import { PeragaLubangJarum } from '../components/PeragaLubangJarum.js'
import { lessonO07En } from '../content/en/o07-lubang-jarum.js'
import { lessonO07 } from '../content/o07-lubang-jarum.js'

/** Lesson #7 (opt.O07), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO07({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO07En : lessonO07
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o07-lubang-jarum"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLubangJarum teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{ 'diag-lubang': (onSelesai) => <DiagLewatLubang teks={k.peraga.diag} onSelesai={onSelesai} lang={lang} /> }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
