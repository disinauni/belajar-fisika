import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaCariBayangan } from '../components/PeragaCariBayangan.js'
import { lessonO37En } from '../content/en/o37-lensa-cekung.js'
import { lessonO37, spekO37Cekung } from '../content/o37-lensa-cekung.js'

/** Lesson #28 (opt.O37), bentuk situs. Diagram palet dipakai dengan elemen lensa cekung. */
export function LessonO37({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO37En : lessonO37
  const d = k.peraga.khusus['diag-cekung']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o37-lensa-cekung"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaCariBayangan teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-cekung': (onSelesai) => <DiagramSinarLesson id="o37-cekung" spek={spekO37Cekung} prompt={d.prompt} umpanBalik={d.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
