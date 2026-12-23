import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO41 } from '../o41-lup.js'

export const lessonO41En = {
  node: 'opt.O41',
  title: 'The Magnifying Glass',
  judulLatihan: 'Exercise: How Many Times Bigger?',
  pengait: 'A grandmother and her grandchild take turns using the same magnifying glass to read the tiny print on a medicine packet.',
  peraga: {
    label: 'Demo: One Magnifier, Three Pairs of Eyes',
    pemicu: 'With the same magnifier, who feels the print is magnified most, compared with their best view without it?',
    opsiTebakan: [
      { id: 'sama', teks: 'all the same; magnification belongs to the magnifier' },
      { id: 'adik', teks: 'the child, because their eyes are sharpest' },
      { id: 'nenek', teks: 'the grandmother' },
      { id: 'tidak-seorang', teks: 'nobody; a magnifier only makes the print look closer' },
    ],
    umpanBalikTebakan: {
      sama: 'There is only one number on the handle, true. But magnification is a comparison with the best view without the lens, and that differs from eye to eye.',
      adik: 'The child can already bring the print to 10 cm without a lens. That is exactly why the lens adds little for them.',
      nenek: 'Yes. Without a lens, she must hold the print 50 cm away. The lens makes the print look the same size for everyone, so whoever was furthest behind gains the most.',
      'tidak-seorang': 'The print does appear somewhere else, but it also fills more of your view. Measure its apparent size on the bar.',
    },
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'It turns out the grandmother gains the most',
    labelPengamat: 'Who is looking? (no magnifier, print at their near point)',
    pengamat: {
      adik: 'child (near point 10 cm)',
      dewasa: 'adult (near point 25 cm)',
      nenek: 'grandmother (near point 50 cm)',
    },
    namaPendek: { adik: 'child', dewasa: 'adult', nenek: 'grandmother' },
    labelGambarTanpa: 'Eye and 2 mm letter at the near point: the apparent-size cone',
    labelGambarLup: 'A +20 D magnifier (f = 5 cm), the letter, and a relaxed eye behind it',
    labelTampak: 'What you see',
    labelHuruf: '2 mm letter',
    labelF: 'F',
    labelPosisi: 'Letter in front of the magnifier',
    tahap2: 'A +20 D magnifier (f = 5 cm) is in place. Relaxed eye: the muscle is not working.',
    tantangan: 'Move the letter until it is sharp for the relaxed eye.',
    sejajar: 'The rays leave parallel: a relaxed eye sees it sharply, a virtual image "at infinity".',
    belumSejajar: 'The rays do not leave parallel yet: a relaxed eye sees a blur.',
    judulUkuran: 'Apparent size (height ÷ distance)',
    tanpaLup: 'no magnifier',
    denganLup: 'with magnifier',
    perbesaran: 'magnification',
    dicobaSemua: 'Compare all three first.',
    ringkasan: {
      ukuran: 'Apparent size',
      tajam: 'Sharp.',
      kabur: 'Blurred.',
    },
    khusus: {
      'diag-lup': {
        prompt: 'Magnifier f = 8 cm. A letter 6 cm to the left. Place two special rays, mark extensions if needed, then choose the image\'s position and nature.',
        umpanBalik: {
          'perpanjangan-hilang': 'The rays to the right spread out and never meet. Trace them back with dashed lines; where the extensions meet is the virtual image.',
          'sifat-salah.jenis': 'No screen could catch this image; the rays spread out of the lens. The eye sees it by looking through the lens.',
        },
      },
    },
  },
  sesudahPeraga: [
    'A magnifier does not make the letter bigger; it is still 2 mm. What grows is its apparent size: how much of your view the letter fills, which is its height divided by its distance from the eye. Without a lens, the best you can do is bring the letter to your near point. With a lens, the letter can be much closer, right at the focal point, and a relaxed eye still sees it sharply because the rays leave parallel. Its apparent size becomes height divided by f.',
    'The magnification is near point divided by f. Books use a near point of 25 cm, so M = 25 cm / f. That 25 cm is only an agreement for an average adult eye, not a constant of nature. With the same lens, the grandmother gets 10 times and the child only 2 times. Other books write M = 25/f + 1, for an eye that is accommodating fully. Both are right for different states of the eye; here we use the first.',
  ],
  description: 'Guess first, compare three pairs of eyes without a magnifier, then add the magnifier and move the letter until a relaxed eye sees it sharply.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-lup-dioptri',
      judul: 'Magnification from Dioptres',
      prompt: 'A magnifier is marked +10 D. What is its magnification for a relaxed eye, using the standard near point of 25 cm?',
      soal: {
        nilai: 2.5,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 250, toleransiRelatif: 0.001, miskonsepsi: 'mis.satuan-campur', pesan: 'You divided 25 (cm) by 0.1 (m). Match the units first: 25 cm ÷ 10 cm.' },
          { nilai: 0.4, toleransiRelatif: 0.001, miskonsepsi: 'mis.rasio-terbalik', pesan: 'Upside down. A stronger lens (small f) magnifies more, so f goes in the denominator.' },
          { nilai: 3.5, toleransiRelatif: 0.001, miskonsepsi: 'mis.dua-rumus-ditebak', pesan: 'That is the formula for a fully accommodating eye. This question asks for a relaxed eye: 25 cm / f.' },
          { nilai: 10, toleransiRelatif: 0.001, miskonsepsi: 'mis.dioptri-bukan-perbesaran', pesan: 'That is its power in dioptres, not its magnification.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-lup-pribadi',
      judul: 'Personal Magnification',
      prompt: "Someone's near point is 40 cm. They use a lens with f = 4 cm, eye relaxed. How many times larger does print look to them, compared with their best view without the lens?",
      soal: {
        nilai: 10,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 6.25, toleransiRelatif: 0.001, miskonsepsi: 'mis.25-konstanta-universal', pesan: "25 cm is the average near point, not this person's. Use their own near point, 40 cm." },
          { nilai: 0.1, toleransiRelatif: 0.001, miskonsepsi: 'mis.rasio-terbalik', pesan: 'Upside down. A stronger lens (small f) magnifies more, so f goes in the denominator.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-dua-rumus',
      judul: 'Two Formulas in Two Books',
      prompt: 'Book A writes M = 25/f, book B writes M = 25/f + 1 (f in cm). Which is right?',
      opsi: [
        { id: 'keduanya', teks: 'both, for different states of the eye: A for a relaxed eye (image very far away), B for an eye accommodating fully (image at 25 cm)', benar: true },
        {
          id: 'a-saja',
          teks: 'A is right, B is a misprint',
          benar: false,
          miskonsepsi: 'mis.satu-rumus-benar',
          umpanBalik: 'Both come from different states of the eye. The question to ask is always: is the eye relaxed, or focusing as hard as it can?',
        },
        {
          id: 'b-saja',
          teks: 'B is right, A is an old version',
          benar: false,
          miskonsepsi: 'mis.satu-rumus-benar',
          umpanBalik: 'Both come from different states of the eye. The question to ask is always: is the eye relaxed, or focusing as hard as it can?',
        },
        {
          id: 'lebih-besar',
          teks: 'use whichever gives the bigger answer',
          benar: false,
          miskonsepsi: 'mis.dua-rumus-ditebak',
          umpanBalik: 'A formula is chosen by the situation, not by its answer.',
        },
      ],
    },
    { kind: 'khusus', id: 'diag-lup', judul: 'The Magnifier from the Side' },
  ],
  explanation:
    'Apparent size is height divided by distance from the eye. Without a lens, the best you can get is h/near point. With the letter at the focal point of the lens, a relaxed eye sees h/f. The ratio (h/f) ÷ (h/near point) = near point ÷ f; h cancels. For the standard near point of 25 cm: M = 25 cm / f.',
  eksperimenRumah: {
    langkah:
      'Water-drop magnifier: put a clear plastic sheet (a plastic folder or a clear bag) over a phone screen showing white, or over a newspaper, place a small drop of water on the plastic, and look closely. The tiny red, green and blue dots that make up the screen appear. If you have a magnifier and two rulers: look at one ruler through the magnifier (print at the focal point, relaxed eye) and at the second ruler with your other eye at your near point. Count how many mm of the bare ruler are "covered" by 1 mm of the magnified ruler. Compare with your near point (#29) divided by the magnifier\'s f; a difference of up to ±30 % is reasonable.',
    keselamatan: 'Never point a magnifier at the sun and do not leave it in sunlight (it can start a fire). Use only a little water on the plastic, never directly on the phone, and dry it afterwards.',
  },
} as const satisfies Terjemahan<typeof lessonO41>
