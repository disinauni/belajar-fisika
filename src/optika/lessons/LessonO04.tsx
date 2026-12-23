import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagSinarTepi } from '../components/diagram/DiagSinarTepi.js'
import { PeragaLampuMelebar } from '../components/PeragaLampuMelebar.js'
import { lessonO04En } from '../content/en/o04-bayang-bayang.js'
import { lessonO04 } from '../content/o04-bayang-bayang.js'

/** Lesson #4 (opt.O04), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO04({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO04En : lessonO04
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o04-bayang-bayang"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLampuMelebar teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{ 'diag-tepi': (onSelesai) => <DiagSinarTepi teks={k.peraga.diag} onSelesai={onSelesai} lang={lang} /> }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
