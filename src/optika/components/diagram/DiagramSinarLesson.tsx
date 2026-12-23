import type { Lang } from '../../../inti/lib/bahasa.js'
import { teksDiagramSinarEn } from '../../content/en/diagram-sinar.js'
import { teksDiagramSinar } from '../../content/diagram-sinar.js'
import type { SpekDiagram } from '../../lib/diagram-sinar.js'
import { DiagramSinarPalet } from './DiagramSinarPalet.js'

/** Pembungkus slot `khusus`: memilih teks bersama palet sesuai bahasa. */
export function DiagramSinarLesson(props: {
  readonly id: string
  readonly spek: SpekDiagram
  readonly prompt: string
  readonly umpanBalik?: Readonly<Record<string, string>>
  readonly onSelesai: () => void
  readonly lang: Lang
}) {
  const { id, spek, prompt, umpanBalik, onSelesai, lang } = props
  return (
    <DiagramSinarPalet
      id={id}
      spek={spek}
      teks={lang === 'en' ? teksDiagramSinarEn : teksDiagramSinar}
      prompt={prompt}
      {...(umpanBalik ? { umpanBalik } : {})}
      onSelesai={onSelesai}
      lang={lang}
    />
  )
}
