import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO04 } from '../o04-bayang-bayang.js'

const umpanLeksikal =
  'A shadow is where light does not arrive. An image is a picture that light builds, in a mirror, a window, or on a screen. In this course the two words never mean the same thing.'

export const lessonO04En = {
  node: 'opt.O04',
  title: 'Shadows: Deep Dark and Soft Dark',
  judulLatihan: 'Exercise: Drawing the Edges of a Shadow',
  pengait: 'Hold your hand above a table, under a lamp. Its shadow has a part that is deep dark and an edge that is softer.',
  peraga: {
    label: 'Demo: A Lamp That Can Grow',
    pemicu: "The lamp is stretched from the size of a marble to the length of a ruler. What happens to the ball's shadow on the wall?",
    opsiTebakan: [
      { id: 'gelap-tajam', teks: 'It gets darker and sharper' },
      { id: 'pekat-mengecil', teks: 'The deep-dark part shrinks, surrounded by a soft edge that grows' },
      { id: 'tetap', teks: 'No change; a shadow is always the size of the ball' },
      { id: 'hilang', teks: 'The shadow disappears because a big lamp lights everything' },
    ],
    umpanBalikTebakan: {
      'gelap-tajam':
        'That makes sense if a big lamp is pictured as "stronger". But how sharp a shadow is depends on the lamp\'s size: a small lamp gives a sharp edge, a long one gives a soft edge.',
      'pekat-mengecil': 'Right. As the lamp gets longer, the deep-dark part narrows and the soft edge widens.',
      tetap:
        'With a small lamp, the shadow does look like a copy of the ball. But a shadow is not a thing that travels with the ball. It is a place that light does not reach, and that place changes when the lamp changes.',
      hilang:
        'For a lamp much wider than the ball and very close to it, the deep-dark part can indeed vanish. Not here yet: there is still a place that cannot see any of the lamp.',
    },
    labelSlider: 'Lamp length',
    panjangkan: 'Now stretch the lamp with the slider, to at least 10 cm, and watch the wall.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The deep-dark part actually shrinks',
    labelModel: 'Model: the lamp is a straight bar; the brightness of the wall = how much of the lamp can be seen from that point.',
    tantangan: 'Put the ant in three places: where it sees the whole lamp, part of the lamp, and none of it.',
    syaratPanjang: 'The lamp must be at least 10 cm long for this challenge.',
    labelSemut: 'Ant',
    naik: 'Move the ant up 1 cm',
    turun: 'Move the ant down 1 cm',
    judulInset: 'What the ant sees',
    daerah: {
      utuh: 'the whole lamp',
      sebagian: 'part of the lamp',
      tidak: 'none of it',
    },
    semutMelihat: 'The ant sees',
    sudahDicoba: 'Tried so far:',
    labelLampu: 'lamp',
    labelBola: 'ball',
    labelDinding: 'wall',
    ringkasan: {
      lampu: 'Lamp length',
      semut: 'Ant at',
    },
    diag: {
      prompt:
        'A 6 cm LED bar lamp and a box 12 cm tall are centred on the same line. The box is 30 cm from the lamp, and the screen is 60 cm from the lamp. Place the two rays that mark the edges of the deep-dark part on the screen.',
      label: 'Diagram: bar lamp, box and screen (side view)',
      aturan: {
        'atas-atas': 'top of lamp → top of box',
        'bawah-bawah': 'bottom of lamp → bottom of box',
        'atas-bawah': 'top of lamp → bottom of box',
        'bawah-atas': 'bottom of lamp → top of box',
      },
      palet: 'Ray palette (place two):',
      periksa: 'Check',
      pesanBenar:
        'Correct! Those two rays mark the deep-dark part. The engine has added the two crossing rays (grey) that mark the soft edge. The screen is now shaded, with a 1 cm grid.',
      umpanBalik: {
        bersilang:
          'These crossing rays do mark an edge, but the outer edge of the soft part. Beyond this line, the ant sees the whole lamp. For the deep-dark part, look for the line where the lamp has just become completely covered.',
        satu: 'The dark part has two edges, top and bottom. One ray marks only one of them.',
        kosong: 'Place some rays from the palette first.',
      },
      labelLampu: 'lamp',
      labelKotak: 'box',
      labelLayar: 'screen',
    },
  },
  sesudahPeraga: [
    'From where the ant stands, the story is simple. In the deep-dark part, the ball covers the whole lamp, so no light arrives. This part is called the umbra. In the soft edge, the ball covers only part of the lamp, so some light still comes through. This part is called the penumbra. A marble-sized lamp has almost no "part" to cover, so its shadow is sharp.',
    'So a shadow is not a thing, and it is not a copy of the ball stuck to the wall. A shadow is a place that light does not reach. Its edges can be found with rays that graze the edge of the ball from the ends of the lamp.',
    "A solar eclipse works exactly like this. People in the Moon's umbra see the Sun fully covered; people in its penumbra see it partly covered.",
    'One note on words: a shadow (a dark place) is not an image, the picture of an object you see in a mirror or a lens. The two get mixed up, yet they mean almost opposite things.',
  ],
  description: 'Guess first, stretch the lamp, then take the ant to places that see the whole lamp, part of it, and none of it.',
  latihan: [
    { kind: 'khusus', id: 'diag-tepi', judul: 'Edge Rays of the Deep-Dark Part' },
    {
      kind: 'num-satuan',
      id: 'num-lebar-umbra',
      judul: 'Width of the Deep-Dark Part',
      prompt: 'From your diagram, how wide is the deep-dark part on the screen?',
      soal: {
        nilai: 18,
        satuan: 'cm',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 12,
            miskonsepsi: 'mis.bayang-seukuran-benda',
            pesan: 'That is the height of the box. The deep-dark part on the screen is wider than the box, because the edge rays spread out after passing it.',
          },
          { nilai: 30, miskonsepsi: 'mis.umbra-penumbra-tertukar', pesan: 'That is the whole shadow, including the soft edge. The question asks only for the deep-dark part.' },
          { nilai: 6, miskonsepsi: 'mis.bayang-seukuran-sumber', pesan: 'That is the length of the lamp.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-dua-lampu',
      judul: 'Two Lamps',
      prompt: 'Two small lamps hang from the ceiling, a little apart. A ball hangs below them. What appears on the floor?',
      opsi: [
        {
          id: 'satu-gelap',
          teks: 'One shadow, twice as dark',
          benar: false,
          miskonsepsi: 'mis.dua-sumber-satu-bayang',
          umpanBalik:
            'That makes sense if the ball is thought to "make" the shadow, with more lamps making it darker. Use the ant\'s way: from each point on the floor, how many lamps can still be seen?',
        },
        { id: 'dua-tumpang', teks: 'Two shadows that partly overlap: the overlap is deep dark, the rest is soft', benar: true },
        {
          id: 'tidak-ada',
          teks: "No shadow, because each lamp lights up the other lamp's shadow",
          benar: false,
          umpanBalik: 'Half right: places blocked from only one lamp are still lit by the other, so they are only soft. But where both are blocked, there is no light at all.',
        },
        {
          id: 'dua-pekat',
          teks: 'Two separate shadows, both deep dark',
          benar: false,
          miskonsepsi: 'mis.bayang-sebagai-benda',
          umpanBalik: "Each lamp's shadow is still lit by the other lamp, so it is not deep dark, except where the two overlap.",
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-kata',
      judul: 'The Right Word',
      prompt: 'Which of these is a shadow (a place light does not reach) rather than an image (a picture formed by light)?',
      opsi: [
        { id: 'a', teks: 'Your face in the bathroom mirror', benar: false, miskonsepsi: 'mis.bayangan-bayang-bayang', umpanBalik: umpanLeksikal },
        { id: 'b', teks: 'The picture on a cinema screen', benar: false, miskonsepsi: 'mis.bayangan-bayang-bayang', umpanBalik: umpanLeksikal },
        { id: 'c', teks: 'The dark patch under a parked car at noon', benar: true },
        { id: 'd', teks: 'Your reflection in a shop window', benar: false, miskonsepsi: 'mis.bayangan-bayang-bayang', umpanBalik: umpanLeksikal },
      ],
    },
  ],
  explanation:
    'A shadow is a place that light does not reach. From the umbra, the light source is completely covered; from the penumbra, only partly. The edges of the umbra are found with rays from the top of the source to the top edge of the object and from the bottom to the bottom edge; the outer edges of the penumbra with the two crossing rays. The bigger the source, the narrower the umbra and the wider the penumbra, so the edge of the shadow gets softer.',
  eksperimenRumah: {
    langkah:
      "Hold your hand 10 cm above a table, once under a phone torch (a small lamp) and once under a long fluorescent or LED tube. Guess first: under which lamp is the shadow's edge sharper? Then slowly raise your hand higher. What happens to the deep-dark part? Eclipse bonus: a small plastic ball, a torch and a wall.",
    keselamatan: 'Do not stare at the lamp or the Sun. If you want to watch a real eclipse, use the method in lesson #7, not ordinary sunglasses.',
  },
} as const satisfies Terjemahan<typeof lessonO04>
