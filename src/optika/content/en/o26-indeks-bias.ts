import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO26 } from '../o26-indeks-bias.js'

export const lessonO26En = {
  node: 'opt.O26',
  title: "The Number That Stays Put: Snell's Circle",
  judulLatihan: 'Exercise: Reading the Refractive Index',
  pengait: "Change the laser's angle and the bent angle changes too. Is anything staying the same?",
  peraga: {
    label: 'Demo: A Circle at the Point of Incidence',
    pemicu: 'As the angle of incidence goes up from 20° to 70°, the refracted angle goes up too. What about the ratio a : b (length a divided by length b)?',
    opsiTebakan: [
      { id: 'membesar', teks: 'It goes up too' },
      { id: 'mengecil', teks: 'It goes down' },
      { id: 'tetap', teks: 'It stays the same' },
      { id: 'jari-jari', teks: "It depends on the circle's radius" },
    ],
    umpanBalikTebakan: {
      membesar: 'A natural guess: both angles clearly change, so everything seems to change. But look at a : b in the table: it holds at 1.33.',
      mengecil: 'a and b change at different rates around the circle, but their ratio does not shift. Record a few angles and see for yourself.',
      tetap: 'Right. a : b holds at about 1.33, whatever the angle.',
      'jari-jari': 'Try changing the radius: a and b grow or shrink together, but a : b does not change.',
    },
    labelSudut: 'Angle of incidence',
    belumTebak: 'Guess first, then turn the laser.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'a : b does not change',
    labelModel: 'Model: lengths a and b are in on-screen cm; material Q stays secret for now.',
    labelAtas: 'air',
    labelBawah: 'material Q',
    labelNormal: 'normal',
    tombolCatat: 'Record',
    judulTabel: 'Your records',
    kolomSudut: 'angle of incidence',
    labelJari: 'Circle radius',
    tantangan: 'Challenge: record 4 angles of incidence that are well apart (at least 15° between them).',
    kemajuan: 'Well-separated angles recorded:',
    dari: 'of',
    judulPlot: 'a against b',
    labelKemiringan: 'slope of the line',
    belumAdaCatatan: 'Nothing recorded yet.',
  },
  sesudahPeraga: [
    'The angles changed and the lengths changed, but a divided by b stayed at about 1.33. A number that stays put is exactly what physicists look for: it belongs to the pair air and material Q, not to the laser and not to the angle. It is called the refractive index of Q (relative to air), written n. Material Q is water: n for water is 1.33. Glass is about 1.50, diamond 2.42. Because n is one length divided by another, the units cancel: n has no unit.',
    "Also remember that n is not density. Cooking oil floats on water because it is lighter, yet its n is 1.47, larger than water's. A lighter material can still bend light more strongly. The straight line on the graph says the same thing another way: its slope is n.",
  ],
  description: 'Guess first, turn the laser, record a and b for several angles, then change the radius of the circle.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-baca-n',
      judul: 'Reading n from the Circle',
      prompt: 'On a Snell circle of radius 10 cm, a laser from air into material X gives a = 6.0 cm and b = 4.0 cm. What is the refractive index of X?',
      placeholder: 'e.g. 1.2',
      soal: {
        nilai: 1.5,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 0.6667,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.rasio-terbalik',
            pesan: 'You divided b by a. n is the air distance over the material distance, so a material that bends light towards the normal has n greater than 1.',
          },
          { nilai: 2, toleransiRelatif: 0.01, miskonsepsi: 'mis.rasio-selisih', pesan: 'n is a ratio (divide), not a difference.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-kemiringan',
      judul: 'n from Data',
      prompt: 'A student measures three pairs (a, b) for material Y: (3.0, 2.04), (5.0, 3.40), (7.0, 4.76), all in cm. What is the refractive index of Y? Give two decimal places.',
      placeholder: 'e.g. 1.25',
      soal: {
        nilai: 1.47,
        satuan: '',
        toleransiRelatif: 0.015,
        angkaPentingMin: 3,
        jebakan: [
          {
            nilai: 0.68,
            toleransiRelatif: 0.015,
            miskonsepsi: 'mis.rasio-terbalik',
            pesan: 'You divided b by a. n is the air distance over the material distance, so a material that bends light towards the normal has n greater than 1.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-minyak',
      judul: 'Oil and Water',
      prompt: 'Cooking oil floats on water. What can you conclude about its refractive index?',
      opsi: [
        {
          id: 'lebih-kecil',
          teks: "Oil's n must be smaller than water's, because oil is lighter",
          benar: false,
          miskonsepsi: 'mis.n-adalah-kerapatan',
          umpanBalik: "A sensible guess, but wrong: oil's n is 1.47, larger than water's 1.33. Floating is about weight per volume; n is about how light bends. Two different properties.",
        },
        {
          id: 'lebih-besar',
          teks: "Oil's n must be larger",
          benar: false,
          umpanBalik: 'For oil it happens to be true, but you cannot tell from floating. Some light materials have small n, some have large n.',
        },
        { id: 'harus-diukur', teks: 'Floating tells you nothing about n; it has to be measured', benar: true },
        {
          id: 'kg-m3',
          teks: "Oil's n is measured in kg/m³",
          benar: false,
          miskonsepsi: 'mis.n-bersatuan',
          umpanBalik: 'n is length over length, so it has no unit.',
        },
      ],
    },
  ],
  explanation:
    'On a circle centred on the point of incidence, the distance from where the ray crosses the circle to the normal in air (a), divided by the same distance in the material (b), is always the same, whatever the angle of incidence and whatever the radius. That fixed number is the refractive index of the material relative to air, n = a/b. Water 1.33, cooking oil 1.47, glass 1.50, diamond 2.42. n has no unit and is not density. From many pairs (a, b), n is the slope of the straight line of a against b through zero.',
  eksperimenRumah: {
    langkah:
      'You need: a toy laser, a clear flat-sided plastic box of water (or cooking oil), a printed or hand-drawn protractor sheet, a ruler, and compasses or a jar lid. Put the box on the protractor sheet, shine the laser from the air into the side of the box, and mark the path going in and the path inside. Draw a circle centred where the beam enters, and measure a and b. Repeat for 3 angles. Check: a/b for water is about 1.25–1.40, for oil 1.40–1.55, and your three ratios differ from each other by no more than 10 %.',
    keselamatan: "Never point a laser at anyone's eyes, including by reflection off the side of the box. Use only a class 1–2 toy laser. Oil is slippery: cover the table with newspaper.",
  },
} as const satisfies Terjemahan<typeof lessonO26>
