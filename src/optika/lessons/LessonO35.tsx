import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaTutupSeparuh } from '../components/PeragaTutupSeparuh.js'
import { lessonO35En } from '../content/en/o35-tutup-separuh.js'
import { lessonO35, spekO35AntaraF2F, spekO35DalamF } from '../content/o35-tutup-separuh.js'

/** Lesson #25 (opt.O35), bentuk situs. Penawar mis.hanya-tiga-sinar dari #24. */
export function LessonO35({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO35En : lessonO35
  const d1 = k.peraga.khusus['diag-antara-f-2f']
  const d2 = k.peraga.khusus['diag-dalam-f']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o35-tutup-separuh"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaTutupSeparuh teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-antara-f-2f': (onSelesai) => <DiagramSinarLesson id="o35-antara-f-2f" spek={spekO35AntaraF2F} prompt={d1.prompt} umpanBalik={d1.umpanBalik} onSelesai={onSelesai} lang={lang} />,
            'diag-dalam-f': (onSelesai) => <DiagramSinarLesson id="o35-dalam-f" spek={spekO35DalamF} prompt={d2.prompt} umpanBalik={d2.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
