import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PgBergambarJalur } from '../components/diagram/PgBergambarJalur.js'
import { PeragaKamarTanpaCelah } from '../components/PeragaKamarTanpaCelah.js'
import { lessonO05En } from '../content/en/o05-penglihatan.js'
import { lessonO05 } from '../content/o05-penglihatan.js'

/** Lesson #5 (opt.O05), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO05({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO05En : lessonO05
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o05-penglihatan"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKamarTanpaCelah teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{ 'pg-gambar-jalur': (onSelesai) => <PgBergambarJalur teks={k.peraga.pgGambar} onSelesai={onSelesai} lang={lang} /> }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
