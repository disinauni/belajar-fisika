import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaKipasSinar } from '../components/PeragaKipasSinar.js'
import { lessonO34En } from '../content/en/o34-tiga-sinar.js'
import { lessonO34, spekO34Palet } from '../content/o34-tiga-sinar.js'

/** Lesson #24 (opt.O34), bentuk situs. Tanpa eksperimen rumah (korpus: digantikan #25). */
export function LessonO34({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO34En : lessonO34
  const d = k.peraga.khusus['diag-palet']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o34-tiga-sinar"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKipasSinar teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-palet': (onSelesai) => <DiagramSinarLesson id="o34-palet" spek={spekO34Palet} prompt={d.prompt} umpanBalik={d.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
      </div>
    </div>
  )
}
