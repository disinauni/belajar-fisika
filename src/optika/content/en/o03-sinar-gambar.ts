import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO03 } from '../o03-sinar-gambar.js'

const umpanBerhingga =
  'The question is a bit of a trap, because "how many" assumes rays can be counted like marbles. A ray is a drawn line. Between any two lines there is always another line that could be drawn too.'
const umpanSinarCukup =
  'This one is actually a model example for rays: just draw straight lines from the source past the edge of the object or gap. The case that fails involves extremely thin layers or gaps.'

export const lessonO03En = {
  node: 'opt.O03',
  title: 'A Ray Is a Drawing, Not a Thing',
  judulLatihan: 'Exercise: When Is a Line Good Enough?',
  pengait: 'In textbooks, a lamp is often drawn with three or four straight lines coming out of it, like the spines of a hedgehog.',
  peraga: {
    label: 'Demo: How Many Lines Does a Lamp Need?',
    pemicu: 'This lamp is drawn with 3 lines, and the ant is standing between two of them. Is the ant getting light from the lamp?',
    opsiTebakan: [
      { id: 'tidak', teks: 'No, the light only travels along those lines' },
      { id: 'ya', teks: 'Yes, the lines are just examples; light leaves in every direction' },
      { id: 'sebagian', teks: 'A little, because light leaks sideways from the nearest line' },
    ],
    umpanBalikTebakan: {
      tidak:
        'If you read the drawing literally, your answer makes sense. But look at the wall: it was evenly lit from the start, not just at three dots. It is the three-line drawing that is incomplete, not the light.',
      ya: "Right. The ant shines: the lamp's light reaches it along lines that were not drawn.",
      sebagian: 'The lines in the drawing do not leak. The light between two lines comes straight from the lamp, along other lines that were not drawn.',
    },
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The ant actually gets full light',
    labelModel: 'Model: the lamp is treated as a point. The brightness of the wall comes from the geometry, not from how many lines are drawn.',
    labelSlider: 'Lines drawn',
    garisDigambar: 'lines drawn',
    cahayaDinding: 'light on the wall: same',
    tantangan: "Find one spot on the wall that the lamp's light does not reach, and move the ant there.",
    labelSemut: 'Ant',
    naik: 'Move the ant up 1 cm',
    turun: 'Move the ant down 1 cm',
    semutDi: 'Ant at height',
    kenaCahaya: "getting the lamp's light",
    tidakKena: "not getting the lamp's light",
    sudahGelap: "The ant is now in a place the lamp's light does not reach.",
    cobaSlider: 'Move the number of lines too, and watch the wall.',
    labelLampu: 'lamp',
    labelBalok: 'block',
    labelDinding: 'wall',
  },
  sesudahPeraga: [
    "The wall was evenly lit whether the lamp was drawn with 3 lines or 3000. So the lines were never the light itself. They are only a way of drawing light. A straight line with a direction like that is called a ray. Light leaves a lamp in every direction, in endlessly many of them. We choose just a few to draw: the ones that answer our question. To find the edge of the block's shadow, the useful rays are the ones that just graze the block's edge.",
    'A ray is not a thing you can see from the side, either. A laser beam in clean air is almost invisible. In smoke or dust, tiny particles bounce some of the light towards your eye, and only then does its path become visible.',
    'Remember this ant. Later, with lenses, we will often draw only two or three rays. The light we do not draw is still there.',
  ],
  description: 'Guess first, raise the number of lines into the thousands, then find a spot on the wall that gets no light.',
  latihan: [
    {
      kind: 'pg',
      id: 'pg-model-gagal',
      judul: 'When Does the Ray Model Fail?',
      prompt: 'Which of these can NOT be explained well by drawing rays (straight lines with no width)?',
      opsi: [
        { id: 'tiang', teks: 'The shadow of a flagpole on a school field', benar: false, umpanBalik: umpanSinarCukup },
        { id: 'genteng', teks: 'A bright patch on the floor from a gap in the roof tiles', benar: false, umpanBalik: umpanSinarCukup },
        { id: 'senter', teks: 'The bright circle of a torch on a wall', benar: false, umpanBalik: umpanSinarCukup },
        { id: 'gelembung', teks: 'The thin rainbow colours on a soap bubble', benar: true },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-asap',
      judul: 'A Beam in Smoke',
      prompt: 'In a room with mosquito-coil smoke, a torch beam shows up as a bright line. In clean air it does not. Why?',
      opsi: [
        {
          id: 'kuat',
          teks: 'The smoke makes the light stronger',
          benar: false,
          miskonsepsi: 'mis.medium-menambah-cahaya',
          umpanBalik: 'If smoke added light, the spot on the wall would get brighter. In fact it gets slightly dimmer, because some light is bounced sideways.',
        },
        { id: 'hambur', teks: 'Smoke particles bounce some light towards your eye; in clean air almost nothing sends it your way', benar: true },
        {
          id: 'benda',
          teks: 'A ray is a thing you can see from the side; smoke just makes it clearer',
          benar: false,
          miskonsepsi: 'mis.sinar-benda',
          umpanBalik: 'If a ray could be seen from the side by itself, the beam in clean air would be visible too. To see anything, light has to enter your eye.',
        },
        {
          id: 'lambat',
          teks: 'Smoke slows the light down so you have time to see it',
          benar: false,
          miskonsepsi: 'mis.cahaya-terlalu-cepat',
          umpanBalik: 'Smoke does not slow light down enough to matter. What changes is the direction of some of the light.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-berapa-sinar',
      judul: 'How Many Rays?',
      prompt: 'How many rays come out of one light bulb?',
      opsi: [
        { id: 'tiga', teks: '3 or 4, like in the book', benar: false, miskonsepsi: 'mis.sinar-berhingga', umpanBalik: umpanBerhingga },
        { id: 'seribu', teks: 'About a thousand', benar: false, miskonsepsi: 'mis.sinar-berhingga', umpanBalik: umpanBerhingga },
        { id: 'sejuta', teks: 'About a million', benar: false, miskonsepsi: 'mis.sinar-berhingga', umpanBalik: umpanBerhingga },
        { id: 'tak-terhingga', teks: 'Endlessly many: a ray is a line we choose to draw, not a piece of light', benar: true },
      ],
    },
  ],
  explanation:
    "A ray is a straight line with a direction that we draw to stand for the path of light. Light from one lamp leaves in every direction, so there are endlessly many rays we could draw; we pick only the ones that answer our question, such as the rays that graze the edge of an object. The model is very useful for shadows, gaps and mirrors, but it fails for extremely thin things such as the colours of a soap bubble. A beam can be seen from the side only when smoke or dust particles bounce some of its light into your eye.",
  eksperimenRumah: {
    langkah:
      'In a dark room, shine your phone torch at a wall. Look from the side: can you see the beam? Then pat a pillow near the beam, or spray a mist of water across it with a plant or ironing sprayer. What happens?',
    keselamatan: 'Do not burn anything to make smoke. Do not use a laser pointer; a phone torch is enough.',
  },
} as const satisfies Terjemahan<typeof lessonO03>
