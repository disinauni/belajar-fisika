import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO43 } from '../o43-teleskop.js'

export const lessonO43En = {
  node: 'opt.O43',
  title: 'The Telescope',
  judulLatihan: 'Exercise: The Two-Lens Telescope',
  pengait: 'Two magnifying glasses, one weak and one strong, are held in a line and pointed at a distant tower.',
  peraga: {
    label: 'Demo: Two Magnifiers Become a Telescope',
    pemicu: 'The objective makes a small, upside-down image of the tower inside the tube. What does the eyepiece do with that image?',
    opsiTebakan: [
      { id: 'membalik', teks: 'flips it back upright' },
      { id: 'lup', teks: 'treats it as an object and shows it like a magnifier' },
      { id: 'hilang', teks: 'nothing; that image has already vanished inside the tube' },
      { id: 'langsung', teks: 'magnifies the tower directly; the image in the tube plays no part' },
    ],
    umpanBalikTebakan: {
      membalik: 'This simple telescope actually shows the tower upside down. The eyepiece works like a magnifier, and a magnifier does not flip.',
      lup: 'Yes. The image from the first lens is the object for the second, like the glasses and the eye in #30.',
      hilang: 'Remember #25: a real image needs no screen. The rays meet in the air and carry on.',
      langsung: 'The eyepiece never "sees" the tower; all that reaches it is light from the image in the tube.',
    },
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'It turns out the eyepiece works like a magnifier',
    labelGambar: 'Objective, intermediate image inside the tube, eyepiece, and eye',
    labelJarak: 'Distance between the lenses',
    labelOkuler: 'Eyepiece',
    labelDiameter: 'Objective diameter',
    objektif: 'objective',
    okuler: 'eyepiece',
    mata: 'eye',
    bayanganAntara: 'image 1 = object 2',
    labelInset: 'What you see',
    tanpaTeleskop: 'without telescope',
    denganTeleskop: 'with telescope',
    judulUkuran: 'Apparent size of the tower',
    perbandingan: '×{M}',
    tantangan: 'Set the distance between the lenses so the tower is sharp for a relaxed eye.',
    tercapai: "Sharp: the intermediate image sits exactly at the eyepiece's F. The tower is upside down.",
    langkah2: 'Raise the magnification with ever stronger eyepieces, then change the width of the objective.',
    diLuarModel: 'beyond the ray model: diffraction',
    perbesaranKosong: 'Empty magnification: the two lamps only grow into blurry spots, with no new detail.',
    lampuTerpisah: 'The two lamps are separate.',
    lampuMenyatu: 'The two lamps merge into one spot.',
    bukaPanel7: 'Reopen the pinhole camera from #7',
    judulPanel7: 'Pinhole camera #7, hole 0.2 mm',
    kalimatPanel7: 'Hole too small: blurry. Objective too small: blurry. The same cause.',
    labelBercak7: 'ringed spot on the screen (±1 mm)',
    ringkasan: {
      jarak: 'Distance between the lenses',
      tajam: 'The tower is sharp.',
      kabur: 'The tower is blurred.',
    },
    khusus: {
      'diag-objektif': {
        prompt: 'Objective f = 40 cm. A small tree (the object) 2.0 m to the left of the objective. An eyepiece f = 5 cm sits 55 cm to the right of the objective. Stage 1: place two rays for the objective, choose the image\'s position and nature.',
        umpanBalik: {
          'perpanjangan-tak-perlu': 'These rays really meet to the right of the objective, so the lines are solid, not dashed.',
        },
      },
      'diag-okuler': {
        prompt: 'Stage 2: that image (50 cm to the right of the objective) becomes the object for the eyepiece, 5 cm in front of it. Place two rays for the eyepiece and choose where the final image is.',
        umpanBalik: {
          'wilayah-salah.sisi-benda-maya': "The intermediate image is exactly at the eyepiece's F, so the rays leave parallel and never meet, not even when extended. A relaxed eye sees it sharply.",
          'perpanjangan-tak-perlu': "The intermediate image is exactly at the eyepiece's F, so the rays leave parallel and never meet, not even when extended. A relaxed eye sees it sharply.",
        },
      },
    },
  },
  sesudahPeraga: [
    'A telescope is just two lenses and the same equation, used twice. The objective makes a real image of the tower inside the tube. That image does not vanish: it becomes the object for the eyepiece, which is nothing but the magnifier from #31. The magnification is not a sum but a ratio: M = f of the objective ÷ f of the eyepiece, and what gets magnified is the apparent size, not the tower.',
    'So why not keep raising the magnification? Because light is not only straight lines. Passing through a narrow opening, light spreads a little: diffraction. The objective is that opening. Beyond a certain point, more magnification only magnifies the blur. This is the pinhole in #7 that was too small. The pinhole camera, with no glass at all, and the telescope do the same thing: they choose which rays arrive. Big telescopes are built big so that they gather more light and blur less.',
  ],
  description: 'Guess first, set the distance between two lenses until the tower is sharp, then raise the magnification and find its limit.',
  latihan: [
    { kind: 'khusus', id: 'diag-objektif', judul: 'A Telescope on the Bench, Stage 1: Objective' },
    { kind: 'khusus', id: 'diag-okuler', judul: 'A Telescope on the Bench, Stage 2: Eyepiece' },
    {
      kind: 'cocok',
      id: 'cocok-perbesaran',
      judul: 'Telescope Magnification',
      prompt: 'Match each pair of lenses (objective f, eyepiece f) with its magnification.',
      golongan: [
        { id: 'm50', teks: '50×' },
        { id: 'm15', teks: '15×' },
        { id: 'm30', teks: '30×' },
        { id: 'm10', teks: '10×' },
        { id: 'm102', teks: '102×' },
        { id: 'm002', teks: '0.02×' },
      ],
      butir: [
        { id: 'p100-2', teks: '(100 cm, 2 cm)', kunci: 'm50', umpanBalik: { m102: 'Magnification is not a sum of focal lengths. It is a ratio: objective f divided by eyepiece f.', m002: 'Upside down: a telescope magnifies, so M > 1. The long objective goes on top.' } },
        { id: 'p60-4', teks: '(60 cm, 4 cm)', kunci: 'm15' },
        { id: 'p90-3', teks: '(90 cm, 3 cm)', kunci: 'm30' },
        { id: 'p70-7', teks: '(70 cm, 7 cm)', kunci: 'm10' },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-perbesaran-resep',
      judul: 'A Telescope from a Prescription (a)',
      prompt: "(a) Objective +1.25 D, eyepiece +25 D. What is the telescope's magnification?",
      soal: {
        nilai: 20,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 26.25, toleransiRelatif: 0.005, miskonsepsi: 'mis.perbesaran-dijumlahkan', pesan: 'Magnification is not a sum. It is a ratio: objective f divided by eyepiece f.' },
          { nilai: 0.05, toleransiRelatif: 0.01, miskonsepsi: 'mis.rasio-terbalik', pesan: 'Upside down: a telescope magnifies, so M > 1. The long objective goes on top.' },
          { nilai: 31.25, toleransiRelatif: 0.005, miskonsepsi: 'mis.kekuatan-dikalikan', pesan: 'Powers are not multiplied. Convert to f first, then compare.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-panjang-teleskop',
      judul: 'A Telescope from a Prescription (b)',
      prompt: '(b) For the same telescope, how long is it (the distance between the lenses) for a relaxed eye?',
      soal: {
        nilai: 84,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 76, toleransiRelatif: 0.005, miskonsepsi: 'mis.panjang-dikurangi', pesan: "The intermediate image must sit exactly at the eyepiece's F, on its near side. So the distance is objective f plus eyepiece f." },
          { nilai: 26.25, toleransiRelatif: 0.005, miskonsepsi: 'mis.dioptri-satuan-panjang', pesan: 'Dioptres are not centimetres. Convert to f first.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-teleskop-besar',
      judul: 'Why Big Telescopes Are Big',
      prompt: 'Magnification can be raised just by using a stronger eyepiece. So why are big telescopes built with the widest possible objective?',
      opsi: [
        {
          id: 'perbesaran',
          teks: 'so that the magnification is larger',
          benar: false,
          miskonsepsi: 'mis.perbesaran-selalu-menambah-detail',
          umpanBalik: "The objective's width does not appear in M = f_ob/f_ok. Remember stage 2: without a wide objective, high magnification only magnifies the blur.",
        },
        { id: 'cahaya-difraksi', teks: 'a wide objective gathers more light and makes the diffraction spot smaller, so the detail is finer', benar: true },
        {
          id: 'dekat-bintang',
          teks: 'so that the lens is closer to the stars',
          benar: false,
          miskonsepsi: 'mis.lebih-dekat-lebih-jelas',
          umpanBalik: 'A few metres mean nothing compared with the distance to a star. What matters is the width of the opening, not its position.',
        },
        {
          id: 'merusak-mata',
          teks: 'strong eyepieces damage the eye',
          benar: false,
          miskonsepsi: 'mis.okuler-merusak-mata',
          umpanBalik: 'An eyepiece is just a strong magnifier; it does not damage the eye. Remember stage 2: what limits detail is the width of the objective.',
        },
      ],
    },
    {
      kind: 'bebas',
      id: 'bebas-refleksi',
      judul: 'Reflection (not graded)',
      prompt: 'In two sentences, explain to someone at home why a pinhole that is too small and a telescope that is too small both give a blurry picture.',
    },
  ],
  explanation:
    "Objective f = 40 cm, tree 2.0 m away: V′ = −0.50 + 2.5 = +2.0 D, a real, upside-down image 50 cm behind the objective (between F′ and 2F′). That image is 5 cm in front of the f = 5 cm eyepiece, exactly at its F: V′ = −20 + 20 = 0, so the rays leave parallel. Magnification M = f_ob/f_ok; objective +1.25 D (80 cm) and eyepiece +25 D (4 cm): M = 20, length 84 cm. The objective's width does not change M, but it limits detail through diffraction.",
  eksperimenRumah: {
    langkah:
      'Use a weak lens (+1.5 to +2.5 D reading glasses, or a large long-focus magnifier) and a strong magnifier (f 3–6 cm) whose focal lengths you measured in #23, plus a tape measure. Stand near a window and point the weak lens at a distant tree or building. Hold the strong magnifier close to one eye, then slowly move it away from the weak lens until the tree looks sharp (and upside down!). Ask someone to measure the distance between the lenses, then compare it with f₁ + f₂ (a difference of about ±15 % is reasonable). If you still have the pinhole camera from #7, look through both in turn: both flip the picture for the same reason, straight lines that cross.',
    keselamatan:
      'NEVER point binoculars, a lens, or a magnifying glass at the sun, and never look at the sun through any lens: a single flash can blind permanently, without pain. Never leave a lens in sunlight (it can start a fire). Children under 12 only with adult supervision.',
  },
} as const satisfies Terjemahan<typeof lessonO43>
