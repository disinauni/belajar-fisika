import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarLesson } from '../components/diagram/DiagramSinarLesson.js'
import { PeragaTeleskop } from '../components/PeragaTeleskop.js'
import { lessonO43En } from '../content/en/o43-teleskop.js'
import { lessonO43, spekO43Objektif, spekO43Okuler } from '../content/o43-teleskop.js'

/** Lesson #36 (opt.O43, penutup Unit 5), bentuk situs. DIAG dua tahap = palet Unit 4 dua kali; keselamatan matahari tampil dulu. */
export function LessonO43({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO43En : lessonO43
  const d1 = k.peraga.khusus['diag-objektif']
  const d2 = k.peraga.khusus['diag-okuler']
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o43-teleskop"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaTeleskop teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-objektif': (onSelesai) => <DiagramSinarLesson id="o43-objektif" spek={spekO43Objektif} prompt={d1.prompt} umpanBalik={d1.umpanBalik} onSelesai={onSelesai} lang={lang} />,
            'diag-okuler': (onSelesai) => <DiagramSinarLesson id="o43-okuler" spek={spekO43Okuler} prompt={d2.prompt} umpanBalik={d2.umpanBalik} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} keselamatanDulu />
      </div>
    </div>
  )
}
