import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO31 } from '../o31-prisma-dispersi.js'

export const lessonO31En = {
  node: 'opt.O31',
  title: 'Prisms and the Colours of Light',
  judulLatihan: 'Exercise: Colours and the Prism',
  pengait: 'White light from a torch enters a triangular piece of glass, and a rainbow appears on the wall.',
  peraga: {
    label: 'Demo: The Prism and Three Lamps',
    pemicu: 'Now the source is changed to a red lamp only. On the wall you will see…',
    opsiTebakan: [
      { id: 'pelangi', teks: 'A full rainbow, because the prism makes colours' },
      { id: 'merah', teks: 'Only a red spot' },
      { id: 'dekat-merah', teks: 'Red plus orange and yellow (the colours "next to" red)' },
      { id: 'kosong', teks: 'Nothing, because a prism needs white light' },
    ],
    umpanBalikTebakan: {
      pelangi: 'The rainbow does seem to be "born" inside the prism, so this is a natural guess. But red light in, only red light out. The prism does not make colours.',
      merah: 'Right. Red in, red out.',
      'dekat-merah': 'A prism does not shift a colour into its neighbours. Only red appears, exactly what went in.',
      kosong: 'The prism still bends red light; it just has no other colours to separate. A red spot appears on the wall.',
    },
    belumTebak: 'Guess first, then change the lamp.',
    labelSumber: 'Lamp',
    sumber: { putih: 'white', merah: 'red only', hijau: 'green only' },
    tombolPasang: 'Add a second prism upside down',
    tombolLepas: 'Remove the second prism',
    labelPembesar: 'Spread magnifier ×10',
    peringatanPembesar: 'Exaggerated so you can see it; the real spread is 10× narrower.',
    judulDinding: 'The wall, seen up close',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'Only a red spot',
    labelModel: 'Model: the n of glass for each colour comes from a table (red 1.514 … violet 1.530); one ray is drawn per colour.',
    tantangan: 'Challenge: send white light in, split the colours, then make it white again.',
    tantanganSelesai: 'White again. The second prism undoes the work of the first.',
    keadaanDinding: {
      pelangi: 'on the wall: a band of colours',
      satu: 'on the wall: a single coloured spot',
      putih: 'on the wall: a white spot',
    },
    urutan: {
      prompt: 'Put the colour cards in order from least bent by the prism to most bent.',
      awal: 'least',
      akhir: 'most',
      warna: { merah: 'red', jingga: 'orange', kuning: 'yellow', hijau: 'green', biru: 'blue', ungu: 'violet' },
      naik: 'Move up',
      turun: 'Move down',
      umpanBalik: {
        terbalik: 'Right order, wrong way round. The colour with the largest n bends the most: violet.',
        hampir: 'Nearly. It is the rainbow order: red, orange, yellow, green, blue, (indigo), violet.',
        salah: 'Not yet. Look again at the band on the wall in the demo: which colour stays closest to the original direction, and which goes furthest?',
      },
    },
  },
  sesudahPeraga: [
    'Red light in, red light out. No new colours. So the rainbow colours were inside white light from the start; the prism only separates them. Here is how: the n of glass is slightly different for each colour. For red it is about 1.514, for violet about 1.530. Violet is bent the most, red the least, and the rest in order between them. The second, upside-down prism bends each colour back by the same amount, so they all meet again as white.',
    'Isaac Newton did a similar experiment in 1666. One more thing: our ray model can state that n differs by colour, but it cannot explain why. For that, light has to be treated as a wave. That is the first limit of this model we have met in Unit 3.',
  ],
  description: 'Guess first, change the lamp, then add a second prism upside down.',
  latihan: [
    { kind: 'khusus', id: 'urutan-warna', judul: 'Order of Bending' },
    {
      kind: 'pg',
      id: 'pg-penyaring',
      judul: 'A Green Filter',
      prompt: 'White light passes through a green filter, then through a prism. On the wall you see…',
      opsi: [
        {
          id: 'pelangi-hijau',
          teks: 'A full rainbow, but greenish',
          benar: false,
          miskonsepsi: 'mis.prisma-menciptakan-warna',
          umpanBalik: 'The green filter removed the other colours before the light reached the prism. A prism cannot separate colours that are not there.',
        },
        { id: 'hijau', teks: 'Only green', benar: true },
        {
          id: 'kebalikan',
          teks: 'Green and its opposite colours (violet/red)',
          benar: false,
          miskonsepsi: 'mis.prisma-menggeser-warna',
          umpanBalik: 'A prism does not add a "partner" to a colour. In the demo, a green-only lamp gave a green spot only.',
        },
        {
          id: 'putih',
          teks: 'White',
          benar: false,
          umpanBalik: 'White needs all the colours together. After the green filter, only green is left.',
        },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-sebaran',
      judul: 'How Small Is the Spread?',
      prompt: 'White light enters glass from air at 45°. The glass has n = 1.514 for red and 1.530 for violet. What is the difference between the red and violet refracted angles? (The "angle from sine" tool is below the exercises.)',
      placeholder: 'e.g. 1.5°',
      soal: {
        nilai: 0.316,
        satuan: '°',
        toleransiMutlak: 0.06,
        jebakan: [
          { nilai: 27.84, toleransiRelatif: 0.006, miskonsepsi: 'mis.satu-sudut-bukan-selisih', pesan: 'That is one of the angles. The question asks for the difference.' },
          { nilai: 27.53, toleransiRelatif: 0.006, miskonsepsi: 'mis.satu-sudut-bukan-selisih', pesan: 'That is one of the angles. The question asks for the difference.' },
        ],
      },
    },
  ],
  explanation:
    'White light is a mixture of colours. The refractive index of glass is slightly different for each colour (red 1.514 … violet 1.530), so every surface bends each colour slightly differently: violet the most, red the least. A prism separates colours that are already there; it does not make new ones, and a second, upside-down prism brings them back together. The spread is small (at 45°, about 0.3° per surface); a prism rainbow looks wide because the wall is far away and the light bends twice.',
  eksperimenRumah: {
    langkah:
      'Pick one: (a) a clear glass full of water on a windowsill in morning or evening sun, with white paper on the floor; (b) an old CD or DVD and a torch; (c) a water spray with the sun behind your back. Find the rainbow, then note the order of the colours from edge to edge. On a CD the order may be reversed; that is fine.',
    keselamatan:
      'Never look straight at the sun, not even through a glass, a prism or a CD. Look at the rainbow on the paper or the wall, not at its source. Put a glass somewhere stable; use a clear plastic cup if small children are around.',
  },
} as const satisfies Terjemahan<typeof lessonO31>
