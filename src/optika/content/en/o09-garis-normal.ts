import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { diagO09, lessonO09 } from '../o09-garis-normal.js'

export const lessonO09En = {
  node: 'opt.O09',
  title: 'The Normal',
  judulLatihan: 'Exercise: Place the Normal',
  pengait: 'Two people measure how steeply a torch beam hits the same mirror. One says 30°, the other says 60°. Neither protractor is broken.',
  peraga: {
    label: 'Demo: The Back of a Spoon',
    pemicu: 'On this curved surface, we put a line square to the surface at three different points. The three lines will…',
    opsiTebakan: [
      { id: 'sejajar-atas', teks: 'All be parallel, pointing straight up' },
      { id: 'menyebar', teks: 'Fan out, each pointing away from the inside of the curve' },
      { id: 'berkumpul', teks: 'Meet at one point in front of the surface' },
      { id: 'tidak-bisa', teks: 'Cannot be placed, because the surface is not straight' },
    ],
    umpanBalikTebakan: {
      'sejajar-atas':
        'On a flat floor, a square line does point straight up, so it is natural for "square" and "up" to feel the same. On a tilted or curved surface, they part ways.',
      menyebar: 'Right. On the back of a spoon, each square line points its own way, fanning out like the ribs of a fan.',
      berkumpul: 'That happens on the inside of the spoon (the hollow side). We are on its back (the bulging side), so the lines move apart.',
      'tidak-bisa': 'Zoom in close enough and a tiny piece of the curve is almost straight. The square line is placed against that tiny piece.',
    },
    tombolUngkap: 'Put square lines at three points',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The lines fan out',
    tantangan: 'Move the hit point to five places. At each one, turn the needle until it is square to the surface.',
    titikKiri: 'Move the hit point left',
    titikKanan: 'Move the hit point right',
    labelTitik: 'Hit point',
    labelJarum: 'Needle',
    putarKiri: 'Turn the needle anticlockwise',
    putarKanan: 'Turn the needle clockwise',
    diputar: 'turned {x}° from the surface',
    siku: 'square, like the corner of a book',
    perbesar: 'Zoom in on the point',
    judulPerbesar: 'Zoomed in: a tiny piece of the surface is almost straight',
    tampilkanSemua: 'Show all the square lines',
    sudahSiku: 'Square so far at point:',
    ringkasan: {
      titik: 'Hit point {n} of 5.',
      jarum: 'The needle is turned {x}° from the surface.',
      siku: 'The needle is square to the surface.',
    },
  },
  sesudahPeraga: [
    'A line that is square to the surface at the point where the light hits is called the normal. Careful: in everyday speech "normal" means ordinary or usual. Here it means something else entirely: perpendicular to the surface at that point. Not straight up to the sky, and not a line already drawn on the mirror. You have to put it there yourself.',
    'Why bother? Because an angle needs a reference. An angle is how far one line is turned from another. A protractor measures that turn, and 90° is a square turn, like the corner of a book. The two people in the opening measured from different references: one from the mirror\'s surface (30°), the other from the normal (60°). Both were right, and the two always add up to 90°.',
    'Physics agrees to use the normal, because the normal stays clear even on a curved surface, like the back of the spoon. From now on, every angle in optics is measured from the normal.',
  ],
  description: 'Guess first, then turn the needle on the back of the spoon until it is square to the surface.',
  latihan: [
    { kind: 'khusus', id: 'diag-normal-datar', judul: 'A Tilted Mirror' },
    { kind: 'khusus', id: 'diag-normal-cekung', judul: 'Inside a Bowl' },
    {
      kind: 'pg',
      id: 'pg-arti-normal',
      judul: 'What "Normal" Means',
      prompt: 'In physics, "the normal" at a point on a mirror means…',
      opsi: [
        {
          id: 'biasa',
          teks: 'The usual, ordinary line',
          benar: false,
          miskonsepsi: 'mis.leksikal-normal',
          umpanBalik: 'That is its everyday meaning. Physics borrows the same word for something else: perpendicular.',
        },
        { id: 'siku', teks: 'The line perpendicular to the surface at that point', benar: true },
        {
          id: 'vertikal',
          teks: 'A line pointing straight up',
          benar: false,
          miskonsepsi: 'mis.normal-selalu-vertikal',
          umpanBalik: 'Only the same when the surface is level.',
        },
        {
          id: 'sejajar',
          teks: 'A line parallel to the surface',
          benar: false,
          miskonsepsi: 'mis.sudut-ke-permukaan',
          umpanBalik: 'That is the surface itself. The normal crosses it at a right angle.',
        },
      ],
    },
  ],
  explanation:
    'The normal is the line perpendicular to the surface at the point where the light hits. It does not always point straight up: on a tilted mirror, the normal tilts too; on a curved surface, the normal at each point points a different way. The normal is set by the surface alone, not by the light, and it is drawn on the side the light comes from. Every angle in optics is measured from this line.',
  eksperimenRumah: {
    langkah:
      'An ungraded reflection: find three curved surfaces at home (a spoon, a water jug, a helmet). At one point on each, which way does the normal point? Hold a pencil square to the surface to check.',
    keselamatan: 'Use the blunt end of the pencil, and do not press hard on glass or on a helmet.',
  },
} as const satisfies Terjemahan<typeof lessonO09>

export const diagO09En = {
  umum: {
    putarKiri: 'Turn the line anticlockwise',
    putarKanan: 'Turn the line clockwise',
    periksa: 'Check',
    tepat: 'Correct! Your line is square to the surface at that point.',
    petunjuk: 'Protractor: your line is turned {x}° from the surface.',
    percobaan: 'attempts',
    labelGaris: 'your line',
    labelCahaya: 'light',
  },
  datar: {
    prompt: 'A flat mirror is tilted 30° from the floor. A beam of light hits it at point P. Turn the line at P until it is the normal.',
    judulSvg: 'A mirror tilted 30° from the floor, with a beam of light hitting point P',
    spek: {
      kind: 'pasang-garis',
      langkah: 15,
      kunci: 120,
      kosakataTertutup: ['normal-di-titik-datang'],
      dimensiDinilai: ['jumlah', 'arah'],
      meleset: [
        {
          arah: 90,
          kode: 'vertikal',
          miskonsepsi: 'mis.normal-selalu-vertikal',
          pesan: 'Your line points straight at the ceiling. On a flat floor that would be the normal, but the mirror is tilted 30°, so the normal tilts 30° too.',
        },
        { arah: 30, kode: 'sepanjang-cermin', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: "Your line lies along the mirror's surface. The normal crosses the surface at a right angle." },
        { arah: 210, kode: 'sepanjang-cermin', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: "Your line lies along the mirror's surface. The normal crosses the surface at a right angle." },
        {
          arah: 165,
          kode: 'searah-sinar',
          miskonsepsi: 'mis.normal-sama-dengan-sinar',
          pesan: 'Your line follows the beam. The normal does not depend on the light; it is set by the surface alone.',
        },
        {
          arah: 300,
          kode: 'ke-balik-cermin',
          pesan: 'Your line is square, but it points behind the mirror. In optics, the normal is drawn on the side the light comes from.',
        },
      ],
      pesanLainnya: 'Check the protractor: the angle between your line and the mirror must be 90°.',
    },
  },
  cekung: {
    prompt: "Now on the inside of a bowl (the hollow side). Light hits point Q, near the bowl's rim. Place the normal at Q.",
    judulSvg: 'A cross-section of a hollow bowl, with light hitting point Q near its rim',
    spek: {
      kind: 'pasang-garis',
      langkah: 15,
      kunci: 135,
      kosakataTertutup: ['normal-di-titik-datang'],
      dimensiDinilai: ['jumlah', 'arah'],
      meleset: [
        {
          arah: 90,
          kode: 'vertikal',
          miskonsepsi: 'mis.normal-satu-arah',
          pesan: 'At the bottom of the bowl, the normal does point straight up. Near the rim, the surface is tilted, so the normal is tilted too. Picture a tiny piece of the surface at Q as a small flat mirror.',
        },
        {
          arah: 315,
          kode: 'keluar',
          pesan: 'Your line is square, but it points into the wall of the bowl. In optics, the normal is drawn on the side the light comes from.',
        },
        { arah: 45, kode: 'sepanjang-permukaan', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: "Your line just touches the bowl's surface. The normal crosses the surface at a right angle." },
        { arah: 225, kode: 'sepanjang-permukaan', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: "Your line just touches the bowl's surface. The normal crosses the surface at a right angle." },
        {
          arah: 105,
          kode: 'searah-sinar',
          miskonsepsi: 'mis.normal-sama-dengan-sinar',
          pesan: 'Your line follows the beam. The normal does not depend on the light; it is set by the surface alone.',
        },
      ],
      pesanLainnya: 'Check the protractor: the angle between your line and the tiny piece of surface at Q must be 90°.',
    },
  },
} as const satisfies Terjemahan<typeof diagO09>
