import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO37 } from '../o37-lensa-cekung.js'

export const lessonO37En = {
  node: 'opt.O37',
  title: 'Diverging Lenses',
  judulLatihan: 'Exercise: Diverging Lenses',
  pengait: 'A lens from short-sighted glasses, a candle, and a screen. You may put the candle anywhere.',
  peraga: {
    label: 'Demo: Find the Image',
    pemicu: 'Is there any candle position where this diverging lens forms a sharp image on the screen?',
    opsiTebakan: [
      { id: 'dekat', teks: 'yes, if the candle is very close to the lens' },
      { id: 'jauh', teks: 'yes, if the candle is very far away' },
      { id: '2F', teks: 'yes, if the candle is exactly at 2F' },
      { id: 'tidak-ada', teks: 'there is no such position' },
    ],
    umpanBalikTebakan: {
      dekat: 'That is converging-lens thinking, and even for a converging lens a candle that is too close gives no real image. A diverging lens never gives a meeting point on the right, wherever the candle is.',
      jauh: 'From a very distant candle the beam is almost parallel. The diverging lens still spreads it, as if from F on the left. No sharp point on the screen.',
      '2F': '2F is special for a converging lens. A diverging lens spreads the beam from any position, 2F included.',
      'tidak-ada': 'Right. Light from the candle is already spreading, and the diverging lens makes it spread more. There is no meeting point on the right.',
    },
    labelLilin: 'Candle distance',
    geserKiri: 'Move the candle away',
    geserKanan: 'Move the candle closer',
    cari: 'Auto search',
    menyapu: 'Screen sweeping 0–300 cm…',
    tidakAda: 'No sharp point (0–300 cm).',
    ajakanCari: 'Put the candle anywhere, then press "Auto search".',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'There is actually no such position',
    tantangan: 'Search in three regions: candle closer than F, between F and 2F, and further than 2F.',
    sudahDicoba: 'Regions searched:',
    daerah: {
      'dalam-F': 'closer than F',
      'F-2F': 'between F and 2F',
      'luar-2F': 'further than 2F',
    },
    labelLayar: 'screen',
    labelSemu: 'extensions meet here',
    keJauh: 'far',
    judulGambar: 'Candle, a −4 D diverging lens, and a screen that can sweep',
    meter: {
      judul: 'Vergence meter',
      V: 'V',
      P: 'P',
      VAksen: 'V′',
      menyebar: 'spreading',
      mengumpul: 'converging',
      xAksen: 'x′',
      takHingga: 'infinity (parallel)',
    },
    ringkasan: {
      lilin: 'Candle at',
      maya: 'No meeting point on the right; the extensions meet at',
    },
    khusus: {
      'diag-cekung': {
        prompt: 'Draw two special rays for the diverging lens (f = −20 cm), object 30 cm to the left. Mark the virtual extensions and choose where the image is.',
        umpanBalik: {
          'perpanjangan-hilang': 'The rays to the right spread out and never meet. Trace them back with dashed lines; where the extensions meet is the virtual image.',
        },
      },
    },
  },
  sesudahPeraga: [
    'A diverging lens spreads any beam that reaches it. Light from the candle is already spreading; the lens makes it spread more. In the language of the bars: a negative V plus a negative P is always negative, so there is never a meeting point on the right and no screen can catch anything.',
    'But if you look through the lens, you do see the candle: upright, smaller, and seeming closer than it really is. That is a virtual image, always between the focal point and the lens, on the candle\'s side. Wherever the candle goes, its image only moves inside that narrow region. "Concave" means "diverging" here only because the lens is glass in air. Remember the lens in the aquarium: shape alone does not decide. Later, a concave mirror will do the opposite.',
  ],
  description: 'Guess first, search for a sharp image in three regions, then read the vergence bars.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-letak-cekung',
      judul: 'Where the Image Is',
      prompt: 'A −5.0 D lens (f = −20 cm). An object 30 cm to the left. Where is the image (signed distance)?',
      soal: {
        nilai: -0.12,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [{ nilai: 0.6, miskonsepsi: 'mis.f-negatif-dianggap-salah', pesan: 'A minus lens has a negative P: −5, not +5.' }],
        pesanKode: { 'tanda-terbalik': 'Negative V′ → the image is on the left, virtual.' },
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-m-cekung',
      judul: 'Magnification',
      prompt: 'For the previous question, what is m = V/V′?',
      placeholder: 'e.g. 0.5',
      soal: {
        nilai: 0.4,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: -0.4,
            miskonsepsi: 'mis.tanda-m',
            pesan: 'Negative divided by negative is positive. Positive means upright, as you see through short-sighted glasses.',
          },
        ],
        pesanBenar: 'Positive means upright; 0.4 means 0.4 times the size of the object.',
      },
    },
    { kind: 'khusus', id: 'diag-cekung', judul: 'Ray Diagram for a Diverging Lens' },
    {
      kind: 'pg',
      id: 'pg-kacamata-minus',
      judul: 'Short-Sighted Glasses',
      prompt: 'You read a newspaper through short-sighted glasses held 10 cm above the page. The letters look…',
      opsi: [
        { id: 'kecil-tegak', teks: 'smaller and upright', benar: true },
        {
          id: 'besar-tegak',
          teks: 'larger and upright',
          benar: false,
          miskonsepsi: 'mis.kacamata-memperbesar',
          umpanBalik: 'That is a magnifying glass (a plus lens). A minus lens spreads light, and its virtual image is smaller.',
        },
        { id: 'terbalik', teks: 'upside down', benar: false, umpanBalik: 'The image from a diverging lens is always upright: m = V/V′, negative over negative, positive.' },
        {
          id: 'tak-terlihat',
          teks: 'invisible, a diverging lens forms no image',
          benar: false,
          miskonsepsi: 'mis.cekung-tak-berbayangan',
          umpanBalik: 'A virtual image is still visible to the eye; it just cannot be caught on a screen.',
        },
      ],
    },
  ],
  explanation:
    'A diverging lens (negative P) makes an already spreading beam spread more: a negative V plus a negative P is always negative, so there is no real image. The image is always virtual, upright, smaller, between F and the lens on the object side. Example: −5 D, object at 30 cm: V = −3.33, V′ = −8.33, x′ = −0.12 m, m = +0.40.',
  eksperimenRumah: {
    langkah:
      'Borrow minus (short-sighted) glasses from anyone at home, and get a newspaper or a phone screen. Guess first, then look at the text through the lens while moving the glasses away from the page: does the text look smaller, larger, or the same? Then try to project a window onto paper as in the focal-point lesson: can you or can you not?',
    keselamatan: "Do not wear someone else's glasses for more than a few seconds. Hold the glasses by the edges.",
  },
} as const satisfies Terjemahan<typeof lessonO37>
