import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO16 } from '../o16-cermin-lengkung.js'

export const lessonO16En = {
  node: 'opt.O16',
  title: 'Curved Mirrors',
  judulLatihan: 'Exercise: Special Rays of a Concave Mirror',
  pengait: 'A tablespoon has two shiny sides. Your face does not look the same in the inside and the outside.',
  peraga: {
    label: 'Demo: A Parallel Beam onto a Concave Mirror',
    pemicu: 'In #28 a concave lens spread a parallel beam. A parallel beam that hits a concave mirror will…',
    opsiTebakan: [
      { id: 'menyebar', teks: 'spread too, like a concave lens' },
      { id: 'kumpul-depan', teks: 'gather at one point in front of the mirror' },
      { id: 'kumpul-belakang', teks: 'gather at one point behind the mirror' },
      { id: 'sejajar', teks: 'bounce back still parallel, like a flat mirror' },
    ],
    umpanBalikTebakan: {
      menyebar: 'The same word is tempting. But a mirror reflects rather than refracts; watch where the reflected rays go.',
      'kumpul-depan': 'Yes. The opposite of a concave lens. Notice where that point sits relative to C.',
      'kumpul-belakang': 'Light does not pass through a mirror; it all turns back to the left. The meeting point must be on the side the light came from.',
      sejajar: 'At each point a curved mirror faces a slightly different way, so its normal differs. Parallel rays are no longer reflected parallel.',
    },
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'It turns out the beam gathers in front of the mirror',
    labelGambar: 'Concave mirror, axis, points C and F, and rays',
    labelR: 'Radius of curvature R',
    labelC: 'C',
    labelF: 'F',
    penggaris: 'R = {R} cm, f = {f} cm',
    normalKeC: 'The normal at any point points to C: it is a radius of the mirror\'s circle.',
    tahap2: 'Now put a candle in front of the mirror. Move the candle: does F move too?',
    labelLilin: 'Candle position',
    lilinDekat: 'near',
    lilinJauh: 'far',
    labelPilihSinar: 'Pick one ray from the flame tip (where it hits the mirror)',
    tantangan: 'Find the rays whose reflection you can predict without calculating.',
    sinarBiasa: 'An ordinary ray: it obeys the law of reflection, but its direction has to be worked out.',
    namaSinar: {
      sejajar: 'parallel to the axis → reflected through F',
      fokus: 'through F → reflected parallel',
      pusat: 'through C → reflected straight back on itself',
      puncak: 'to the vertex of the mirror → reflected symmetrically about the axis (bonus)',
    },
    ditemukan: 'Special rays found:',
    lilinDicoba: 'Candle positions tried:',
    ringkasan: {
      R: 'R',
      terpilih: 'Chosen ray:',
    },
    khusus: {
      'diag-cekung': {
        prompt: 'Concave mirror, f = 10 cm. An arrow 30 cm in front of the mirror. Place two special rays from the arrow tip.',
        umpanBalik: {
          'mis.sinar-C-tak-dipantulkan': 'A mirror passes no light on. A ray through C meets the mirror head-on, so it is reflected back along its own path.',
          'mis.cekung-cermin-seperti-lensa': 'That is the convex-mirror rule. A concave mirror reflects a parallel ray through F in front of it.',
        },
      },
    },
  },
  sesudahPeraga: [
    'A concave mirror gathers a parallel beam to a single point in front of it: the focal point F. A concave lens (glass in air) does the opposite and spreads it. Same word, opposite job. What decides is not the word "concave" but what happens to the light. F always sits halfway between the mirror and the centre of curvature C, the centre of the circle the mirror is a slice of: f = R/2. As with a lens, F belongs to the mirror; moving the candle does not move it.',
    'The special rays look familiar too: a ray parallel to the axis reflects through F, and a ray through F reflects parallel. The third is new: a ray through C hits the mirror head-on, exactly along the normal, so it is reflected straight back along its own path. It does not pass through. And remember #25: these three rays are chosen because they are easy, not because they are the only ones.',
  ],
  description: 'Guess first, change the mirror\'s radius, then place a candle and find the rays whose reflections can be predicted.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-pantul',
      judul: 'In and Out',
      prompt: 'Match each ray arriving at a concave mirror with how it is reflected.',
      golongan: [
        { id: 'lewat-F', teks: 'reflected through F' },
        { id: 'sejajar', teks: 'reflected parallel to the axis' },
        { id: 'balik', teks: 'reflected straight back on itself' },
        { id: 'menembus', teks: 'passes straight through' },
        { id: 'seolah-F', teks: 'spreads as if from F behind the mirror' },
      ],
      butir: [
        {
          id: 'datang-sejajar',
          teks: 'arrives parallel to the axis',
          kunci: 'lewat-F',
          umpanBalik: {
            'seolah-F': 'That is what a concave lens does, and a convex mirror (#33). A concave mirror gathers.',
            menembus: 'A mirror passes no light on; every ray is reflected back to the side it came from.',
          },
        },
        {
          id: 'datang-F',
          teks: 'arrives through F',
          kunci: 'sejajar',
          umpanBalik: {
            'seolah-F': 'That is what a concave lens does, and a convex mirror (#33). A concave mirror gathers.',
            menembus: 'A mirror passes no light on; every ray is reflected back to the side it came from.',
          },
        },
        {
          id: 'datang-C',
          teks: 'arrives through C',
          kunci: 'balik',
          umpanBalik: {
            menembus: 'A mirror passes no light on. A ray through C meets the mirror head-on, so it is reflected back along its own path.',
            'seolah-F': 'That is what a concave lens does, and a convex mirror (#33). A concave mirror gathers.',
          },
        },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-f-dari-R',
      judul: 'The Focus of a Pot Lid',
      prompt: 'The shiny inside of a pot lid is a concave mirror with a radius of curvature of 40 cm. How far from the mirror is its focal point?',
      soal: {
        nilai: 20,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 40, toleransiRelatif: 0.001, miskonsepsi: 'mis.f-sama-dengan-R', pesan: 'That is the distance to C. The focal point is halfway between the mirror and C.' },
          { nilai: 80, toleransiRelatif: 0.001, miskonsepsi: 'mis.f-dua-kali-R', pesan: 'The other way round: F is closer to the mirror than C, not further.' },
        ],
      },
    },
    { kind: 'khusus', id: 'diag-cekung', judul: 'Concave Mirror Ray Diagram' },
    {
      kind: 'pg',
      id: 'pg-sisi-luar',
      judul: 'The Outside of the Spoon',
      prompt: 'A parallel beam hits the outside of a spoon (a convex mirror). The reflected beam…',
      opsi: [
        {
          id: 'kumpul',
          teks: 'gathers at one point in front of the spoon',
          benar: false,
          miskonsepsi: 'mis.cembung-mengumpulkan',
          umpanBalik: 'That is the inside. The outside curves the other way, so its normals fan out and the reflected beam spreads too.',
        },
        { id: 'sebar', teks: 'spreads, as if coming from one point behind the spoon', benar: true },
        {
          id: 'sejajar',
          teks: 'is reflected still parallel',
          benar: false,
          miskonsepsi: 'mis.cermin-lengkung-seperti-datar',
          umpanBalik: 'At each point a curved mirror faces a slightly different way, so its normal differs. Parallel rays are no longer reflected parallel.',
        },
        {
          id: 'tembus',
          teks: 'passes through the spoon',
          benar: false,
          miskonsepsi: 'mis.cermin-meneruskan',
          umpanBalik: 'A metal spoon passes no light on; whatever is not absorbed is reflected back to the side it came from.',
        },
      ],
    },
  ],
  explanation:
    'A concave mirror gathers a parallel beam at F, halfway between the mirror and C: f = R/2. Its three special rays: parallel to the axis → through F; through F → parallel; through C → straight back, because the line through C is the mirror\'s normal. A convex mirror does the opposite: a parallel beam spreads as if from F behind the mirror.',
  eksperimenRumah: {
    langkah:
      'Take a shiny metal tablespoon (a serving spoon is better). Guess first: is your face in the inside of the spoon, at arm\'s length, upright or upside down? Look. Repeat for the outside. Then slowly bring the inside towards your eye until the image suddenly blurs and then turns upright and large. Estimate how far the spoon is when the image changes; for an ordinary spoon 1–6 cm is reasonable, because its radius of curvature is only a few cm.',
    keselamatan: 'Never bring the tip of the spoon close to your eyeball. Never use a spoon to reflect sunlight into anyone\'s eyes.',
  },
} as const satisfies Terjemahan<typeof lessonO16>
