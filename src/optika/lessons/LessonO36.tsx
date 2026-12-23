import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PeragaLayarTetap } from '../components/PeragaLayarTetap.js'
import { lessonO36En } from '../content/en/o36-persamaan-vergensi.js'
import { lessonO36 } from '../content/o36-persamaan-vergensi.js'

/** Lesson #27 (opt.O36 ⊕ O19), bentuk situs. STRUK "dari mana V′ = V + P" opsional, tidak menggerbangi. */
export function LessonO36({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO36En : lessonO36
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o36-persamaan-vergensi"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLayarTetap teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
        />
        <details data-struk className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700">
          <summary className="cursor-pointer font-medium text-slate-800 dark:text-slate-200">{k.peraga.struk.judul}</summary>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-700 dark:text-slate-300">
            {k.peraga.struk.langkah.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ol>
        </details>
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
