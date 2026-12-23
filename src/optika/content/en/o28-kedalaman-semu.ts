import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO28 } from '../o28-kedalaman-semu.js'

export const lessonO28En = {
  node: 'opt.O28',
  title: 'Apparent Depth',
  judulLatihan: 'Exercise: How Deep Is It Really?',
  pengait: 'You stand at the edge of a pool looking at the tiles on its floor. How deep is it?',
  peraga: {
    label: 'Demo: The Bucket and the Eye',
    pemicu: 'Your eye is directly above, looking straight down. A coin at the bottom of a bucket 40 cm deep seems to be…',
    opsiTebakan: [
      { id: 'kurang', teks: 'Less than 40 cm below the surface' },
      { id: 'tepat', teks: 'Exactly 40 cm; looking straight down, nothing bends' },
      { id: 'lebih', teks: 'More than 40 cm' },
      { id: 'permukaan', teks: 'At the water surface' },
    ],
    umpanBalikTebakan: {
      kurang: 'Right. The coin seems to be about 30 cm below the surface.',
      tepat: 'Sensible after the lesson on bending: a ray right along the normal does not bend. But your eye does not receive one ray. It receives a narrow, slightly slanted bundle, and those rays do bend. The coin seems to be about 30 cm down.',
      lebih: 'Water does not make things deeper. The rays entering your eye, traced back, meet above the coin, not below it: about 30 cm down.',
      permukaan: 'The coin does seem raised, but not all the way to the surface. The traced-back rays meet about 30 cm below the surface.',
    },
    labelMata: 'Eye position',
    belumTebak: 'Guess first, then look.',
    tombolLihat: 'Look from above',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The coin looks shallower',
    labelModel: 'Model: two rays to the edges of the pupil are drawn; the pupil is enlarged so the two can be told apart.',
    labelKoin: 'coin',
    labelBayangan: 'image',
    tampak: 'The coin seems to be',
    diBawah: 'below the surface',
    sebenarnya: 'really 40 cm',
    tantangan: 'Challenge: find the eye position that makes the coin look shallowest.',
    syaratSelesai: 'Move the eye to a very slanted view (at least 60° from straight down).',
  },
  sesudahPeraga: [
    'Even looking straight down, the coin looks higher. Your eye does not receive one ray but a narrow, slightly spreading bundle, and the rays at the edges of that bundle bend away from the normal as they leave the water. Traced backwards, they seem to come from a higher point. That is a virtual image of the coin, the same kind as the image in a flat mirror: no light actually comes from there.',
    'For a nearly straight-down view, apparent depth = real depth divided by n. For water, that is about three quarters. If you look at a slant, the pool looks shallower still, and the simple rule stops working. This is why a pool that looks waist-deep can turn out to be chest-deep. Before jumping into water you do not know, do not trust your eyes.',
  ],
  description: 'Guess first, look from above, then move your eye to the side.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-kolam',
      judul: 'Apparent Depth',
      prompt: 'A swimming pool 2.0 m deep is filled with water (n = 1.33). Seen almost straight down, how deep does it look?',
      placeholder: 'e.g. 1.2 m',
      soal: {
        nilai: 1.504,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 2.66,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.air-memperdalam',
            pesan: 'Your answer is deeper than the pool. In the demo the coin rose, it did not sink. Divide by n, do not multiply.',
          },
          { nilai: 2.0, toleransiRelatif: 0.01, miskonsepsi: 'mis.tegak-tak-ada-efek', pesan: 'That is the real depth. The question asks for how deep it looks.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-ikan',
      judul: 'The Other Way Round',
      prompt: 'A fish in a tank appears 0.60 m below the surface, seen straight from above. How deep is it really? (n water = 1.33)',
      placeholder: 'e.g. 1.2 m',
      soal: {
        nilai: 0.798,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 0.451,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.air-memperdalam',
            pesan: 'You divided again. The fish is really deeper than it looks, so the answer must be more than 0.60 m.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-miring',
      judul: 'When Does the Rule Hold?',
      prompt: 'A child stands at the edge of a pool and looks at the far end, at a very slanted angle. The depth it seems to have there is…',
      opsi: [
        {
          id: 'h-per-n',
          teks: 'Equal to h/n, as usual',
          benar: false,
          miskonsepsi: 'mis.rumus-berlaku-semua-sudut',
          umpanBalik: 'h/n only holds for a nearly straight-down view. In the demo, moving the eye sideways made the coin rise even higher.',
        },
        { id: 'lebih-dangkal', teks: 'Even shallower than h/n', benar: true },
        {
          id: 'sebenarnya',
          teks: 'Equal to the real depth',
          benar: false,
          umpanBalik: 'A slanted view makes the light bend more at the surface, not less. In the demo, the coin looked shallower and shallower.',
        },
        {
          id: 'lebih-dalam',
          teks: 'Deeper than it really is',
          benar: false,
          miskonsepsi: 'mis.air-memperdalam',
          umpanBalik: 'Water never makes the bottom look deeper. In the demo, every eye position made the coin look raised.',
        },
      ],
    },
  ],
  explanation:
    'Something under water is seen at its virtual image: the point where the rays leaving the water, traced back, meet. Because the rays bend away from the normal as they leave, that image is higher than the object. For a nearly straight-down view, apparent depth = real depth / n (water: about three quarters); for a slanted view the bottom looks shallower still and the rule no longer holds. Water is always deeper than it looks.',
  eksperimenRumah: {
    langkah:
      'You need: a bucket or basin, a coin, a ruler, water, and a chopstick or skewer. Looking from above, without peering into the water from the side, lower the tip of the chopstick outside the bucket until it is level with where the coin seems to be, then measure. Then measure the real water depth. Compare: real divided by apparent is usually 1.15–1.45. If yours is outside that, were you looking straight down from above? From the side the ratio changes. That is not a mistake; it is the third exercise.',
    keselamatan: 'No special risks. Remember the message of this lesson: pools and rivers are always deeper than they look.',
  },
} as const satisfies Terjemahan<typeof lessonO28>
