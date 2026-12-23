import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { diagO10, lessonO10 } from '../o10-sudut-datang-pantul.js'

export const lessonO10En = {
  node: 'opt.O10',
  title: 'The Angle of Incidence and the Angle of Reflection',
  judulLatihan: 'Exercise: Reading Angles from the Normal',
  pengait: 'You are holding a torch and a small mirror, and you want the reflection to land on a sticker on the wall.',
  peraga: {
    label: 'Demo: The Laser and the Protractor',
    pemicu: "The laser is turned until its beam almost skims along the mirror's surface. The protractor fixed to the normal will show an angle of incidence close to…",
    opsiTebakan: [
      { id: 'nol', teks: '0°' },
      { id: 'empat-lima', teks: '45°' },
      { id: 'sembilan-puluh', teks: '90°' },
      { id: 'tak-terukur', teks: "It can't be measured" },
    ],
    umpanBalikTebakan: {
      nol: "Measured from the mirror's surface, the angle is close to 0°, and that is how our eyes usually judge \"slant\". But this protractor sits on the normal, and from the normal the beam is almost 90°.",
      'empat-lima': 'A beam that almost skims the mirror is far from the normal. Look at the protractor: it reads almost 90°.',
      'sembilan-puluh': 'Right. Measured from the normal, a beam that almost skims the mirror has an angle of incidence of almost 90°.',
      'tak-terukur': 'As long as the beam still hits the mirror, the angle can be measured. It is just very large.',
    },
    tombolUngkap: 'Turn the laser until it almost skims',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The protractor reads 85°',
    tantangan: '(1) Turn the laser until the angle of incidence is 40°. (2) Then make the angle of incidence 0°. What happens to the reflection?',
    labelLaser: 'Laser',
    putarKiri: 'Turn the laser away from the normal by',
    putarKanan: 'Turn the laser towards the normal by',
    sasaran40: 'angle of incidence 40°',
    sasaran0: 'angle of incidence 0°',
    sudahTercapai: 'Targets:',
    balikKeLaser: 'The beam bounces straight back into the laser.',
    labelNormal: 'normal',
    labelDatang: 'incoming ray',
    labelPantul: 'reflected ray',
    ringkasan: 'Angle of incidence {x}°, measured from the normal.',
  },
  sesudahPeraga: [
    'There are two angles we always measure at a mirror, and both are measured from the normal. The angle of incidence is the angle between the incoming ray and the normal. The angle of reflection is the angle between the reflected ray and the normal.',
    'Because the reference is the normal, the numbers sometimes feel back to front. A beam that almost skims the mirror has an angle of incidence of almost 90°. A beam that falls straight down has an angle of incidence of zero, and it bounces straight back where it came from.',
    'A real protractor has two rows of numbers, one running from the left and one from the right. Make sure its zero line sits on the normal, then read the row that starts at zero on that line. The most common mistake in school optics is not a calculation error, but measuring from the mirror\'s surface instead of from the normal.',
  ],
  description: 'Guess first, then turn the laser and read its angle on the protractor fixed to the normal.',
  latihan: [
    { kind: 'khusus', id: 'diag-label-sudut', judul: 'Stick On the Angle Labels' },
    {
      kind: 'num-satuan',
      id: 'num-dari-permukaan',
      judul: 'From the Surface to the Normal',
      prompt: "A beam of light hits a mirror at 35° to the mirror's surface. What is the angle of incidence?",
      placeholder: 'e.g. 30°',
      soal: {
        nilai: 55,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0.5,
        modeSatuan: 'ketat',
        satuanDiterima: ['°', 'derajat', 'deg'],
        jebakan: [
          {
            nilai: 35,
            miskonsepsi: 'mis.sudut-ke-permukaan',
            pesan: 'The 35° is from the surface. From the surface to the normal is always 90°, so how much is left to the normal?',
          },
          { nilai: 145, miskonsepsi: 'mis.sudut-tumpul', pesan: 'That is the obtuse angle on the other side. The angle of incidence is always between 0° and 90°.' },
          { nilai: 70, miskonsepsi: 'mis.sudut-digandakan', pesan: 'You doubled the 35°. That is not the angle of incidence.' },
        ],
      },
    },
    { kind: 'khusus', id: 'num-busur-rina', judul: "Rina's Protractor" },
  ],
  explanation:
    'The angle of incidence is the angle between the incoming ray and the normal; the angle of reflection is the angle between the reflected ray and the normal. Both are always between 0° and 90°. If you know the angle to the surface, the angle from the normal is 90° minus that angle. On a protractor, read the row of numbers that starts at zero exactly on your reference line.',
  eksperimenRumah: {
    langkah:
      'Print or draw a protractor on paper (a half circle with a line every 10°). Stand a small mirror upright on its straight edge. Make a narrow beam: cover your phone torch with card that has a 2 mm slit. Aim the beam at the centre of the mirror at 30°, 50° and 70° from the normal, and mark the reflected beam with a pencil. Write down the three angles of reflection. Each one should sensibly be between 0° and 90°.',
    keselamatan:
      "A slit-covered phone torch is enough. If you use a laser pointer: only with an adult supervising, never towards anyone's eyes, and block the reflected beam with a book so it cannot bounce into a face.",
  },
} as const satisfies Terjemahan<typeof lessonO10>

export const diagO10En = {
  label: {
    prompt:
      'This mirror is tilted at 20°. The normal, the incoming ray and the reflected ray are drawn, with four angle arcs a, b, c, d. Stick the labels "angle of incidence" and "angle of reflection" on the right arcs.',
    judulSvg: 'A mirror tilted at 20° with the normal, the incoming ray, the reflected ray, and four arcs a to d',
    labelDatang: 'Angle of incidence',
    labelPantul: 'Angle of reflection',
    periksa: 'Check',
    tepat: 'Correct! Both are measured from the normal.',
    spek: {
      kind: 'label-sudut',
      kosakataTertutup: ['a', 'b', 'c', 'd'],
      dimensiDinilai: ['identitas'],
      busur: ['a', 'b', 'c', 'd'],
      kunci: { datang: 'a', pantul: 'c' },
      meleset: [
        {
          untuk: 'datang',
          pilih: 'b',
          kode: 'ke-permukaan',
          miskonsepsi: 'mis.sudut-ke-permukaan',
          pesan: "Arc b is measured from the mirror's surface. The angle of incidence is always measured from the normal, the dash-dot line.",
        },
        {
          untuk: 'datang',
          pilih: 'd',
          kode: 'antar-sinar',
          miskonsepsi: 'mis.sudut-datang-antar-sinar',
          pesan: 'That is the angle between the two rays. It equals the angle of incidence plus the angle of reflection, so it is too big.',
        },
        { untuk: 'datang', pilih: 'c', kode: 'tertukar', pesan: 'Arc c is on the side of the reflected ray. The angle of incidence is on the side of the incoming ray.' },
        {
          untuk: 'pantul',
          pilih: 'd',
          kode: 'antar-sinar',
          miskonsepsi: 'mis.sudut-datang-antar-sinar',
          pesan: 'That is the angle between the two rays. It equals the angle of incidence plus the angle of reflection, so it is too big.',
        },
        {
          untuk: 'pantul',
          pilih: 'b',
          kode: 'ke-permukaan',
          miskonsepsi: 'mis.sudut-ke-permukaan',
          pesan: "Arc b is measured from the mirror's surface, and it is on the incoming ray's side. The angle of reflection is measured from the normal, on the reflected ray's side.",
        },
        { untuk: 'pantul', pilih: 'a', kode: 'tertukar', pesan: 'Arc a is on the side of the incoming ray. The angle of reflection is on the side of the reflected ray.' },
      ],
      pesanSama: 'One arc cannot be both angles at once. The angles of incidence and reflection are on different sides of the normal.',
      pesanBelum: 'Stick on both labels first.',
      pesanLainnya: 'Look for the arc between a ray and the normal.',
    },
  },
  rina: {
    prompt:
      "Rina put the zero line of her protractor on the mirror's surface instead of on the normal. The incoming ray passes the 62 mark on her protractor. What is the true angle of incidence?",
    judulSvg: "Rina's protractor with its zero line on the mirror's surface; the incoming ray passes 62 on one row and 118 on the other",
    placeholder: 'e.g. 30°',
    soal: {
      nilai: 28,
      satuan: '°',
      toleransiRelatif: 0,
      toleransiMutlak: 0.5,
      modeSatuan: 'ketat',
      satuanDiterima: ['°', 'derajat', 'deg'],
      jebakan: [
        {
          nilai: 62,
          miskonsepsi: 'mis.sudut-ke-permukaan',
          pesan: "That is what Rina's protractor reads, measured from the surface. From the normal, it is 90° minus that.",
        },
        {
          nilai: 118,
          miskonsepsi: 'mis.salah-deret-busur',
          pesan: 'You read the other row of numbers. The protractor has two rows; the one starting at zero on the surface gives 62.',
        },
      ],
    },
  },
} as const satisfies Terjemahan<typeof diagO10>
