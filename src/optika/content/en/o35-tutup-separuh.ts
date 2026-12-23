import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO35 } from '../o35-tutup-separuh.js'

export const lessonO35En = {
  node: 'opt.O35',
  title: 'Cover Half the Lens',
  judulLatihan: 'Exercise: Ray Diagrams for a Converging Lens',
  pengait: 'A magnifying glass projects a candle flame onto a wall, small and upside down. You cover the top half of the glass with card.',
  peraga: {
    idPred: 'pred-tutup-separuh',
    label: 'Demo: Card in Front of the Lens',
    pemicu: 'Card covers the top half of the lens. What happens to the image of the candle on the screen?',
    opsiTebakan: [
      { id: 'atas-hilang', teks: 'the top half of the image disappears' },
      { id: 'bawah-hilang', teks: 'the bottom half of the image disappears (because the image is upside down)' },
      { id: 'utuh-redup', teks: 'the whole image stays, only dimmer' },
      { id: 'hilang-semua', teks: 'the whole image disappears' },
    ],
    umpanBalikTebakan: {
      'atas-hilang':
        'That makes sense if you think with the three-ray diagram: the parallel ray goes through the top of the lens, so it is blocked. But look at the screen: the candle is still whole, only dimmer. Every point of the flame sends rays to the whole lens.',
      'bawah-hilang':
        'Clever: you remembered the image is upside down. But what is blocked is not "the top of the picture"; it is half of the rays from EVERY point of the candle. The other half still forms the whole candle.',
      'utuh-redup': 'Right. Every point of the flame still sends plenty of rays through the bottom half of the lens, so the image stays whole, just with less light.',
      'hilang-semua': 'Half the lens is still open, and light from every point of the candle still gets through there. The image is still there, just dimmer.',
    },
    labelKarton: 'Covering card',
    ajakanKarton: 'Lower the card until half the lens is covered.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The image actually stays whole',
    saklarSemua: 'Show all rays',
    tertutup: 'blocked, but there are plenty of other rays',
    tahapKedua: 'Now take the screen away. Does the image disappear with it?',
    tombolCabut: 'Remove the screen',
    sesudahCabut: 'The rays still meet in mid-air, in the same place. An eye behind that point still sees an upside-down candle. An image does not need a screen.',
    judulInsetLayar: 'On the screen',
    judulInsetMata: 'What the eye sees',
    kecerahan: 'brightness',
    sudahDicoba: 'Tried so far:',
    syaratKarton: 'card ≥ 50%',
    syaratLayar: 'screen removed',
    labelLilin: 'candle',
    labelLayar: 'screen',
    labelMata: 'eye',
    judulGambar: 'Candle, converging lens with a covering card, and a screen',
    ringkasan: {
      karton: 'The card covers',
      persen: 'percent of the lens. The image on the screen stays whole; its brightness is',
      dicabut: 'Screen removed; the rays still meet in mid-air.',
    },
    khusus: {
      'diag-antara-f-2f': {
        prompt: 'Converging lens f = 10 cm, object 15 cm to the left. Place two special rays, then choose where the image is and what it is like.',
        umpanBalik: {
          'sifat-salah.ukuran': 'Object between F and 2F: the rays meet far behind the lens and the image is larger than the object. Look at the arrow that forms.',
        },
      },
      'diag-dalam-f': {
        prompt: 'Same lens, object 6 cm to the left (inside F). Place two rays, mark extensions if needed, then choose the image\'s position and nature.',
        umpanBalik: {
          'perpanjangan-hilang': 'The rays to the right spread out and never meet. Trace them back with dashed lines; where the extensions meet is the virtual image.',
          'wilayah-salah.tak-hingga': 'There is one, but it is virtual: you see it by looking through the lens. That is how a magnifying glass works.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Every point of the candle flame sends light to the whole surface of the lens, not just to the three places drawn in books. Covering half the lens only removes half of the rays from each point. The remaining half still meet at the same place, so the whole image is still there, just with less light. The three special rays are a drawing tool, not a map of where light really goes.',
    'Second: a real image does not need a screen. The rays really do meet in the air, screen or no screen. A screen only catches them so they can be seen from anywhere. Moving the screen does not move the image; a screen in the wrong place just catches a blurry patch. If you chose "half the image disappears", you were thinking with the diagram, and the diagram is tempting. Now you know its limits.',
  ],
  description: 'Guess first, lower a card in front of the lens, then take the screen away.',
  latihan: [
    { kind: 'khusus', id: 'diag-antara-f-2f', judul: 'Object Between F and 2F' },
    { kind: 'khusus', id: 'diag-dalam-f', judul: 'Object Inside F' },
    {
      kind: 'cocok',
      id: 'cocok-posisi-sifat',
      judul: 'Object Position and Image',
      prompt: 'Match each object position with the image it produces (converging lens). If unsure, draw two rays. Do not memorise this table; you can rebuild it any time.',
      golongan: [
        { id: 'kecil', teks: 'real, upside down, smaller' },
        { id: 'sama', teks: 'real, upside down, same size' },
        { id: 'besar', teks: 'real, upside down, larger' },
        { id: 'maya', teks: 'virtual, upright, larger' },
      ],
      butir: [
        { id: 'luar-2f', teks: 'Further than 2F', kunci: 'kecil' },
        { id: 'di-2f', teks: 'Exactly at 2F', kunci: 'sama' },
        { id: 'f-2f', teks: 'Between F and 2F', kunci: 'besar' },
        { id: 'dalam-f', teks: 'Closer than F', kunci: 'maya' },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-layar-digeser',
      judul: 'Moving the Screen',
      prompt: "The candle's image is sharp on the screen. The screen is then moved 5 cm further from the lens. What happens?",
      opsi: [
        {
          id: 'ikut-pindah',
          teks: 'the image moves with it and stays sharp',
          benar: false,
          miskonsepsi: 'mis.layar-menggeser-bayangan',
          umpanBalik: 'The image is where rays meet, and that is set by the lens and the candle, not the screen. In the demo, removing the screen did not erase the meeting point.',
        },
        { id: 'tetap-kabur', teks: 'the image stays where it was; the screen now catches a blurry patch', benar: true },
        {
          id: 'hilang',
          teks: 'the image disappears completely',
          benar: false,
          miskonsepsi: 'mis.bayangan-butuh-layar',
          umpanBalik: 'The meeting point is still there in mid-air. The moved screen just cuts the beam in the wrong place, so it catches a blurry patch, not nothing.',
        },
        {
          id: 'maya',
          teks: 'the image becomes virtual',
          benar: false,
          miskonsepsi: 'mis.maya-tak-di-layar-saja',
          umpanBalik: 'Real or virtual depends on whether rays really meet, not on where the screen is. Here the rays still meet in the same place.',
        },
      ],
    },
  ],
  explanation:
    'Every point of an object sends rays to the whole lens, so covering part of the lens only dims the image; it does not cut it. A real image is where rays really meet, with or without a screen. Two special rays are enough to find where the image is and what it is like: an object between F and 2F gives a real, upside-down, larger image beyond 2F′; an object inside F gives a virtual, upright, larger image on the object side, found from the dashed extensions.',
  eksperimenRumah: {
    langkah:
      'You need a magnifying glass, a phone screen showing a bright arrow (safer than a candle), a wall or white paper, a piece of card, and a slightly dark room. Project the arrow onto the paper until it is sharp. Make your guess first and write it down, then cover the top half of the magnifier with card or your palm. Note: whole but dim, half missing, or gone completely?',
    keselamatan:
      'A phone screen (no flame) is recommended. If you use a candle: an adult lights it, keep it away from paper and curtains, have a glass of water ready, and never leave it unattended. Do not point the magnifier at the Sun.',
  },
} as const satisfies Terjemahan<typeof lessonO35>
