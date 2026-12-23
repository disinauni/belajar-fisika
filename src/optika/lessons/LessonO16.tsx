import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaCerminLengkung } from '../components/PeragaCerminLengkung.js'
import { lessonO16En } from '../content/en/o16-cermin-lengkung.js'
import { lessonO16, spekO16Cekung } from '../content/o16-cermin-lengkung.js'

/** Lesson #32 (opt.O16 ⊕ O17), bentuk situs. Diagram memakai palet Unit 4 dengan elemen cermin cekung. */
export function LessonO16({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO16En : lessonO16
  const d = k.peraga.khusus['diag-cekung']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o16-cermin-lengkung"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaCerminLengkung teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-cekung': (onSelesai) => <DiagramSinarLesson id="o16-cekung" spek={spekO16Cekung} prompt={d.prompt} umpanBalik={d.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
