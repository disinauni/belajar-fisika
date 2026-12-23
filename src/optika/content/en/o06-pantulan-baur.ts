import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO06 } from '../o06-pantulan-baur.js'

const umpanKasar = 'The surface looks smooth, but under a magnifier its fibres are rough. You cannot see your reflection in it, and that is the giveaway.'
const umpanAspal =
  'If dry asphalt did not reflect at all, you could not see the road in your own headlight at night. Asphalt reflects a little, and spreads it in every direction.'

export const lessonO06En = {
  node: 'opt.O06',
  title: "Why Isn't a Wall a Mirror?",
  judulLatihan: 'Exercise: Mirror-like or Scattered?',
  pengait: 'Aluminium foil fresh off the roll is as shiny as a mirror. Crumple it and open it out again, and it turns dull.',
  peraga: {
    label: 'Demo: Foil You Can Crumple',
    pemicu: "The foil is still smooth. The lamp's light bounces straight into eye A. What does the foil look like to eye B?",
    opsiTebakan: [
      { id: 'lampu-juga', teks: "B also sees the lamp's glint on the foil" },
      { id: 'gelap', teks: 'The foil looks dark to B' },
      { id: 'terang-rata', teks: 'The foil looks evenly bright to B' },
    ],
    umpanBalikTebakan: {
      'lampu-juga': 'Fair, because lit things are usually visible from anywhere. Smooth foil is different: all its light goes one way, to eye A.',
      gelap: 'Right. Smooth foil sends all its light in one direction, to eye A; none of it heads towards B.',
      'terang-rata':
        'The foil is being lit. But "lit" is not the same as "looks bright". For B, what matters is whether any of the foil\'s light heads towards B.',
    },
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The foil actually looks dark to B',
    labelModel:
      'Model: the foil = 40 tiny pieces tilted at random (the more crumpled, the more tilted); each piece reflects like a little mirror. Brightness comes from where all the pieces send their light, not just the 9 rays drawn.',
    labelSlider: 'Foil crumpliness',
    mulus: 'smooth',
    kusut: 'crumpled',
    tombolPerbesar: 'Magnify',
    tombolTutupPerbesar: 'Close the magnifier',
    judulPerbesar: 'Magnifier: a small piece of foil',
    tantangan: "Set the foil's crumpliness until eyes A and B see it equally bright.",
    samaTerang: 'Eyes A and B see the foil equally bright.',
    bukaPerbesar: 'Now open the magnifier: what does each piece of foil do?',
    mataA: 'Eye A',
    mataB: 'Eye B',
    terang: 'brightness',
    kilau: "lamp's glint",
    kusam: 'dull',
    gelapLabel: 'dark',
    lampu: 'distant lamp',
    foil: 'foil',
    ringkasan: {
      kekusutan: 'Crumpliness',
      terangA: 'brightness at eye A',
      terangB: 'brightness at eye B',
    },
  },
  sesudahPeraga: [
    "Smooth foil sends all of its light in one direction. An eye in that direction sees the lamp's glint; any other eye sees dark foil. This is regular (specular) reflection, and it is how a mirror works.",
    'Crumpled foil does not stop reflecting. The magnifier showed that each tiny piece still reflects like a little mirror. It is just that the pieces are tilted in different directions, so their reflections spread out every which way. This is diffuse reflection. Almost everything around you, such as walls, paper, skin and cloth, reflects like this. That is why you can see them from anywhere.',
    'So a wall is not dark because it "doesn\'t reflect". A white wall reflects almost as much light as a mirror. The only difference is where that light goes. A wall is not a mirror because its surface, seen very close up, is rough.',
  ],
  description: 'Guess first, crumple the foil bit by bit, then look at its pieces through the magnifier.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-pantulan',
      judul: 'Regular or Diffuse?',
      prompt: 'Match each surface with the main way it reflects.',
      golongan: [
        { id: 'teratur', teks: 'Regular, mirror-like' },
        { id: 'baur', teks: 'Diffuse, in all directions' },
      ],
      butir: [
        {
          id: 'kaca-malam',
          teks: 'A window at night, seen from inside a lit house',
          kunci: 'teratur',
          umpanBalik: { baur: 'At night, the window shows your face and the room clearly. A clear picture is only possible with regular reflection.' },
        },
        { id: 'hvs', teks: 'Printer paper', kunci: 'baur', umpanBalik: { teratur: umpanKasar } },
        {
          id: 'kolam-tenang',
          teks: 'Still pond water',
          kunci: 'teratur',
          umpanBalik: { baur: 'A still pond reflects trees and sky like a mirror. Only when wind makes ripples does the reflection break up.' },
        },
        { id: 'tembok-cat', teks: 'A painted wall', kunci: 'baur', umpanBalik: { teratur: umpanKasar } },
        {
          id: 'layar-mati',
          teks: 'A phone screen that is off',
          kunci: 'teratur',
          umpanBalik: { baur: 'A switched-off screen shows your face. If there is a picture of your face, it is regular.' },
        },
        { id: 'kaos', teks: 'A cotton T-shirt', kunci: 'baur', umpanBalik: { teratur: umpanKasar } },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-jalan-basah',
      judul: 'A Wet Road at Night',
      prompt: "At night after rain, oncoming headlights dazzle motorcyclists because of their glare on the wet road. Why doesn't dry asphalt dazzle like that?",
      opsi: [
        {
          id: 'air-bersinar',
          teks: 'Rainwater gives out its own light',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik: "A wet road does seem to glow, but only when there are lights. The water is just passing on the headlights' light.",
        },
        { id: 'licin', teks: 'The water layer makes the surface smooth, so the reflection is regular and heads towards the rider; dry asphalt is rough, so its reflection is diffuse', benar: true },
        { id: 'serap', teks: 'Dry asphalt absorbs all the light', benar: false, miskonsepsi: 'mis.baur-sama-dengan-serap', umpanBalik: umpanAspal },
        { id: 'tidak-pantul', teks: 'Dry asphalt does not reflect light at all', benar: false, miskonsepsi: 'mis.hanya-cermin-memantul', umpanBalik: umpanAspal },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-tembok-cermin',
      judul: 'White Wall or Mirror?',
      prompt: 'Which reflects more light: a white wall or a mirror?',
      opsi: [
        {
          id: 'cermin',
          teks: 'The mirror, because the wall does not reflect',
          benar: false,
          miskonsepsi: 'mis.hanya-cermin-memantul',
          umpanBalik:
            'A mirror does feel "more reflective" because its glint is sharp. But a white wall also reflects most of the light that hits it. If it did not, a white wall would look grey.',
        },
        { id: 'hampir-sama', teks: 'Roughly the same amount; the difference is where the reflected light goes', benar: true },
        {
          id: 'tembok',
          teks: 'The wall, because it looks bright from everywhere',
          benar: false,
          umpanBalik: 'It is true the wall looks bright from everywhere, but that is because its reflection is spread out, not because there is more of it. The amounts are about the same.',
        },
      ],
    },
  ],
  explanation:
    'A smooth surface sends all of its reflected light in one direction (regular reflection), so it glints from one place and looks dark from others; mirrors, glass and still water work this way. A rough surface is made of tiny pieces tilted every which way; each piece still reflects like a little mirror, but together they spread the light in all directions (diffuse reflection). That is why walls, paper and cloth can be seen from anywhere, even though a white wall reflects almost as much light as a mirror.',
  eksperimenRumah: {
    langkah:
      "Take two pieces of kitchen foil. Leave one smooth; crumple the other and open it out again. Lay both on a table under a phone torch in a half-dark room. Guess first: as you move your head left and right, which foil's brightness keeps changing? Then try it.",
    keselamatan: "Do not aim the glint of the torch into anyone's eyes.",
  },
} as const satisfies Terjemahan<typeof lessonO06>
