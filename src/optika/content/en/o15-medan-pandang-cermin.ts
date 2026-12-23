import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { diagO15, lessonO15 } from '../o15-medan-pandang-cermin.js'

const SETINGGI_MATA = "At eye level, the mirror shows Budi's own eyes. A ray from any other point reflects halfway between that point and his eyes."

export const lessonO15En = {
  node: 'opt.O15',
  title: 'Field of View of a Flat Mirror',
  judulLatihan: 'Exercise: How Tall a Mirror Do You Need?',
  pengait: 'In clothes shops, people often step back from the mirror so they can see their shoes. Does that work?',
  peraga: {
    label: 'Demo: The Mirror and Two Strips of Tape',
    pemicu: 'From 1 m away, the child sees their body from the top of the head down to the waist. They take two steps back, to 2.2 m from the mirror. Now they see…',
    opsiTebakan: [
      { id: 'lebih-banyak', teks: 'More, down to the knees or feet' },
      { id: 'sama', teks: 'The same: still from the top of the head to the waist' },
      { id: 'lebih-sedikit', teks: 'Less, because the mirror looks smaller from far away' },
    ],
    umpanBalikTebakan: {
      'lebih-banyak':
        "Plenty of adults say this, and your image really does shrink as you step back. But look at the inset: the mirror's frame shrinks too, in exactly the same proportion. The waist stays at the bottom edge of the mirror.",
      sama: 'Right. The image and the mirror frame shrink together, so what fills the mirror does not change: still from the top of the head to the waist.',
      'lebih-sedikit': 'Half right: from far away, the mirror does look smaller. But your image shrinks along with it, so what fills the mirror does not change.',
    },
    tombolUngkap: 'Take two steps back',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'It stays the same: top of the head to the waist',
    labelPinggang: 'the ray from the waist reflects at 125 cm, at any distance',
    tantangan:
      '(1) Slide both strips of tape so the child sees themself from the feet to the top of the head, with as short an uncovered mirror as possible. (2) Then change their distance from the mirror. Is it still enough?',
    labelJarak: 'Distance to the mirror',
    jauh: 'Step back 0.1 m',
    dekat: 'Step forward 0.1 m',
    labelBawah: 'Lower tape edge',
    labelAtas: 'Upper tape edge',
    turun: 'lower by 1 cm',
    naik: 'raise by 1 cm',
    petunjukShift: 'Hold Shift while pressing a button for 5 cm.',
    cermin: 'mirror',
    labelSkala: 'horizontal distances drawn at half scale',
    bayangan: 'image',
    pinggang: 'waist',
    selotip: 'tape',
    judulInset: 'What the child sees',
    pengukur: 'Uncovered mirror {c} cm · body height {b} cm',
    terlihat: 'Visible: {dari} to {sampai} cm above the floor',
    seluruhBadan: 'whole body visible',
    sudahDiubah: 'distance changed and still enough',
    tunjukkanSegitiga: 'Show the triangles',
    labelSegitiga: 'mirror halfway → slice half as tall',
    labelKongruen: 'the image is the same size, only facing the other way',
    ringkasan: 'Distance {d} m. Tape {bawah} to {atas} cm. Visible {dari} to {sampai} cm.',
  },
  sesudahPeraga: [
    'Stepping back does not add to how much of your body you can see. Your image does shrink, but so does the mirror, in exactly the same proportion.',
    'Why? The ray from your feet reflects off the mirror exactly halfway between your feet and your eyes, and that point does not depend on how far you are from the mirror. The ray from the top of your head reflects halfway between the top of your head and your eyes. So a mirror half your height is enough, from any distance, as long as its bottom edge is at half the height of your eyes.',
    'The part of the world you can see through a mirror is called the field of view. It is set by the mirror and by where your eyes are, so your little brother or sister in front of the same mirror sees a different part.',
    "One more thing: a mirror does not swap left and right. Your hand is on the east side, and your image's hand is on the east side too. What is reversed is front and back: you face north, your image faces south.",
  ],
  description: 'Guess first, take two steps back, then slide the tape until the whole body is visible.',
  latihan: [
    { kind: 'khusus', id: 'diag-titik-pantul-badan', judul: 'Two Boundary Rays' },
    {
      kind: 'num-satuan',
      id: 'num-cermin-ayah',
      judul: 'A Mirror for Dad',
      prompt: 'Dad is 172 cm tall, with his eyes 160 cm above the floor. What is the shortest mirror that lets Dad see his whole body?',
      placeholder: 'e.g. 50 cm',
      soal: {
        nilai: 86,
        satuan: 'cm',
        jebakan: [
          {
            nilai: 172,
            miskonsepsi: 'mis.cermin-setinggi-badan',
            pesan: "That is Dad's height. The rays from the feet and the top of the head reflect at halfway points, so half that is enough.",
          },
          {
            nilai: 80,
            miskonsepsi: 'mis.tepi-bawah-bukan-panjang',
            pesan: "80 cm is half the eye height, which is where the mirror's bottom edge goes. The question asks for the mirror's length: from 80 to 166 cm.",
          },
          {
            nilai: 166,
            miskonsepsi: 'mis.tepi-atas-bukan-panjang',
            pesan: "That is the height of the mirror's top edge above the floor. Subtract the height of its bottom edge.",
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-cermin-adik',
      judul: "Dad's Mirror, Little Brother's Eyes",
      prompt:
        'The mirror from the previous question is fitted exactly for Dad: bottom edge 80 cm, top edge 166 cm. Little brother (120 cm tall, eyes at 110 cm) stands in front of it. What does he see?',
      opsi: [
        {
          id: 'seluruh',
          teks: 'His whole body, because the mirror is enough for Dad, who is taller',
          benar: false,
          miskonsepsi: 'mis.medan-pandang-sifat-cermin',
          umpanBalik:
            "The mirror is more than long enough, but it is placed too high for him. The ray from his feet would have to reflect at 55 cm (half of 110), below the mirror's edge. A field of view belongs to the mirror and the eyes together.",
        },
        { id: 'dari-paha', teks: 'From about his thighs (50 cm above the floor) upwards; his feet are not visible from any distance', benar: true },
        {
          id: 'mundur',
          teks: 'His whole body, as long as he steps back far enough',
          benar: false,
          miskonsepsi: 'mis.mundur-lihat-lebih-banyak',
          umpanBalik: "Stepping back does not move the halfway point between feet and eyes. It stays at 55 cm, still below the mirror's edge.",
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-timur-barat',
      judul: 'The Raised Hand',
      prompt: 'You stand facing a mirror on the north wall and raise your right hand, which is on the east side. The raised hand of your image is on the…',
      opsi: [
        { id: 'timur', teks: 'east side', benar: true },
        {
          id: 'barat',
          teks: 'west side',
          benar: false,
          miskonsepsi: 'mis.cermin-tukar-kiri-kanan',
          umpanBalik:
            'Understandable, because we often say "in a mirror, right becomes left". But fold along the mirror line as in lesson #12: every point moves straight behind the mirror, perpendicular to the glass. A hand on the east stays on the east. Only front and back are reversed. Your image feels "left-handed" because it faces you.',
        },
        { id: 'tengah', teks: 'neither, because an image has no sides', benar: false, umpanBalik: 'An image has a position, as in lesson #12: every point of your body has an image point behind the mirror.' },
      ],
    },
  ],
  explanation:
    'A ray from a point on your body reaches your eyes by reflecting halfway between that point and your eye height, at any distance from the mirror. So a mirror half your height is enough to see your whole body, as long as its bottom edge is at half your eye height. The field of view is set by the mirror and the position of the eyes together; stepping back does not add to what you see. A mirror does not swap left and right; what is reversed is front and back.',
  eksperimenRumah: {
    langkah:
      'Stand about an arm\'s length from a bathroom or wardrobe mirror. Without moving your head, have someone else (or use your own hand) stick paper tape on the mirror exactly at the image of the top of your head and at the image of your chin. Measure the distance between the two strips, then measure your face from chin to the top of your head. Is the ratio about one half (0.4–0.6)? If it is far off, your head may have moved while the tape was being stuck on; try again with one eye closed. Before stepping back, guess: will your face be smaller than the gap, still a fit, or bigger? Then take two steps back: does the image of your face still fit between the two strips? Your face does look smaller, but check whether the chin and the top of the head still touch both strips.',
    keselamatan: 'Use paper tape that peels off easily, and ask permission first. Do not stand on a chair or press hard on a glass mirror.',
  },
} as const satisfies Terjemahan<typeof lessonO15>

export const diagO15En = {
  prompt:
    "Budi is 170 cm tall, with eyes 158 cm above the floor, standing in front of a wall mirror. Pick the point on the mirror where the ray from Budi's feet reflects into his eyes, then the point where the ray from the top of his head does the same.",
  judulSvg: 'Budi seen from the side in front of a wall mirror, with seven height markers on the mirror',
  kaki: 'Ray from the feet',
  ubun: 'Ray from the top of the head',
  jarak: '1.5 m',
  periksa: 'Check',
  tepat: 'Correct! Shortest mirror: 164 − 79 = 85 cm, half of 170 cm.',
  spek: {
    kind: 'titik-pantul-badan',
    kosakataTertutup: ['sinar-batas-kaki', 'sinar-batas-ubun'],
    dimensiDinilai: ['jumlah', 'perpotongan'],
    tinggi: 170,
    mata: 158,
    penanda: [0, 79, 85, 120, 158, 164, 170],
    meleset: [
      {
        untuk: 'kaki',
        pilih: 85,
        kode: 'kaki-tengah-badan',
        miskonsepsi: 'mis.titik-pantul-tengah-badan',
        pesan: "Very close. 85 cm is half Budi's body height. The ray from the feet reflects halfway between the feet and the eyes, because the eyes are what receive it.",
      },
      {
        untuk: 'kaki',
        pilih: 0,
        kode: 'kaki-lantai',
        miskonsepsi: 'mis.cermin-harus-sampai-lantai',
        pesan: "A ray reflecting at the very bottom of the mirror reaches the eyes only if it starts from a point below the floor. Budi's feet reflect higher up, halfway between the feet and the eyes.",
      },
      { untuk: 'kaki', pilih: 158, kode: 'setinggi-mata', miskonsepsi: 'mis.lihat-setinggi-mata', pesan: SETINGGI_MATA },
      { untuk: 'ubun', pilih: 158, kode: 'setinggi-mata', miskonsepsi: 'mis.lihat-setinggi-mata', pesan: SETINGGI_MATA },
      {
        untuk: 'ubun',
        pilih: 170,
        kode: 'ubun-setinggi-badan',
        miskonsepsi: 'mis.cermin-setinggi-badan',
        pesan: 'The mirror does not need to reach the top of the head. The ray from the top of the head reflects halfway between the top of the head (170) and the eyes (158), at 164 cm.',
      },
    ],
    pesanBelum: 'Pick one point for the ray from the feet and one for the ray from the top of the head.',
    pesanLainnya: 'Use the rule from the demo: the reflection point is always halfway between the body point and the eyes.',
  },
} as const satisfies Terjemahan<typeof diagO15>
