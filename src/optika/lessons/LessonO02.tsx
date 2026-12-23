import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagPilihTitik } from '../components/diagram/DiagPilihTitik.js'
import { PeragaKartuBerlubang } from '../components/PeragaKartuBerlubang.js'
import { lessonO02En } from '../content/en/o02-cahaya-lurus.js'
import { lessonO02 } from '../content/o02-cahaya-lurus.js'

/** Lesson #2 (opt.O02), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO02({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO02En : lessonO02
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o02-cahaya-lurus"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKartuBerlubang teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{ 'diag-titik': (onSelesai) => <DiagPilihTitik teks={k.peraga.diag} onSelesai={onSelesai} lang={lang} /> }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
