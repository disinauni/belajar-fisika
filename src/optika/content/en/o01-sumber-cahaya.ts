import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO01 } from '../o01-sumber-cahaya.js'

export const lessonO01En = {
  node: 'opt.O01',
  title: 'Things That Shine and Things That Are Lit',
  judulLatihan: 'Exercise: Who Makes Their Own Light?',
  pengait: 'On a full-moon night the yard is bright enough to walk across without a torch. The moon and the porch light are both bright. Are they bright in the same way?',
  peraga: {
    label: 'Demo: The Dark Room',
    pemicu: 'The room light is switched off. From the doorway, what can you still see?',
    opsiTebakan: [
      { id: 'cermin-kertas', teks: 'The mirror and the white paper' },
      { id: 'bola-kucing', teks: "The white ball and the cat's eyes" },
      { id: 'bara', teks: 'Only the glowing tip of the mosquito coil' },
      { id: 'tidak-ada', teks: 'Nothing at all' },
    ],
    umpanBalikTebakan: {
      'cermin-kertas':
        'Fair enough: with the light on, the mirror and the paper stand out most. But look at the view window: once the light goes off, both disappear. They were bright because of the lamp, not because of themselves.',
      'bola-kucing':
        "Many people think so, because cats' eyes really do shine at night. But that shine appears only when light hits them. In this room, none does.",
      bara: 'Right. Only the glowing tip is still visible.',
      'tidak-ada': 'The glowing tip is tiny, but it makes its own light, and that light is enough to reach your eye at the doorway.',
    },
    tombolMatikan: 'Switch off the light',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'Only the glowing tip was left',
    labelModel: 'Model: in this demo the glowing tip is too faint to light up anything else.',
    tantangan: 'Now you can use the torch. Make the cat, the ball and the paper visible from the doorway one at a time, without shining the torch at the doorway itself.',
    labelSenter: 'Torch',
    putarKiri: 'Turn the torch left',
    putarKanan: 'Turn the torch right',
    nyalakan: 'Switch the torch on',
    matikan: 'Switch the torch off',
    silau: 'Dazzled! That is torchlight straight into your eye, not light from an object.',
    judulPandang: 'What you see from the doorway',
    gelapTotal: 'dark',
    sudahTerlihat: 'Seen from the doorway so far:',
    nama: {
      cermin: 'mirror',
      kertas: 'white paper',
      bola: 'ping-pong ball',
      kucing: 'cat',
      bara: 'mosquito coil tip',
      lampu: 'lamp',
    },
    ringkasan: {
      lampuNyala: 'The room light is on. Every object is visible from the doorway.',
      lampuMati: 'The room light is off.',
      terlihat: 'Visible:',
      tidakAda: 'nothing',
    },
  },
  sesudahPeraga: [
    "When the light went off, only the glowing tip of the mosquito coil stayed visible. The mirror, the paper, the ball and the cat did not vanish. They simply stopped sending light to your eye, because no light was reaching them any more. The glowing tip is different: it makes its own light. Physics calls it a light source. The others are lit objects: they only pass on the light that falls on them. Cats' eyes are the same; they shine only when light hits them. The Moon belongs to the second group. It is bright because the Sun shines on it, just like the ball you lit with the torch.",
    'Be careful with the word bright. In everyday speech, "a bright room" sounds like a state the room is in, like warm or cool. In physics, bright means light is on the move: leaving a source, hitting objects, and some of it reaching your eye.',
  ],
  description: 'Guess first, switch off the light, then use the torch to make the objects visible again.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-golongan',
      judul: 'Source or Lit?',
      prompt: 'Match each object to its group.',
      golongan: [
        { id: 'sumber', teks: 'Makes its own light' },
        { id: 'diterangi', teks: 'Only passes on light that arrives' },
      ],
      butir: [
        { id: 'matahari', teks: 'The Sun', kunci: 'sumber' },
        {
          id: 'bulan',
          teks: 'The full Moon',
          kunci: 'diterangi',
          umpanBalik: {
            sumber: 'The Moon is the brightest thing in the night sky, but all of its light comes from the Sun. During a lunar eclipse, when the Earth blocks the Sun, the Moon dims.',
          },
        },
        {
          id: 'kunang',
          teks: 'A firefly',
          kunci: 'sumber',
          umpanBalik: { diterangi: 'Fireflies glow in a pitch-dark garden. Their bodies make light through a chemical reaction.' },
        },
        {
          id: 'layar-hp',
          teks: 'A phone screen that is on',
          kunci: 'sumber',
          umpanBalik: { diterangi: 'Switch your phone on in a dark room: the screen is still visible. It is a source.' },
        },
        {
          id: 'mata-kucing-jalan',
          teks: 'A road stud ("cat\'s eye") on the road',
          kunci: 'diterangi',
          umpanBalik: {
            sumber: 'The stud glows brightly in car headlights, but it is completely dark when no car is passing. It sends light back the way it came.',
          },
        },
        {
          id: 'awan',
          teks: 'A white cloud in the daytime',
          kunci: 'diterangi',
          umpanBalik: { sumber: 'White clouds can be dazzling, but on a moonless night you cannot see them. Their brightness is borrowed from the Sun.' },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-halaman',
      judul: 'A Full-Moon Night',
      prompt: 'On a full-moon night you can see your yard clearly. How does light get from the grass in the yard to your eye?',
      opsi: [
        {
          id: 'bulan-lampu',
          teks: 'The Moon gives out light like a lamp; it hits the grass, then reaches your eye',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik: 'Half right: the light does come from the direction of the Moon. But the Moon does not make it; it passes on sunlight. The chain has one more link.',
        },
        { id: 'rantai', teks: 'From the Sun to the Moon, from the Moon to the grass, from the grass to your eye', benar: true },
        {
          id: 'udara-terang',
          teks: 'The night air is bright that evening, so everything can be seen',
          benar: false,
          miskonsepsi: 'mis.terang-keadaan-ruang',
          umpanBalik: '"A bright night" is an everyday phrase. But air is not a source. If thick cloud covers the Moon, the same air becomes dark.',
        },
        {
          id: 'mata-ke-rumput',
          teks: 'Eyes used to the dark can pick out the grass',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik: 'Eyes used to the dark are more sensitive, but they still have to receive light. The lesson on seeing comes back to this.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-pohon',
      judul: 'Under the Mango Tree',
      prompt: 'At midday you sit under a shady mango tree. You cannot see the Sun, but the leaves above you are still clear. Why?',
      opsi: [
        {
          id: 'di-mana-mana',
          teks: 'In the daytime, light is simply everywhere by itself',
          benar: false,
          miskonsepsi: 'mis.terang-keadaan-ruang',
          umpanBalik:
            'It does feel that way, because in daytime we rarely find a truly dark spot. But that light always comes from somewhere. At night, in the same spot, the leaves cannot be seen.',
        },
        { id: 'pantul-berkali', teks: 'Sunlight is bounced around by the sky, the ground and walls, and some of it reaches the leaves and then your eye', benar: true },
        {
          id: 'daun-bersinar',
          teks: 'Green leaves give out their own light',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik: 'If leaves shone by themselves, trees would be visible on a dark night. They are not.',
        },
        {
          id: 'langit-lampu',
          teks: 'The blue sky is a giant lamp that glows by itself',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik: 'The daytime sky is bright, but that is sunlight scattered by the air. At night the same sky is dark.',
        },
      ],
    },
  ],
  explanation:
    'A light source makes its own light: the Sun, a glowing coil, a firefly, a phone screen that is on. Everything else is visible only when light from a source falls on it and some of that light is passed on to our eyes. The Moon, clouds and road studs belong to this group. The test is always the same: switch off every source. Whatever you can still see is a source.',
  eksperimenRumah: {
    langkah:
      'At night, switch off every light in your room. Before you try it, guess: which things will you still see? Then turn on your phone torch and point it at a wall, not at any object. What else becomes visible? Write two lists: "visible in the dark" and "visible after the torch". If something was visible in the dark without making its own light, find where its light came from: a gap under the door, the neighbours\' light, a TV standby light?',
    keselamatan: "Never shine a bright torch into anyone's eyes, human or animal. Move slowly in the dark room.",
  },
} as const satisfies Terjemahan<typeof lessonO01>
