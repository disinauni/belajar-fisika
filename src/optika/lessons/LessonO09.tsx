import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { PasangGarisCermin } from '../components/diagram/PasangGarisCermin.js'
import { PeragaPunggungSendok } from '../components/PeragaPunggungSendok.js'
import { diagO09En, lessonO09En } from '../content/en/o09-garis-normal.js'
import { diagO09, lessonO09 } from '../content/o09-garis-normal.js'

/** Lesson #8 (opt.O09), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO09({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO09En : lessonO09
  const d = lang === 'en' ? diagO09En : diagO09
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o09-garis-normal"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaPunggungSendok teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'diag-normal-datar': (onSelesai) => (
              <PasangGarisCermin
                id="diag-normal-datar"
                spek={d.datar.spek}
                permukaan={{ jenis: 'datar', sudut: 30 }}
                jenisGaris="normal"
                arahAwal={60}
                keSumber={165}
                acuanPetunjuk={30}
                labelTitik="P"
                teks={{ ...d.umum, prompt: d.datar.prompt, judulSvg: d.datar.judulSvg }}
                onSelesai={onSelesai}
                lang={lang}
              />
            ),
            'diag-normal-cekung': (onSelesai) => (
              <PasangGarisCermin
                id="diag-normal-cekung"
                spek={d.cekung.spek}
                permukaan={{ jenis: 'cekung', jari: 20, sudutTitik: 315 }}
                jenisGaris="normal"
                arahAwal={60}
                keSumber={105}
                acuanPetunjuk={45}
                labelTitik="Q"
                teks={{ ...d.umum, prompt: d.cekung.prompt, judulSvg: d.cekung.judulSvg }}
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
