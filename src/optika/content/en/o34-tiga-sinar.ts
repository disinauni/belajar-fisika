import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO34 } from '../o34-tiga-sinar.js'

export const lessonO34En = {
  node: 'opt.O34',
  title: 'Out of Thousands of Rays, Three You Can Predict',
  judulLatihan: 'Exercise: Three Special Rays',
  pengait: 'The tip of a candle flame sends light in every direction. Some of it reaches a lens and gathers again behind it.',
  peraga: {
    label: 'Demo: A Fan of Rays',
    pemicu: 'How many rays from the flame tip hit the lens and help form the image of the flame tip?',
    opsiTebakan: [
      { id: 'satu', teks: '1' },
      { id: 'tiga', teks: '3' },
      { id: 'tak-terhitung', teks: 'countless' },
      { id: 'hanya-pusat', teks: 'none exactly; the image is formed only by rays through the middle of the lens' },
    ],
    umpanBalikTebakan: {
      satu: 'One ray is enough to show a direction, but the flame tip shines in every direction. Every ray that hits the lens joins in.',
      tiga: 'Understandable, since textbooks almost always draw three rays. But look at the fan: every ray that hits the lens meets at the same point. Those three are just the easy ones to draw.',
      'tak-terhitung': 'Right. Every ray that hits the lens, however many there are, meets at one point.',
      'hanya-pusat': 'The ray through the middle is the simplest, but not the only one. Rays through the edge of the lens also bend to exactly the same point.',
    },
    labelJumlah: 'Number of rays',
    ajakanGeser: 'Raise the number of rays to 200.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'Every one of them joins in',
    tantangan: 'Out of these 200 rays, touch the ones whose outgoing direction you can predict without calculating anything.',
    sebelumnya: 'Previous ray',
    berikutnya: 'Next ray',
    bukanIstimewa: 'Its direction can be calculated with Snell twice, but not predicted.',
    istimewa: {
      sejajar: 'parallel to the axis → through F′',
      fokus: 'through F → parallel to the axis',
      pusat: 'through the centre → straight on',
    },
    ditemukan: 'Found so far:',
    labelLilin: 'candle',
    judulGambar: 'Candle, converging lens, and a fan of rays from the flame tip',
    ringkasan: {
      jumlah: 'Number of rays:',
      bertemu: 'Every ray that hits the lens meets at one point on the right.',
      dipilih: 'Selected ray:',
    },
    khusus: {
      'diag-palet': {
        prompt: 'Converging lens, f = 10 cm. An arrow 25 cm to the left. Place two special rays from the arrow tip.',
        umpanBalik: {
          'sinar-kembar': 'Two parallel-to-axis rays from the same point are the same ray. Choose two different rules.',
          'perpanjangan-tak-perlu': 'These rays really meet to the right of the lens, so the lines are solid, not dashed.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Every ray from the flame tip that hits the lens meets the others at one point. That point is the image of the flame tip. Out of those thousands of rays, only three have directions you can predict without calculating: one arriving parallel to the axis leaves through the focal point F′; one arriving through F leaves parallel to the axis; one through the centre of the lens carries straight on, because at the middle of a thin lens the two surfaces are almost parallel.',
    'Any two of the three are enough to find where they meet. That is why books draw only three rays. But do not forget what you just saw: those three rays are chosen because they are easy, not because they are the only ones. The next lesson will test whether you really believe that.',
  ],
  description: 'Guess first, add more rays, then find the three rays whose direction you can predict.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-masuk-keluar',
      judul: 'In and Out',
      prompt: 'Match each ray arriving at a converging lens with how it leaves.',
      golongan: [
        { id: 'lewat-F-belakang', teks: 'leaves through F′' },
        { id: 'sejajar', teks: 'leaves parallel to the axis' },
        { id: 'lurus', teks: 'straight on, no bend' },
        { id: 'balik', teks: 'goes back along itself' },
      ],
      butir: [
        {
          id: 'datang-sejajar',
          teks: 'Arrives parallel to the axis',
          kunci: 'lewat-F-belakang',
          umpanBalik: {
            balik: 'A lens passes light on; it does not send it back. A parallel ray is bent towards F′ behind the lens.',
            sejajar: 'If it left still parallel, the lens would not bend anything. A converging lens bends a parallel ray towards F′.',
          },
        },
        {
          id: 'datang-F',
          teks: 'Arrives through F',
          kunci: 'sejajar',
          umpanBalik: {
            balik: 'A lens passes light on; it does not send it back.',
            'lewat-F-belakang': 'That is the rule for a ray arriving parallel. A ray through F is the reverse: it leaves parallel to the axis.',
          },
        },
        {
          id: 'datang-pusat',
          teks: 'Arrives heading for the centre of the lens',
          kunci: 'lurus',
          umpanBalik: {
            balik: 'A lens passes light on; it does not send it back.',
            'lewat-F-belakang': 'At the centre of a thin lens the two surfaces are nearly parallel, like a window pane. The ray carries on.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-pusat',
      judul: 'A Ray Through the Centre',
      prompt: 'A ray from the tip of an object heads exactly for the centre of a thin converging lens. It leaves…',
      opsi: [
        { id: 'lurus', teks: 'straight on, without bending', benar: true },
        {
          id: 'belok-F',
          teks: 'bending slightly towards F′',
          benar: false,
          miskonsepsi: 'mis.pusat-optik-membiaskan',
          umpanBalik: 'At the centre of a thin lens the front and back surfaces are nearly parallel, like a window pane. The ray shifts very slightly and keeps its direction.',
        },
        {
          id: 'sejajar',
          teks: 'parallel to the axis',
          benar: false,
          miskonsepsi: 'mis.palet-tertukar',
          umpanBalik: 'The ray that leaves parallel to the axis is the one that arrives through F. A ray to the centre is not bent.',
        },
        {
          id: 'berhenti',
          teks: 'stopped, because the centre is the thickest part',
          benar: false,
          miskonsepsi: 'mis.kaca-tebal-menghalangi',
          umpanBalik: 'Clear glass lets light through, however thick the middle is. In the demo the candle still forms an image through the centre.',
        },
      ],
    },
    { kind: 'khusus', id: 'diag-palet', judul: 'A Two-Ray Diagram' },
  ],
  explanation:
    'Every point of an object sends rays to the whole lens, and they all meet at one image point. To draw it, two of the three special rays are enough: parallel to the axis → through F′; through F → parallel to the axis; towards the centre → straight on. Those three are chosen because they are easy to predict, not because they are the only ones.',
} as const satisfies Terjemahan<typeof lessonO34>
