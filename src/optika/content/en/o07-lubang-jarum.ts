import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO07 } from '../o07-lubang-jarum.js'

export const lessonO07En = {
  node: 'opt.O07',
  title: 'The Pinhole Camera',
  judulLatihan: 'Exercise: A Picture from a Hole',
  pengait: 'At midday under a leafy tree, the ground is dotted with little circles of light. Yet none of the gaps between the leaves is round.',
  peraga: {
    label: 'Demo: A Dark Box with a Tiny Hole',
    pemicu: 'The hole is swapped for a small star-shaped one. What picture appears on the screen?',
    opsiTebakan: [
      { id: 'bintang', teks: 'A bright star' },
      { id: 'panah-terbalik', teks: 'The glowing arrow, upside down' },
      { id: 'panah-tegak', teks: 'The glowing arrow, upright' },
      { id: 'samar', teks: 'No picture, just a faint glow' },
    ],
    umpanBalikTebakan: {
      bintang:
        'That makes sense, since the light does pass through a star-shaped hole. Look closer: each point of the arrow makes one tiny star on the screen, and thousands of tiny stars together form the arrow.',
      'panah-terbalik': 'Right. The orange end (A) lands at the bottom, the blue end (B) at the top.',
      'panah-tegak':
        'The picture does seem to "move" from the object to the screen. But light from the top end travels straight through the hole and keeps going down, so it lands at the bottom.',
      samar: 'With a big hole, yes, just a faint glow. A small enough hole is all it takes to make a picture, with no glass at all.',
    },
    tombolBuka: 'Fit the star hole and look at the screen',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'An upside-down arrow appeared',
    labelModel:
      'Model: each point of the arrow makes one patch on the screen shaped like the hole. Below a certain hole size, rays alone are not enough: light spreads out at the hole (diffraction blur, λ = 550 nm).',
    labelBentuk: 'Hole shape',
    bentuk: { bulat: 'round', segitiga: 'triangle', bintang: 'star' },
    labelUkuran: 'Hole size',
    labelLayar: 'Screen distance',
    labelSinar: 'Rays from the arrow tips',
    tombolPerbesar: 'Magnify screen',
    tombolTutupPerbesar: 'Close magnifier',
    judulLayar: 'Tracing-paper screen (seen from behind the box)',
    judulPerbesar: 'Screen magnified: around tip A',
    layarTertutup: 'box still closed',
    tantangan2: 'Slowly enlarge the hole. When does the star shape start to show? Then try the smallest hole.',
    tantangan3: "Set the screen distance so the arrow's picture is as tall as the arrow.",
    syarat2: { besar: 'hole ≥ 5 mm', kecil: 'hole ≤ 0.3 mm' },
    sudahDicoba: 'Tried so far:',
    labelKabur: 'Blur width',
    kaburGeometri: 'from the hole size',
    kaburDifraksi: 'model: below this size, rays alone are not enough',
    bentukMenang: 'Patches this big make the shape of the hole show up in the picture.',
    pengukurLayar: 'screen',
    pengukurJarakPanah: 'as far as the arrow',
    pengukurGambar: 'image',
    pengukurPanah: 'as tall as the arrow',
    bentukSama: 'same shape, different size',
    tercapai3: 'The picture is as tall as the arrow: the screen is as far from the hole as the arrow.',
    labelPanah: 'arrow',
    labelPelat: 'hole',
    labelLayarPendek: 'screen',
    ringkasan: {
      bentuk: 'Hole',
      ukuran: 'size',
      layar: 'Screen',
      gambar: 'Upside-down picture, height',
    },
    diag: {
      prompt:
        "A candle stands in front of a pinhole box. For the flame tip (A) and the candle's base (B), choose the light's path after the hole. Then choose where the images of A and B land on the screen.",
      label: 'Diagram: candle, hole and screen (side view)',
      aturan: {
        'lurus-terus': 'straight on',
        'mendatar-dari-lubang': 'level from the hole',
        'berhenti-di-lubang': 'stops at the hole',
      },
      darat: { atas: 'top', tengah: 'middle', bawah: 'bottom' },
      labelJalan: 'Path of light',
      labelDarat: 'Lands on the screen at',
      ujungA: 'Flame tip (A)',
      ujungB: 'Candle base (B)',
      periksa: 'Check',
      pesanBenar: 'Correct! The two straight lines cross at the hole: A lands at the bottom, B at the top.',
      umpanBalik: {
        'belum-lengkap': 'Choose the path of light and the landing place for both A and B first.',
        mendatar:
          'You imagined the hole straightening the light. A hole cannot change direction; light from A is already heading down when it reaches the hole, and it keeps going down.',
        berhenti: 'If the image stopped at the hole, the screen would be dark. The light passes through the hole and stops only at the screen.',
        'a-mendarat': 'Follow the straight line, not the picture. A line from the top through a hole in the middle ends at the bottom.',
        'b-mendarat': 'Follow the straight line, not the picture. A line from the bottom through a hole in the middle ends at the top.',
      },
      labelLilin: 'candle',
      labelLubang: 'hole',
      labelLayar: 'screen',
    },
  },
  sesudahPeraga: [
    'Every point of the arrow sends light in all directions, but only a thin beam gets through the hole. The beam from the top end travels straight, goes down through the hole, and lands at the bottom; the beam from the bottom end lands at the top. That is why the picture is upside down. The hole does not flip anything; the straight lines crossing at the hole do.',
    'The picture on this screen is called an image (not a shadow!), and because light really does arrive on the screen, it is called a real image.',
    'The shape of the hole only decides the shape of each tiny dot. A big hole makes the dots big and overlapping, so the picture is bright but blurry. The circles under the tree are pictures of the round Sun, made by gaps in the leaves.',
    'But a hole that is too small makes the picture blurry again. There, drawing light as lines is not enough. We will come back to this at the end of the journey.',
  ],
  description: "Guess first, change the hole's shape and size, then move the screen until the arrow's picture is as tall as the arrow.",
  latihan: [
    { kind: 'khusus', id: 'diag-lubang', judul: 'The Path of Light Through the Hole' },
    {
      kind: 'num-satuan',
      id: 'num-pohon',
      judul: 'A Tree in a Shoebox',
      prompt:
        "A tree 6 m tall stands 30 m in front of a shoebox pinhole camera. The tracing-paper screen is 20 cm behind the hole. How tall is the tree's image on the screen? (If the screen is so many times closer to the hole than the tree is, the picture is that many times shorter.)",
      soal: {
        nilai: 4,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 90000,
            miskonsepsi: 'mis.rasio-terbalik',
            pesan: 'The image is far bigger than the tree? The ratio is upside down. The screen is much closer to the hole than the tree is, so the image is much smaller.',
          },
          { nilai: 400, miskonsepsi: 'rasio-10^k', pesan: 'The digits are right, but the unit is off by a factor of 100. The screen is 20 cm away, not 20 m.' },
          {
            nilai: 600,
            miskonsepsi: 'mis.citra-seukuran-benda',
            pesan: 'That is the height of the tree itself. The image matches the object\'s size only when the screen is as far from the hole as the object is.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-pohon-a',
      judul: 'Circles Under a Tree',
      prompt: 'The circles of light on the ground under the tree. Where does the round shape come from?',
      opsi: [
        {
          id: 'celah-bulat',
          teks: 'Gaps in the leaves that happen to be round',
          benar: false,
          miskonsepsi: 'mis.lubang-menentukan-bentuk',
          umpanBalik: 'Leaf gaps come in all shapes, yet the circles are always round. Like the star hole in the demo: the shape of the hole loses to the shape of the source.',
        },
        { id: 'matahari', teks: 'The round Sun; each small gap works like a pinhole', benar: true },
        {
          id: 'menyebar',
          teks: 'Light always spreads out into circles',
          benar: false,
          miskonsepsi: 'mis.cahaya-mengisi-ruang',
          umpanBalik: "A torch spot on a wall can be oval or angular, depending on the torch's glass. The circles under a tree are always round because their source is round.",
        },
        {
          id: 'bayang-daun',
          teks: 'The round shadows of leaves',
          benar: false,
          miskonsepsi: 'mis.bayangan-bayang-bayang',
          umpanBalik: 'The circles are bright, not dark. The shadow is the dark part; the bright circles are images of the Sun.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-pohon-b',
      judul: 'During an Eclipse',
      prompt: 'During a partial solar eclipse, the Moon covers part of the Sun. What do the circles under the tree turn into?',
      opsi: [
        { id: 'sabit', teks: "Crescents, flipped compared with the Sun's crescent", benar: true },
        {
          id: 'tetap',
          teks: 'Still round, only dimmer',
          benar: false,
          miskonsepsi: 'mis.lubang-menentukan-bentuk',
          umpanBalik: 'Dimmer, yes. But every circle is a picture of the Sun; if the Sun is a crescent, so is its picture.',
        },
        {
          id: 'hilang',
          teks: 'They all disappear',
          benar: false,
          umpanBalik: 'The Sun is only partly covered, so light still gets through the gaps in the leaves, and its shape follows the part of the Sun that is left.',
        },
      ],
    },
  ],
  explanation:
    'A small hole lets through a thin beam from each point of the object; the beams travel in straight lines and cross at the hole, so the picture on the screen is upside down. This picture is a real image. The shape of the hole only decides the shape of each small patch; a big hole makes the picture bright but blurry, and a hole that is too small makes it blurry again because light spreads out at the hole. The size of the picture follows two matching triangles: the screen is 30 m ÷ 20 cm = 150 times closer to the hole than the tree, so the tree\'s image is 150 times shorter, 6 m ÷ 150 = 4 cm.',
  eksperimenRumah: {
    langkah:
      'A shoebox pinhole camera. Cut a hole (about 1 cm) in one end of the box, cover it with aluminium foil, and prick the foil with a needle. At the other end, cut a window and cover it with tracing paper or a thin white plastic bag. Cover your head and the box with a dark sarong or towel, point the hole at a bright window, and look at the screen. Guess first: is the picture upright or upside down?',
    keselamatan:
      "Do not point the camera at the Sun and look through the hole. Looking at the Sun's image on the tracing paper is safe; looking at the Sun is not. Take care with the needle and craft knife; young children should have an adult with them.",
  },
} as const satisfies Terjemahan<typeof lessonO07>
