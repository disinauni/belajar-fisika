import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaMataBangku } from '../components/PeragaMataBangku.js'
import { lessonO39En } from '../content/en/o39-mata.js'
import { lessonO39, spekO39Retina } from '../content/o39-mata.js'

/** Lesson #29 (opt.O39), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO39({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO39En : lessonO39
  const d = k.peraga.khusus['diag-retina']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o39-mata"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaMataBangku teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-retina': (onSelesai) => <DiagramSinarLesson id="o39-retina" spek={spekO39Retina} prompt={d.prompt} umpanBalik={d.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
