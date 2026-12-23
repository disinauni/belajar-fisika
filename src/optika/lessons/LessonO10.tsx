import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { IsianBesaran } from '../../inti/components/IsianBesaran.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { GambarBusurRina } from '../components/diagram/GambarBusurRina.js'
import { LabelSudutCermin } from '../components/diagram/LabelSudutCermin.js'
import { PeragaLaserBusur } from '../components/PeragaLaserBusur.js'
import { diagO10En, lessonO10En } from '../content/en/o10-sudut-datang-pantul.js'
import { diagO10, lessonO10 } from '../content/o10-sudut-datang-pantul.js'

/** Lesson #9 (opt.O10), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO10({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO10En : lessonO10
  const d = lang === 'en' ? diagO10En : diagO10
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o10-sudut-datang-pantul"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLaserBusur teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-label-sudut': (onSelesai) => (
              <LabelSudutCermin spek={d.label.spek} sudutCermin={20} keSumber={150} teks={d.label} onSelesai={onSelesai} lang={lang} />
            ),
            'num-busur-rina': (onSelesai) => (
              <div>
                <GambarBusurRina judul={d.rina.judulSvg} />
                <IsianBesaran prompt={d.rina.prompt} soal={d.rina.soal} placeholder={d.rina.placeholder} onBenar={onSelesai} lang={lang} />
              </div>
            ),
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
