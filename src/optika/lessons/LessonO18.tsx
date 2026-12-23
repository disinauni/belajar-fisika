import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaSpion } from '../components/PeragaSpion.js'
import { lessonO18En } from '../content/en/o18-cermin-vergensi.js'
import { lessonO18, spekO18Cembung } from '../content/o18-cermin-vergensi.js'

/** Lesson #33 (opt.O18 ⊕ O20 ⊕ O21 ⊕ O22), bentuk situs. Diagram memakai palet Unit 4 dengan elemen cermin cembung. */
export function LessonO18({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO18En : lessonO18
  const d = k.peraga.khusus['diag-cembung']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o18-cermin-vergensi"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaSpion teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-cembung': (onSelesai) => <DiagramSinarLesson id="o16-cekung" spek={spekO18Cembung} prompt={d.prompt} umpanBalik={d.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
