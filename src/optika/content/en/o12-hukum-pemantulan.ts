import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { diagO12, lessonO12 } from '../o12-hukum-pemantulan.js'

export const lessonO12En = {
  node: 'opt.O12',
  title: 'The Law of Reflection',
  judulLatihan: 'Exercise: The Law of Reflection',
  pengait: 'You can send the sunlight reflected off your watch glass running across the wall just by turning your wrist a little.',
  peraga: {
    label: 'Demo: A Mirror You Can Turn',
    pemicu: 'The mirror is turned by 10°. By how many degrees does the reflected beam on the wall move?',
    opsiTebakan: [5, 10, 20, 40],
    kunciTebakan: 20,
    umpanBalikTebakan: {
      '5': 'The beam does move faster than the mirror, but not by that much. Watch the angles of incidence and reflection as the mirror turns.',
      '10': 'It makes sense if the reflection turned with the mirror. But look at the protractor: turning the mirror by 10° turns the normal by 10°, so the angle of incidence changes by 10° and the angle of reflection changes by 10°. The two changes add up.',
      '20': 'Right. Turning the mirror by 10° moves the reflected beam by 20°.',
      '40': 'The beam does move faster than the mirror, but not by that much. Watch the angles of incidence and reflection as the mirror turns.',
    },
    tombolUngkap: 'Turn the mirror by 10°',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The beam moved 20°',
    tantangan: 'Turn the mirror so the reflection hits sticker A, then sticker B. Watch the two numbers on the protractor each time.',
    pertanyaanAkhir: 'What is the same about the two numbers on the protractor, wherever the mirror is?',
    labelCermin: 'Mirror',
    putarKiri: 'Turn the mirror anticlockwise by',
    putarKanan: 'Turn the mirror clockwise by',
    stiker: 'sticker',
    sudahKena: 'Hit so far:',
    jejakLama: 'before',
    labelDatang: 'incidence',
    labelPantul: 'reflection',
    labelDinding: 'wall',
    ringkasan: 'Mirror turned {d}° from level. Angle of incidence {i}°, angle of reflection {r}°. Beam on the wall at {b}°.',
  },
  sesudahPeraga: [
    'At every position of the mirror, the two numbers on the protractor were always equal. This is the law of reflection: the angle of reflection equals the angle of incidence, both measured from the normal, and the reflected ray is on the other side of the normal. One more thing that is easy to miss: the incoming ray, the normal and the reflected ray always lie in the same flat plane. A reflection never "veers" out of that plane.',
    'The law explains the surprise. Turning the mirror by 10° turns its normal by 10°. The angle of incidence changes by 10°, the angle of reflection changes by 10° along with it, so the reflected beam moves 20°. That is why the reflection from a watch races so fast across the wall.',
    'The same law holds for the painted wall and the crumpled foil from lesson #6. Each tiny piece obeys i = r with respect to its own normal. It is just that the normals point every which way.',
  ],
  description: 'Guess first, then turn the mirror and aim its reflection at two stickers.',
  latihan: [
    { kind: 'khusus', id: 'diag-sinar-pantul', judul: 'Turn the Reflected Ray' },
    {
      kind: 'num-satuan',
      id: 'num-antar-sinar',
      judul: 'The Angle Between the Two Rays',
      prompt: "An incoming ray makes 28° with the mirror's surface. What is the angle between the incoming ray and the reflected ray?",
      placeholder: 'e.g. 90°',
      soal: {
        nilai: 124,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0.5,
        modeSatuan: 'ketat',
        satuanDiterima: ['°', 'derajat', 'deg'],
        jebakan: [
          {
            nilai: 56,
            miskonsepsi: 'mis.sudut-ke-permukaan',
            pesan: 'You doubled 28°, but 28° is measured from the surface. First turn it into the angle of incidence from the normal.',
          },
          { nilai: 62, miskonsepsi: 'mis.sudut-datang-antar-sinar', pesan: '62° is the angle of incidence. The angle between the two rays is the angle of incidence plus the angle of reflection.' },
          { nilai: 152, miskonsepsi: 'mis.sudut-tumpul', pesan: 'That is 180° minus 28°. Try drawing the normal first.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-tembok',
      judul: 'A Painted Wall',
      prompt: 'Does the law "angle of reflection = angle of incidence" hold for a painted wall?',
      opsi: [
        {
          id: 'hanya-cermin',
          teks: 'No, only for mirrors',
          benar: false,
          miskonsepsi: 'mis.hukum-hanya-cermin',
          umpanBalik: 'A wall does not look like a mirror, so it is natural to think it breaks the law. Remember the crumpled foil in lesson #6: every piece is a little mirror.',
        },
        { id: 'per-titik', teks: 'It holds at every tiny point, but the normals point in different directions because the surface is rough', benar: true },
        {
          id: 'seperti-cermin',
          teks: 'It holds, so the wall should reflect like a mirror',
          benar: false,
          miskonsepsi: 'mis.hukum-berarti-teratur',
          umpanBalik: 'The law holds, but about the normal at each point. If the normals point everywhere, so do the reflections.',
        },
      ],
    },
  ],
  explanation:
    'The law of reflection: the angle of reflection equals the angle of incidence, both measured from the normal; the reflected ray is on the other side of the normal; and the incoming ray, the normal and the reflected ray lie in one plane. Because turning a mirror turns its normal, the reflected beam turns by twice the angle the mirror turns. The law holds at every point of any surface, about that point\'s own normal.',
  eksperimenRumah: {
    langkah:
      'Repeat the paper protractor and slit torch set-up. This time, compare the angles of incidence and reflection for three torch directions; a difference of 5° or less in each pair matches the law. If the difference is bigger, check that the mirror stands square to the paper and that the protractor\'s zero line is exactly on the normal. Then turn the mirror slightly (mark the old position in pencil) and see how far the reflected beam moves.',
    keselamatan: "Never reflect sunlight with a mirror or a watch into someone's face, onto a road, or at drivers or riders.",
  },
} as const satisfies Terjemahan<typeof lessonO12>

export const diagO12En = {
  prompt: 'The mirror is tilted 30° from the floor, and the normal is drawn. The incoming ray makes 40° with the normal. Turn the reflected ray to the correct direction.',
  judulSvg: 'A mirror tilted 30° with its normal and an incoming ray 40° from the normal',
  putarKiri: 'Turn the reflected ray anticlockwise',
  putarKanan: 'Turn the reflected ray clockwise',
  periksa: 'Check',
  tepat: 'Correct! The angle of reflection is 40°, on the other side of the normal.',
  petunjuk: 'Protractor: your reflected ray is {x}° from the normal.',
  labelGaris: 'reflected ray',
  labelCahaya: 'incoming',
  spek: {
    kind: 'pasang-garis',
    langkah: 5,
    kunci: 80,
    kosakataTertutup: ['normal', 'sinar-datang', 'sinar-pantul'],
    dimensiDinilai: ['arah'],
    meleset: [
      {
        arah: 20,
        kode: 'simetri-vertikal',
        miskonsepsi: 'mis.normal-selalu-vertikal',
        pesan: 'Your reflection is symmetric about the vertical, not about the normal. The mirror is tilted, so reflect the ray about the tilted normal.',
      },
      { arah: 340, kode: 'menembus', miskonsepsi: 'mis.cahaya-menembus-cermin', pesan: 'Light does not pass through the mirror; it turns back on the same side as the incoming ray.' },
      { arah: 260, kode: 'menembus', miskonsepsi: 'mis.cahaya-menembus-cermin', pesan: 'Light does not pass through the mirror; it turns back on the same side as the incoming ray.' },
      { arah: 160, kode: 'balik-asal', pesan: 'A ray goes straight back only when the angle of incidence is 0°. Here it is 40°, so the reflected ray is on the other side of the normal.' },
    ],
    pesanLainnya: 'Measure from the normal: the angle of reflection must equal the angle of incidence, 40°, on the other side of the normal.',
  },
} as const satisfies Terjemahan<typeof diagO12>
