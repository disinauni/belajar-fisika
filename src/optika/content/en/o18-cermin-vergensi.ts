import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO18 } from '../o18-cermin-vergensi.js'

export const lessonO18En = {
  node: 'opt.O18',
  title: 'Concave and Convex Mirrors',
  judulLatihan: 'Exercise: The Vergence Equation for Mirrors',
  pengait: "A motorbike's wing mirror shows almost the whole road behind you in a mirror the size of your palm.",
  peraga: {
    label: 'Demo: Wing Mirror and Headlamp',
    pemicu: 'In a convex wing mirror, a car 6 m behind you looks small. The image of that car is actually…',
    opsiTebakan: [
      { id: 'jauh', teks: 'far behind the mirror, further than 6 m, because it looks small' },
      { id: 'permukaan', teks: 'right on the surface of the mirror' },
      { id: 'dekat', teks: "behind the mirror, very close: less than an arm's length from it" },
      { id: 'depan', teks: 'in front of the mirror, between the mirror and your eye' },
    ],
    umpanBalikTebakan: {
      jauh: 'The brain does read "small" as "far". But trace the reflected rays back: where do they meet?',
      permukaan: 'As with a flat mirror (#12), the image is behind the surface, not on it. Look at where the extensions meet.',
      dekat: 'Yes. The image is much closer than in a flat mirror, and also much smaller.',
      depan: 'For that the reflected rays would have to really meet in front of the mirror. Rays from a convex mirror always spread.',
    },
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'It turns out the image is very close behind the mirror',
    labelGambar: 'Mirror, object in front of it, reflected rays, and image',
    labelJarakMobil: 'Distance of the car from the mirror',
    labelPosisiBenda: 'Distance of the object from the mirror',
    labelBalik: 'Turn the mirror over: concave side (R = 40 cm)',
    skalaDepan: 'in front (log scale)',
    skalaBelakang: 'behind the mirror (cm)',
    mobil: 'car',
    bayangan: 'image',
    benda: 'object',
    labelF: 'F',
    labelC: 'C',
    judulVergensi: 'Vergence meter (P = 2/R)',
    barisCermin: 'mirror',
    insetJudul: 'What the eye sees (0.5 m from the mirror)',
    insetSpion: 'wing mirror',
    insetDatar: 'flat mirror',
    tampakSeperti: 'In the wing mirror the car looks as if it were about {d} m away.',
    bayanganDi: 'Image {x} cm behind the mirror, {m} times the height of the car.',
    tidakLewatF: 'Drag the car as far as you like: its image never passes F (60 cm), and V′ is always negative.',
    langkahBalik: 'Now turn the mirror over to its concave side.',
    tantangan: 'Headlamp: place the bulb so its beam leaves parallel, straight down the road.',
    tercapai: 'A parallel beam: V′ = 0, the V′ bar vanishes.',
    langkahBebas: 'Also try an object inside F (a make-up mirror), between F and C, and beyond C.',
    sifat: {
      sejajar: 'no image: the beam leaves parallel',
      nyata: 'real, upside down, in front of the mirror',
      maya: 'virtual, upright, behind the mirror',
    },
    ringkasan: {
      mobil: 'Car',
      benda: 'Object',
    },
    khusus: {
      'diag-cembung': {
        prompt: 'Convex mirror f = −15 cm. An object 30 cm in front of it. Place two rays, mark extensions, choose the image\'s position and nature.',
        umpanBalik: {
          'aturan-tak-sah': 'Match again: a convex mirror spreads a parallel ray as if from F behind the mirror, and a ray heading for C is reflected straight back on itself.',
          'perpanjangan-hilang': 'The reflected rays spread and never meet in front of the mirror. Trace them back with dashed lines; where the extensions meet is the virtual image.',
        },
      },
    },
  },
  sesudahPeraga: [
    "Curved mirrors use the same equation as lenses: V′ = V + P, with the mirror's power P = 2/R, because its focus is at R/2. Concave: P positive. Convex: P negative. There is only one difference: the light turns back. So a positive x′ means the beam converges in front of the mirror: a real image. A negative x′ means the beam seems to come from behind the mirror: virtual.",
    'In a convex wing mirror, a negative V plus a negative P is always negative, so the image is always virtual, upright, smaller, and always less than f behind the mirror. The mirror shows a wide stretch of road in a small space. The price: cars look small, and the brain reads small as far away. Cars in a wing mirror are closer than they appear. A concave mirror can do everything: a bulb at F gives a parallel beam (a headlamp), and an object inside F gives a large upright image (a make-up mirror).',
  ],
  description: 'Guess first, drag a car in front of the wing mirror, then turn the mirror over and place the headlamp bulb.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-cekung-nyata',
      judul: 'Concave Mirror, Real Image',
      prompt: 'A concave mirror with a radius of curvature of 60 cm. An object 50 cm in front of it. Where is the image? Give a signed distance from the mirror (positive = in front of the mirror).',
      soal: {
        nilai: 75,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: -300, toleransiRelatif: 0.01, miskonsepsi: 'mis.f-sama-dengan-R', pesan: "A mirror's power is 2/R, because its focus is halfway, R/2 = 30 cm." },
          { nilai: -75, toleransiRelatif: 0.02, miskonsepsi: 'mis.tanda-x-cermin', pesan: 'V′ is positive: the beam really converges. For a mirror, that happens in front of it, and x′ is written as positive.' },
          { nilai: 18.75, toleransiRelatif: 0.01, miskonsepsi: 'mis.tanda-V', pesan: 'The sign of V is flipped. The beam from the object spreads, so V = 1/(−0.50 m) = −2.0 D.' },
          { nilai: 30, toleransiRelatif: 0.001, miskonsepsi: 'mis.bayangan-selalu-di-F', pesan: 'That is f. The image lands at f only for a very distant object.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-perbesaran-cermin',
      judul: 'Magnification',
      prompt: 'For the mirror and object in the previous question, what is the magnification, m = V/V′? What does it mean?',
      soal: {
        nilai: -1.5,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 1.5, toleransiRelatif: 0.02, miskonsepsi: 'mis.tanda-m', pesan: 'A real image from a concave mirror is upside down, so m is negative.' },
          { nilai: -0.667, toleransiRelatif: 0.02, miskonsepsi: 'mis.m-terbalik', pesan: 'That is V′/V. Magnification is V/V′: −2.0 divided by +1.33.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-spion',
      judul: 'Wing Mirror',
      prompt: 'A convex wing mirror with a radius of curvature of 80 cm. A motorbike 5.0 m behind (in front of the mirror). Where is its image (signed distance; positive = in front of the mirror)?',
      soal: {
        nilai: -37.0,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 43.5, toleransiRelatif: 0.02, miskonsepsi: 'mis.cembung-P-positif', pesan: 'A convex mirror spreads light, so its P is negative: −2.5 D.' },
          { nilai: 37.0, toleransiRelatif: 0.02, miskonsepsi: 'mis.tanda-x-cermin', pesan: 'V′ is negative: the beam spreads, as if from behind the mirror. Virtual, negative x′.' },
          { nilai: -40, toleransiRelatif: 0.001, miskonsepsi: 'mis.bayangan-selalu-di-F', pesan: 'That is f. For a motorbike 5 m away, the image is a little closer to the mirror than f.' },
        ],
      },
    },
    { kind: 'khusus', id: 'diag-cembung', judul: 'Convex Mirror Ray Diagram' },
  ],
  explanation:
    'For a mirror: P = 2/R (concave positive, convex negative), then V′ = V + P and x′ = 1/V′ as for a lens. Positive x′ = real, in front of the mirror; negative x′ = virtual, behind it. Concave mirror R = 60 cm, object 50 cm: V′ = −2.0 + 3.33 = +1.33 D, x′ = +75 cm, m = −1.5. Wing mirror R = 80 cm, motorbike 5.0 m: V′ = −0.20 − 2.5 = −2.70 D, x′ = −37.0 cm.',
  eksperimenRumah: {
    langkah:
      'Use the wing mirror of a parked motorbike or car, or the back of a large spoon, and a flat mirror. Ask someone to stand five paces behind you. Guess first: in the wing mirror do they look further away, the same, or closer? Look at them in the wing mirror, then in the flat mirror from the same spot. Also compare how much of the scene behind you each mirror shows.',
    keselamatan: 'Do this only while the vehicle is parked with the engine off, never on the road and never while riding or driving.',
  },
} as const satisfies Terjemahan<typeof lessonO18>
