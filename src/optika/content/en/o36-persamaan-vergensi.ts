import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO36 } from '../o36-persamaan-vergensi.js'

export const lessonO36En = {
  node: 'opt.O36',
  title: 'Adding Dioptres: Where Does the Image Land?',
  judulLatihan: 'Exercise: The Lens Equation as Addition',
  pengait: "You want the candle's image to land sharp on a screen that is fixed in place. The lens cannot move either; only the candle can.",
  peraga: {
    label: 'Demo: The Screen That Must Not Move',
    pemicu: 'The candle is moved from far away towards the lens. The point where the rays meet (the sharp image) moves…',
    opsiTebakan: [
      { id: 'mendekat', teks: 'towards the lens' },
      { id: 'menjauh', teks: 'away from the lens' },
      { id: 'diam-F', teks: 'nowhere: it stays at the focal point F′, because the image is always at the focus' },
      { id: 'ke-kiri', teks: 'to the left, past the lens' },
    ],
    umpanBalikTebakan: {
      mendekat: 'It is natural to think the image comes closer along with the candle. But light from a nearby candle spreads more, so the lens needs a longer distance to gather it: the meeting point runs away.',
      menjauh: 'Right. The closer the candle, the more its light spreads, and the further away the meeting point, until it runs off to infinity when the candle is exactly at F.',
      'diam-F': 'F′ is only where a PARALLEL beam meets (a very distant candle). For a closer candle, the meeting point moves away from F′.',
      'ke-kiri': 'As long as the candle is outside F, the meeting point stays on the right and actually moves away. Only when the candle goes inside F does the real meeting point vanish, and the extensions meet on the left.',
    },
    labelLilin: 'Candle position',
    geserKiri: 'Move the candle away from the lens',
    geserKanan: 'Move the candle towards the lens',
    ajakanGeser: 'Move the candle towards the lens and follow the meeting point.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The meeting point actually moves away',
    tantangan: 'Challenge: move the candle until the image is sharp exactly on the screen. Also try bringing the candle inside F.',
    tajam: 'Sharp on the screen!',
    sudahDicoba: 'Tried so far:',
    syaratTajam: 'sharp on the screen',
    syaratDalamF: 'candle inside F (negative V′)',
    labelLayar: 'screen',
    labelTitikTemu: 'meeting point',
    labelSemu: 'extensions meet here',
    keJauh: 'far',
    judulGambar: 'Candle, a +10 D converging lens, and a screen fixed at +25 cm',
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
      nyata: 'Real meeting point at',
      maya: 'No meeting point on the right; the extensions meet at',
      sejajar: 'The rays leave parallel; the meeting point is at infinity.',
    },
    struk: {
      judul: 'Where does V′ = V + P come from? (optional, not marked)',
      langkah: [
        'A ray from the candle hitting the lens at height h rises with slope −h·V (the beam spreads, V < 0, so the slope is positive).',
        'A thin lens lowers the slope by h·P; that is what "power" means.',
        'The slope after the lens is −h·V − h·P = −h·(V + P), so V′ = V + P, for every h at once.',
      ],
    },
  },
  sesudahPeraga: [
    'The bars you just watched are the lens equation, written as addition. Light from the candle spreads out; how strongly it spreads is called its vergence, V = 1 divided by the signed distance to the candle, in metres. The candle is on the left, so the distance is negative and V is negative. The lens adds its power: V′ = V + P. If V′ is positive, the beam converges to a point x′ = 1/V′ on the right: a real image. If V′ is negative, the beam is still spreading, as if from a point on the left: a virtual image.',
    'For the screen: −6 + 10 = +4, and 1/4 = 0.25 m. Magnification also comes from the bars: m = V/V′ = −6/4 = −1.5. The minus sign means upside down, not "smaller"; 1.5 means one and a half times larger. A negative sign here is not an "impossible distance", just "on the left of the lens". Other books sometimes use a different sign convention; the diagram is always the same.',
  ],
  description: 'Guess first, move the candle, then read the lens equation from three bars.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-bayangan-nyata',
      judul: 'Where the Real Image Is',
      prompt: 'A +5.0 D lens (f = 20 cm). A candle 50 cm to the left. Where is the image? Give a signed distance from the lens (positive = right).',
      soal: {
        nilai: 0.3333,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 0.1429, miskonsepsi: 'mis.tanda-V', pesan: 'Light from the candle spreads, so its V is negative: −2 D, not +2 D.' },
          { nilai: 0.03, miskonsepsi: 'mis.lupa-membalik', pesan: '+3 is V′ in dioptres. The image position is its reciprocal, 1/3 m.' },
          { nilai: 0.3, miskonsepsi: 'mis.f=s+s′', pesan: 'Distances are not simply added or subtracted. It is the dioptres that add.' },
          { nilai: 0.7, miskonsepsi: 'mis.f=s+s′', pesan: 'Distances are not simply added or subtracted. It is the dioptres that add.' },
        ],
        pesanKode: { 'satuan-hilang': 'If you meant 3: +3 is V′ in dioptres. The image position is its reciprocal, 1/3 m. Include the unit too.' },
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-perbesaran',
      judul: 'Magnification',
      prompt: 'For the candle and lens in the previous question, what is the magnification, m = V/V′?',
      placeholder: 'e.g. −1.5',
      soal: {
        nilai: -0.6667,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 0.6667, miskonsepsi: 'mis.tanda-m', pesan: 'A real image from a converging lens is always upside down, so m is negative.' },
          { nilai: -1.5, miskonsepsi: 'mis.m-terbalik', pesan: 'The other way round. m = V divided by V′.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-bayangan-maya',
      judul: 'A Virtual Image',
      prompt: 'A +4.0 D lens (f = 25 cm). A stamp is placed 20 cm to the left. Where is its image (signed distance)?',
      soal: {
        nilai: -1,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 1,
            miskonsepsi: 'mis.tanda-V-aksen',
            pesan: 'A negative V′ means the beam still spreads after the lens: no meeting point on the right. The image is virtual, on the left.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-tanda-m',
      judul: 'Reading the Sign of m',
      prompt: 'A calculation gives m = −0.4. The image is…',
      opsi: [
        { id: 'terbalik-04', teks: 'upside down and 0.4 times the size of the object', benar: true },
        { id: 'tegak-04', teks: 'upright and 0.4 times the size', benar: false, miskonsepsi: 'mis.m-negatif-diperkecil', umpanBalik: 'A minus sign on m always means upside down.' },
        {
          id: 'cm',
          teks: 'made smaller by 0.4 cm',
          benar: false,
          miskonsepsi: 'mis.m-bersatuan',
          umpanBalik: 'm compares two sizes, so it has no unit: 0.4 times, not 0.4 cm.',
        },
        {
          id: 'tidak-ada',
          teks: 'negative means there is no image',
          benar: false,
          miskonsepsi: 'mis.m-negatif-mustahil',
          umpanBalik: 'The negative sign here only tells direction: the image is upside down. It exists, like the upside-down candle on the screen in the demo.',
        },
      ],
    },
  ],
  explanation:
    'Vergence V = 1/(signed distance to the object, in metres); a real object on the left gives a negative V. The lens adds its power: V′ = V + P. The image position is x′ = 1/V′: positive means real, on the right; negative means virtual, on the left. Magnification m = V/V′: negative means upside down, |m| > 1 means larger. Example: +5 D, candle at 50 cm: V = −2, V′ = +3, x′ = +0.333 m, m = −0.67.',
  eksperimenRumah: {
    langkah:
      'You need a magnifier (its f already measured in the focal-point lesson), a phone screen showing a bright arrow, paper, and a ruler. Put the phone at 3 different distances (e.g. 2f, 3f, 5f), find the sharp image on the paper, and note the image distance. For each row, work out P = 1/x′ − V from your own data; the three values of P should differ by no more than 15%. If they differ more: was the image really at its sharpest, and did you measure from the middle of the magnifier? Do not use the phone camera to measure the image distance.',
    keselamatan: 'Do not point the magnifier at the Sun. Full phone-screen brightness is fine and not dangerous.',
  },
} as const satisfies Terjemahan<typeof lessonO36>
