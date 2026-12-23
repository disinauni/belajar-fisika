import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagramSinarBias } from '../components/diagram/DiagramSinarBias.js'
import { PeragaGandakanSudut } from '../components/PeragaGandakanSudut.js'
import { lessonO27En } from '../content/en/o27-hukum-snell.js'
import { lessonO27 } from '../content/o27-hukum-snell.js'

/** Lesson #18 (opt.O27), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO27({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO27En : lessonO27
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o27-hukum-snell"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaGandakanSudut teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'sb-berlian-air': (selesai) => <DiagramSinarBias soal={k.peraga.diagram['sb-berlian-air']} onSelesai={selesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
