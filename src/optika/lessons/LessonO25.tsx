import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarBias } from '../components/diagram/DiagramSinarBias.js'
import { PeragaAkuarium } from '../components/PeragaAkuarium.js'
import { lessonO25En } from '../content/en/o25-arah-belok.js'
import { lessonO25 } from '../content/o25-arah-belok.js'

/** Lesson #16 (opt.O25), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO25({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO25En : lessonO25
  const d = k.peraga.diagram
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o25-arah-belok"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaAkuarium teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'sb-udara-kaca': (selesai) => <DiagramSinarBias soal={d['sb-udara-kaca']} onSelesai={selesai} lang={lang} />,
            'sb-kaca-udara': (selesai) => <DiagramSinarBias soal={d['sb-kaca-udara']} onSelesai={selesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
