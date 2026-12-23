import { EksperimenRumah } from '../../inti/components/EksperimenRumah.js'
import { LatihanBergerbang } from '../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../inti/lib/bahasa.js'
import { UrutanKartu } from '../components/diagram/UrutanKartu.js'
import { PeragaPrisma } from '../components/PeragaPrisma.js'
import { SudutDariSinus } from '../components/SudutDariSinus.js'
import { lessonO31En } from '../content/en/o31-prisma-dispersi.js'
import { lessonO31 } from '../content/o31-prisma-dispersi.js'
import { WARNA_PELANGI } from '../lib/prisma.js'

const MULAI = ['ungu', 'kuning', 'merah', 'biru', 'hijau', 'jingga'] as const
const WARNA_KARTU = { merah: '#ef4444', jingga: '#f97316', kuning: '#eab308', hijau: '#22c55e', biru: '#3b82f6', ungu: '#8b5cf6' } as const

/** Lesson #21 (opt.O31), bentuk situs: tanpa <h1>, judul dari frontmatter MDX. */
export function LessonO31({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonO31En : lessonO31
  const u = k.peraga.urutan
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="o31-prisma-dispersi"
          title={k.judulLatihan}
          description={k.description}
          tahap={k.latihan}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaPrisma teks={k.peraga} onDicoba={onDicoba} lang={lang} />}
          khusus={{
            'urutan-warna': (selesai) => (
              <UrutanKartu
                prompt={u.prompt}
                awal={u.awal}
                akhir={u.akhir}
                kunci={WARNA_PELANGI}
                mulai={MULAI}
                nama={u.warna}
                warnaKartu={WARNA_KARTU}
                naik={u.naik}
                turun={u.turun}
                umpanBalik={u.umpanBalik}
                onSelesai={selesai}
                lang={lang}
              />
            ),
          }}
        />
        <SudutDariSinus lang={lang} />
        <EksperimenRumah langkah={k.eksperimenRumah.langkah} keselamatan={k.eksperimenRumah.keselamatan} lang={lang} />
      </div>
    </div>
  )
}
