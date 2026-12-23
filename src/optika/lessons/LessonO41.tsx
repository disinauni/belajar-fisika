import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaLup } from '../components/PeragaLup.js'
import { lessonO41En } from '../content/en/o41-lup.js'
import { lessonO41, spekO41Lup } from '../content/o41-lup.js'

/** Lesson #31 (opt.O41), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO41({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO41En : lessonO41
  const d = k.peraga.khusus['diag-lup']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o41-lup"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLup teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-lup': (onSelesai) => <DiagramSinarLesson id="o41-lup" spek={spekO41Lup} prompt={d.prompt} umpanBalik={d.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
