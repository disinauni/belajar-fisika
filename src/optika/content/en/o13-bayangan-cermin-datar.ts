import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { diagO13, lessonO13 } from '../o13-bayangan-cermin-datar.js'

export const lessonO13En = {
  node: 'opt.O13',
  title: 'The Image in a Flat Mirror',
  judulLatihan: 'Exercise: Finding the Image with Two Rays',
  pengait:
    'You and a friend stand well apart in front of a wardrobe mirror. Both of you point at the image of a bottle in that mirror. Are your fingers pointing at the same place?',
  peraga: {
    label: 'Demo: Two People, One Marble',
    pemicu: 'The marble is 30 cm in front of the mirror. Ani and Budi both see its image. Where is the image of the marble?',
    opsiTebakan: [
      { id: 'permukaan', teks: 'On the surface of the mirror glass' },
      { id: 'belakang-30', teks: '30 cm behind the mirror, one place for both' },
      { id: 'belakang-15', teks: '15 cm behind the mirror' },
      { id: 'beda-tempat', teks: 'In a different place for Ani and for Budi' },
    ],
    umpanBalikTebakan: {
      permukaan:
        "Fair enough, since what we touch is flat glass. But look at the dashed extensions: the rays entering Ani's and Budi's eyes seem to come from one point behind the glass, not from the glass itself.",
      'belakang-30': 'Right. Both extensions meet at one point, 30 cm behind the mirror.',
      'belakang-15':
        'Right direction: the image is behind the mirror. Measure with the ruler: the extensions meet 30 cm behind, as far behind as the marble is in front.',
      'beda-tempat':
        'It is true that Ani and Budi look at different points on the glass (y = −20 cm and y = +6.7 cm). But trace their rays straight back and both meet at the same point.',
    },
    tombolUngkap: "Trace the rays to Ani's and Budi's eyes",
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'It is one place, 30 cm behind the mirror',
    tantangan:
      "Plant the flag behind the mirror exactly where the marble's image is. The test: move your eye left and right. If the flag and the marble's image drift apart in the view window, your flag is not there yet.",
    nama: { ani: 'Ani', budi: 'Budi', kelereng: 'marble', bendera: 'flag', cermin: 'mirror', balik: 'space behind the wall' },
    lompatAni: "Jump to Ani's place",
    lompatBudi: "Jump to Budi's place",
    labelMata: 'Your eye',
    mataKiri: 'Move your eye 5 cm towards Ani',
    mataKanan: 'Move your eye 5 cm towards Budi',
    labelBendera: 'Flag',
    benderaKiri: 'Move the flag away from the mirror',
    benderaKanan: 'Move the flag towards the mirror',
    benderaAtas: 'Move the flag towards Budi',
    benderaBawah: 'Move the flag towards Ani',
    petunjukKeyboard: 'Keyboard arrows move the flag 1 cm; hold Shift for 5 cm.',
    tampilkanPerpanjangan: 'Show the extensions',
    judulPandang: 'What you see',
    bayanganKelereng: "marble's image",
    puncakBendera: 'top of the flag',
    tidakTerlihat: "the marble's image is not visible from here",
    berimpit: 'lined up',
    terpisah: 'apart',
    posisiDiuji: 'Eye positions tested with the flag in place:',
    lipat: 'Fold along the mirror line',
    buka: 'Unfold',
    labelSiku: 'square to the mirror line',
    labelSamaJauh: 'same distance',
    ringkasan: 'Eye at y = {m} cm. Flag at x = {bx} cm, y = {by} cm.',
  },
  sesudahPeraga: [
    "The marble's image is not on the glass. It is behind the mirror, as far behind as the marble is in front, and its place does not change when your eye moves. Ani and Budi were pointing at the same spot.",
    'Why behind? The eye does not know the light has bounced. It traces every ray that enters straight back, as in lesson #5. Trace two reflected rays back behind the mirror and they meet at one point. One ray only gives a direction, not a distance. Two rays give a point.',
    'The lines behind the mirror are drawn dashed, because there is no light there. They are only extensions of the rays. The result is always the same: the line from an object to its image is perpendicular to the mirror, and both are the same distance from the mirror, like paper folded along the mirror line.',
    'One more thing: the image in a mirror is not the shadow from lesson #4.',
  ],
  description: "Guess first, trace the rays to two observers, then plant a flag exactly on the marble's image.",
  latihan: [
    { kind: 'khusus', id: 'diag-titik-pantul', judul: 'Two Rays from a Pencil Tip' },
    {
      kind: 'num-satuan',
      id: 'num-jarak-bayangan',
      judul: 'You and Your Image',
      prompt: 'You stand 1.5 m in front of a wardrobe mirror. How far apart are you and your image?',
      placeholder: 'e.g. 2.5 m',
      soal: {
        nilai: 3,
        satuan: 'm',
        jebakan: [
          {
            nilai: 1.5,
            miskonsepsi: 'mis.bayangan-di-permukaan',
            pesan: 'That is your distance to the mirror. Your image is not on the glass; it is that far again behind it.',
          },
          { nilai: 0.75, miskonsepsi: 'mis.bayangan-di-tengah', pesan: 'The image is not halfway between you and the mirror. It is behind the mirror.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-melangkah',
      judul: 'Stepping Closer',
      prompt: 'From where you were (1.5 m from the mirror), you step 0.5 m towards the mirror. How far are you from your image now?',
      placeholder: 'e.g. 2.5 m',
      soal: {
        nilai: 2,
        satuan: 'm',
        jebakan: [
          {
            nilai: 2.5,
            miskonsepsi: 'mis.bayangan-diam',
            pesan: 'You took 0.5 m off 3.0 m. But your image also moved 0.5 m closer to the mirror. The gap shrinks by twice your step.',
          },
          { nilai: 1, miskonsepsi: 'mis.bayangan-di-permukaan', pesan: "That is your distance to the mirror now. Add the image's distance behind the mirror." },
          {
            nilai: 3,
            miskonsepsi: 'mis.bayangan-diam',
            pesan: 'The image does not stay put when you move; it is always as far behind the mirror as you are in front.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-fokus-kamera',
      judul: 'Photographing a Clock in the Mirror',
      prompt:
        'You stand 1.5 m in front of a mirror and photograph the image of a wall clock. The clock hangs at about head height on the wall behind you, 2.5 m from the mirror. Your phone camera has to focus at a distance of about…',
      opsi: [
        {
          id: 'satu-lima',
          teks: '1.5 m, because the picture is on the mirror',
          benar: false,
          miskonsepsi: 'mis.bayangan-di-permukaan',
          umpanBalik:
            'Try it: if the camera focuses on a speck of dust on the glass, the clock goes blurry. Light from the clock travels 2.5 m to the mirror and then 1.5 m to the camera, and seems to come from an image 4.0 m away.',
        },
        {
          id: 'satu',
          teks: '1.0 m, your distance to the clock',
          benar: false,
          umpanBalik: 'That would be the distance if you turned round and photographed the clock directly. Via the mirror, the light takes a longer path.',
        },
        {
          id: 'dua-lima',
          teks: "2.5 m, the clock's distance to the mirror",
          benar: false,
          umpanBalik: "That is the distance from the clock's image to the mirror. Your camera is another 1.5 m in front of the mirror.",
        },
        { id: 'empat', teks: '4.0 m', benar: true },
      ],
    },
  ],
  explanation:
    'The image of a point in a flat mirror is behind the mirror, on the line perpendicular to the mirror, as far behind as the point is in front. Its place is the same for every observer. To find it, trace two reflected rays backwards with dashed lines; where they meet is the image. There is no light behind the mirror, so the lines are dashed, not solid.',
  eksperimenRumah: {
    langkah:
      'Stand a small mirror (a compact mirror) upright against a box on a table, on a sheet of paper. Push pin A into a piece of cardboard, or stand a pencil in a lump of modelling clay, 10 cm in front of the mirror. Behind the mirror, stand pencil B, taller than the mirror, so its tip sticks up above it. Before you try, guess: will B end up touching the mirror, about 5 cm behind, about 10 cm behind, or will it depend on where your head is? Move your head left and right, and slide B until the tip of B and the image of A no longer drift apart. Measure the distance from A to the mirror and from B to the mirror; a difference of 1 cm or less is a match. A bigger difference? Make sure B stays lined up with A\'s image when you move your head well to the side. Remember too: a glass mirror reflects at the silver layer behind the glass, a few millimetres from the front surface.',
    keselamatan: 'Pin points are sharp: push them gently into the cardboard and put them away afterwards. Do not use a mirror that is cracked or has sharp edges.',
  },
} as const satisfies Terjemahan<typeof lessonO13>

export const diagO13En = {
  prompt:
    'The tip of pencil P is 20 cm in front of the mirror. Pick two points on the mirror where rays from P reflect (the engine draws the reflections). Then choose the line type for the extensions behind the mirror, and pick where the image of P is.',
  judulSvg: 'A mirror seen from above, with pencil tip P 20 cm in front of it, five hit-point markers, and four possible image positions',
  sinar: 'Ray',
  titikKena: 'Hit point',
  jenisGaris: 'Extension',
  garis: { penuh: 'solid', putus: 'dashed', tanpa: 'not drawn' },
  wilayah: 'Where the image of P is',
  namaWilayah: { permukaan: 'on the glass', 'belakang-10': '10 cm behind', 'belakang-20': '20 cm behind', 'belakang-40': '40 cm behind' },
  periksa: 'Check',
  tepat: 'Correct! Both dashed extensions meet 20 cm behind the mirror.',
  spek: {
    kind: 'titik-pantul',
    kosakataTertutup: ['sinar-benda→cermin', 'sinar-pantul', 'perpanjangan-maya'],
    dimensiDinilai: ['jumlah', 'jenis-garis', 'perpotongan'],
    benda: { x: 20, y: 0 },
    cermin: { bawah: -25, atas: 25 },
    penanda: [-20, -10, 0, 10, 20],
    wilayah: [
      { id: 'permukaan', x: 0, y: 0 },
      { id: 'belakang-10', x: -10, y: 0 },
      { id: 'belakang-20', x: -20, y: 0 },
      { id: 'belakang-40', x: -40, y: 0 },
    ],
    kunci: 'belakang-20',
    pesan: {
      'kurang-sinar': 'One ray gives the direction of the image, but not its distance. The image could be anywhere along that line. Add a second ray.',
      'sinar-kembar': 'Two rays through the same hit point lie on top of each other, so they cannot cross. Pick another hit point.',
      'garis-belum': 'First choose the line type for both extensions.',
      'garis-penuh':
        'A solid line means light really travels there. There is no light behind the mirror; it is only the direction your eye traces back. Use dashed.',
      'perpanjangan-hilang': 'The reflected rays spread out and never meet in front of the mirror. Trace them back with dashed lines.',
      'wilayah-belum': 'Pick where the image of P is.',
    },
    miskonsepsi: { 'kurang-sinar': 'mis.satu-sinar-cukup', 'garis-penuh': 'mis.cahaya-di-belakang-cermin' },
    pesanWilayah: {
      permukaan: 'Your extensions do not stop at the glass. Look at where they actually meet.',
      'belakang-10': 'The image is as far behind the mirror as P is in front. P is 20 cm away.',
      'belakang-40': 'The image is as far behind the mirror as P is in front. P is 20 cm away.',
    },
    miskonsepsiWilayah: { permukaan: 'mis.bayangan-di-permukaan' },
  },
} as const satisfies Terjemahan<typeof diagO13>
