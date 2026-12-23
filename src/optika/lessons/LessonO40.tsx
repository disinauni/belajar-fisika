import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaKacamata } from '../components/PeragaKacamata.js'
import { lessonO40En } from '../content/en/o40-kacamata.js'
import { lessonO40, spekO40Kacamata } from '../content/o40-kacamata.js'

/** Lesson #30 (opt.O40), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO40({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO40En : lessonO40
  const d = k.peraga.khusus['diag-kacamata']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o40-kacamata"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKacamata teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-kacamata': (onSelesai) => <DiagramSinarLesson id="o40-kacamata" spek={spekO40Kacamata} prompt={d.prompt} umpanBalik={d.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
