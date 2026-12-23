import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarBias } from '../components/diagram/DiagramSinarBias.js'
import { PeragaLampuKolam } from '../components/PeragaLampuKolam.js'
import { lessonO29En } from '../content/en/o29-pemantulan-sempurna.js'
import { lessonO29 } from '../content/o29-pemantulan-sempurna.js'

/** Lesson #20 (opt.O29 ⊕ O30), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO29({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO29En : lessonO29
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o29-pemantulan-sempurna"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLampuKolam teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'sb-kaca-tir': (selesai) => <DiagramSinarBias soal={k.peraga.diagram['sb-kaca-tir']} onSelesai={selesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
