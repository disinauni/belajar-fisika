import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PasangGarisCermin } from '../components/diagram/PasangGarisCermin.js'
import { PeragaCerminPutar } from '../components/PeragaCerminPutar.js'
import { diagO12En, lessonO12En } from '../content/en/o12-hukum-pemantulan.js'
import { diagO12, lessonO12 } from '../content/o12-hukum-pemantulan.js'

/** Lesson #11 (opt.O12), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO12({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO12En : lessonO12
  const d = lang === 'en' ? diagO12En : diagO12
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o12-hukum-pemantulan"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaCerminPutar teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-sinar-pantul': (onSelesai) => (
              <PasangGarisCermin
                id="diag-sinar-pantul"
                spek={d.spek}
                permukaan={{ jenis: 'datar', sudut: 30 }}
                jenisGaris="sinar"
                arahAwal={120}
                keSumber={160}
                normalTerpasang={120}
                acuanPetunjuk={120}
                labelTitik="P"
                teks={d}
                onSelesai={onSelesai}
                lang={lang}
              />
            ),
          }}
        />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
