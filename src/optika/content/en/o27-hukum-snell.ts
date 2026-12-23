import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO27 } from '../o27-hukum-snell.js'

export const lessonO27En = {
  node: 'opt.O27',
  title: "Snell's Law",
  judulLatihan: "Exercise: Using Snell's Law",
  pengait: 'A laser entering water at 40° bends to about 29°. What happens if you double the angle?',
  peraga: {
    label: 'Demo: Double the Angle',
    pemicu: 'The angle of incidence goes from 40° to 80°. The refracted angle becomes…',
    opsiTebakan: [
      { id: 'dua-kali', teks: 'Exactly double, about 58°' },
      { id: 'kurang', teks: 'Larger, but less than double (about 48°)' },
      { id: 'lebih', teks: 'More than double' },
      { id: 'tetap', teks: 'Still about 29°' },
    ],
    umpanBalikTebakan: {
      'dua-kali': 'The most common guess: if the angle of incidence doubles, so does the refracted angle. The protractor reads 47.8°, not 58°. What doubles in step is the distance to the normal on the circle, not the angle.',
      kurang: 'Right. The refracted angle rises to 47.8°, less than twice 28.9°.',
      lebih: 'The refracted angle does rise, but by less than double: 47.8°. The closer it gets to 90°, the harder it is for the angle to grow.',
      tetap: 'The refracted angle does go up, from 28.9° to 47.8°. It just does not double.',
    },
    labelSudut: 'Angle of incidence',
    belumTebak: 'Guess first, then change the angle.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'Less than double',
    labelModel: "Model: the circle's radius is set to 1, so the distance to the normal reads directly as the sine.",
    labelAtas: 'air',
    labelBawah: 'water (n = 1.33)',
    labelNormal: 'normal',
    sudahDicoba: 'Tried so far:',
    judulBanding: 'From 40° to 80°',
    barisSudutBias: 'refracted angle',
    tahapDua: 'Now go the other way: from the distance to the normal, find the angle. Type 0.7405 (the refracted ray distance at 80°) into the tool below.',
    contohSinus: 'e.g. 0.7405',
    syaratSelesai: 'Try 40° and 80°, then use the "angle from sine" tool once.',
    diagram: {
      'sb-berlian-air': {
        prompt: 'In the picture, a laser leaves a diamond block into water. Place the normal and choose the refracted ray.',
        asal: 'diamond',
        tujuan: 'water',
        sudut: 30,
        kunci: 'menjauhi-normal',
        arah: 'turun',
        umpanBalik: {
          'mendekati-normal': 'Water bends light less than diamond. Moving to a smaller n means bending away.',
          lurus: 'Diamond (2.42) and water (1.33) have very different n, so there must be a bend at the boundary.',
          'tidak-ada': 'At an angle this small the ray can still get out into the water. Work out n₁ sin θ₁ / n₂: it comes out below 1.',
        },
      },
    },
  },
  sesudahPeraga: [
    "The angle of incidence doubled, but the refracted angle did not. What grew by the same factor on both sides was the distance to the normal on the circle. If the circle's radius is 1, that distance gets a name: the sine of the angle, written sin θ. So sine is not a mysterious calculator key. It is how far a point on a circle of radius 1 sits from the normal line. The last lesson found that the distance in air divided by the distance in the material is always n. Written for any two materials, that becomes Snell's law:",
    'n₁ · sin θ₁ = n₂ · sin θ₂',
    'To get an angle back from its sine, use the "angle from sine" tool: it places a point on the circle and reads the protractor. On a calculator the same key is called sin⁻¹. One warning: you cannot cross out sin on both sides. If you could, 80° would give 58°, not 48°.',
  ],
  description: 'Guess first, try 40° and then 80°, then find an angle from its sine with the circle tool.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-udara-kaca',
      judul: 'Air into Glass',
      prompt: 'A laser goes from air (n = 1.00) into glass (n = 1.50) at 50°. What is the refracted angle? Use the "angle from sine" tool in the demo or the sin⁻¹ key.',
      placeholder: 'e.g. 25.0°',
      soal: {
        nilai: 30.71,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 33.33,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.sin-dicoret',
            pesan: 'You divided the angle itself, as if sin cancels. What gets divided by 1.50 is sin 50° = 0.766; then find the angle.',
          },
          { nilai: 0.5107, toleransiRelatif: 0.05, miskonsepsi: 'mis.sinus-dianggap-sudut', pesan: '0.51 is the sine. One more step: turn it into an angle.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-keluar-air',
      judul: 'Out of the Water',
      prompt: 'Light from a lamp at the bottom of a pool (n water = 1.33) hits the surface at 30° to the normal. What is its angle in the air?',
      placeholder: 'e.g. 25.0°',
      soal: {
        nilai: 41.68,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 22.08,
            toleransiRelatif: 0.025,
            miskonsepsi: 'mis.indeks-tertukar',
            pesan: 'That is the angle for light going into water. Here it comes out of the water, so n = 1.33 goes with 30°.',
          },
          {
            nilai: 39.9,
            toleransiRelatif: 0.015,
            miskonsepsi: 'mis.sin-dicoret',
            pesan: 'You multiplied the angle itself, as if sin cancels. What gets multiplied by 1.33 is sin 30° = 0.5; then find the angle.',
          },
          { nilai: 15, toleransiRelatif: 1, miskonsepsi: 'mis.selalu-mendekati', pesan: 'Going out into air means bending away, so the angle must be larger than 30°.' },
        ],
      },
    },
    { kind: 'khusus', id: 'sb-berlian-air', judul: 'Diamond into Water' },
  ],
  explanation:
    "Snell's law: n₁ · sin θ₁ = n₂ · sin θ₂, with angles measured from the normal and sin θ = the distance from a point on a circle of radius 1 to the normal. It is the sines that scale, not the angles, so sin cannot be crossed out. The steps: work out sin θ₂ = n₁ · sin θ₁ / n₂, then find the angle with \"angle from sine\" (sin⁻¹). Each n pairs with the angle in its own material.",
  eksperimenRumah: {
    langkah:
      "Use the same kit as the Snell's circle lesson: a toy laser, a flat-sided clear box of water, a protractor sheet. Measure three pairs of angles (angle of incidence, angle inside the water) from the paper protractor, always from the normal. Work out sin θ₁ / sin θ₂ for each pair: for water it should be about 1.25–1.40. If it is far outside that, check: did you measure from the normal or from the surface?",
    keselamatan: "Never point a laser at anyone's eyes, including by reflection off the water or the side of the box. Use only a class 1–2 toy laser (≤1 mW). Children under 12 only with an adult.",
  },
} as const satisfies Terjemahan<typeof lessonO27>
