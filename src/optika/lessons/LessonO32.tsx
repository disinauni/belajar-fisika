import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { DiagDuaPermukaan } from '../components/DiagDuaPermukaan.js'
import { PeragaDuaPermukaan } from '../components/PeragaDuaPermukaan.js'
import { lessonO32En } from '../content/en/o32-lensa-dua-belokan.js'
import { lessonO32 } from '../content/o32-lensa-dua-belokan.js'

/** Lesson #22 (opt.O32), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO32({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO32En : lessonO32
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o32-lensa-dua-belokan"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaDuaPermukaan teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-dua-permukaan': (onSelesai) => <DiagDuaPermukaan teks={k.peraga.khusus['diag-dua-permukaan']} onSelesai={onSelesai} lang={lang} />,
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
