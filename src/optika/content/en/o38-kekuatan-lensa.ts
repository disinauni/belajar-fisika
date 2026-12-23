import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO38 } from '../o38-kekuatan-lensa.js'

export const lessonO38En = {
  node: 'opt.O38',
  title: 'The Number on a Glasses Prescription',
  judulLatihan: 'Exercise: Dioptres',
  pengait: 'A glasses prescription says something like −1.75 or +2.50, not centimetres. What is that number actually measuring?',
  peraga: {
    label: 'Demo: Stacking Lenses',
    pemicu: 'Two lenses A are put together. The parallel beam now gathers at…',
    opsiTebakan: [
      { id: '100', teks: '100 cm, the focal lengths add up' },
      { id: '50', teks: '50 cm, no change' },
      { id: '25', teks: '25 cm' },
      { id: '12.5', teks: '12.5 cm, four times stronger' },
    ],
    umpanBalikTebakan: {
      '100': 'Adding focal lengths sounds natural, but two lenses converge more strongly than one, so the meeting point moves closer: 25 cm.',
      '50': 'The second lens bends rays that the first lens has already bent. The result is stronger, and the meeting point moves in to 25 cm.',
      '25': 'Right. Twice as strong, meeting point twice as close.',
      '12.5': 'Two lenses are stronger, but twice as strong, not four times. The meeting point moves to 25 cm.',
    },
    labelRak: 'Lens rack',
    labelDudukan: 'Holder',
    kosong: 'empty',
    tambah: 'Add lens',
    lepas: 'Remove lens',
    ajakanDua: 'Put two lenses A in the holder.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The meeting point actually moves in to 25 cm',
    tantangan: 'Challenge: make the beam leave still parallel, as if there were no lens, even though the holder has lenses in it.',
    tantanganTercapai: 'Done: the beam leaves parallel, as if through a window pane.',
    kolomSusunan: 'Set-up',
    kolomF: 'f (m)',
    kolomP: '1/f (per metre)',
    sejajar: 'parallel',
    takHingga: '∞',
    labelKumpul: 'meeting point',
    labelSemu: 'as if from here',
    judulGambar: 'A parallel beam passing through the lenses in the holder',
    susunanBerbeda: 'Different set-ups tried:',
    ringkasan: {
      isi: 'The holder contains',
      kumpul: 'The beam gathers at',
      sebar: 'The beam leaves spreading out.',
      lurus: 'The beam leaves parallel.',
    },
  },
  sesudahPeraga: [
    'Focal lengths do not add. What adds is their reciprocal: 1 divided by f, with f in metres. One lens A: 1/0.5 m = 2. Two lenses A: 2 + 2 = 4, and 1/4 = 0.25 m. This is what a prescription states: the power of the lens, P = 1/f, measured in dioptres (D), meaning "per metre". Lens A has a power of +2 D. The stronger the lens, the closer its focus; a focus twice as close means twice the power. That is what "inversely proportional" means.',
    'A diverging lens has a negative P: lens B is −2 D, so A + B = 0 D, like a window pane. Careful: on a prescription "plus" and "minus" do not mean "magnifies" and "shrinks". Plus means converging, minus means diverging. One more trap: f must be in metres. A lens with f = 50 cm is not 1/50 D but 1/0.5 = 2 D.',
  ],
  description: 'Guess first, stack lenses in the holder, then read the table of f and 1/f.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-f-ke-p',
      judul: 'From f to P',
      prompt: 'A magnifier focuses a parallel beam 40 cm behind it. What is its power in dioptres?',
      placeholder: 'e.g. 1.5 D',
      soal: {
        nilai: 2.5,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 0.025, miskonsepsi: 'mis.P-dengan-cm', pesan: 'You used f in cm. Dioptres are per metre: 40 cm = 0.40 m.' },
          { nilai: 40, miskonsepsi: 'mis.P-sama-dengan-f', pesan: 'That is the focal length. Power is its reciprocal: 1 divided by f.' },
          { nilai: 0.4, miskonsepsi: 'mis.P-sama-dengan-f', pesan: 'That is the focal length. Power is its reciprocal: 1 divided by f.' },
        ],
        pesanKode: { 'beda-besaran': 'Your unit is a length. Lens power is measured per metre (D).' },
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-resep-ke-f',
      judul: 'From Prescription to f',
      prompt: "A prescription reads −2.50 D. What is the lens's focal length? Include its sign.",
      soal: {
        nilai: -0.4,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 0.4, miskonsepsi: 'mis.tanda-f-cekung', pesan: 'Right size. Minus means a diverging lens, and its f is negative too.' },
          { nilai: -2.5, miskonsepsi: 'mis.P-sama-dengan-f', pesan: '−2.50 is P, not f. Take the reciprocal.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-gabungan',
      judul: 'Lenses in Contact',
      prompt: 'A +3.00 D lens is placed against a −1.00 D lens. What is their combined power?',
      placeholder: 'e.g. 1.5 D',
      soal: {
        nilai: 2,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: -3, miskonsepsi: 'mis.P-dikalikan', pesan: 'Powers of lenses in contact add, like A + A in the demo.' },
          { nilai: 4, miskonsepsi: 'mis.tanda-diabaikan', pesan: 'A minus lens reduces the power. Add with signs.' },
        ],
        pesanKode: { 'beda-besaran': 'That is the combined focal length (correct!). The question asks for its power in D.' },
      },
    },
    {
      kind: 'pg',
      id: 'pg-satuan-d',
      judul: 'The Unit D',
      prompt: 'A prescription says −1.75 D. The unit D is the same as…',
      opsi: [
        {
          id: 'meter',
          teks: 'metres',
          benar: false,
          miskonsepsi: 'mis.dioptri-satuan-panjang',
          umpanBalik: 'D = 1/f, so its unit is one over metres. The bigger the D, the shorter the f.',
        },
        {
          id: 'sentimeter',
          teks: 'centimetres',
          benar: false,
          miskonsepsi: 'mis.dioptri-satuan-panjang',
          umpanBalik: 'D = 1/f, so its unit is one over metres. The bigger the D, the shorter the f.',
        },
        { id: 'per-meter', teks: 'per metre (1/m)', benar: true },
        {
          id: 'derajat',
          teks: 'degrees',
          benar: false,
          miskonsepsi: 'mis.dioptri-sudut',
          umpanBalik: 'Degrees are for angles. D measures how strongly a lens bends light, via 1/f.',
        },
      ],
    },
  ],
  explanation:
    'Lens power is P = 1/f with f in metres, measured in dioptres (D = 1/m). Converging lenses are positive, diverging lenses negative. For lenses in contact the powers add, not the focal lengths: +3 D and −1 D make +2 D, i.e. f = 0.5 m. A focus twice as close means twice the power.',
  eksperimenRumah: {
    langkah:
      'Find glasses or a glasses prescription belonging to anyone at home (or +1.5 / +2.0 / +2.5 reading glasses from a shop). Read the prescription number. For plus (reading) glasses, measure f as in the focal-point lesson: focus the image of a distant window onto paper. Compare 1/f (in metres) with the prescription number; they should differ by no more than 25%. For minus glasses: can you focus the window at all? (You should not be able to, because the lens spreads light.)',
    keselamatan:
      "Do not point glasses at the Sun. Do not try on someone else's glasses for more than a few seconds (it can make you dizzy). Hold them by the edges so the lenses do not get scratched.",
  },
} as const satisfies Terjemahan<typeof lessonO38>
