import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO05 } from '../o05-penglihatan.js'

export const lessonO05En = {
  node: 'opt.O05',
  title: 'How Do We See?',
  judulLatihan: 'Exercise: The Path of Light to Your Eye',
  pengait: 'The power goes out in the middle of the night. At first it is pitch dark, but after a while you start to make out the wardrobe and the bedroom door.',
  peraga: {
    label: 'Demo: A Room with No Gaps',
    pemicu: 'The room is sealed so that not a speck of light gets in. You wait 10 minutes with your eyes open. What do you see?',
    opsiTebakan: [
      { id: 'lama-lama', teks: 'After a while, the shapes of things appear faintly' },
      { id: 'tidak-ada', teks: 'Nothing, however long you wait' },
      { id: 'benda-putih', teks: 'Only white or shiny things' },
      { id: 'ditatap', teks: 'Things appear if you stare at them long enough' },
    ],
    umpanBalikTebakan: {
      'lama-lama':
        "Your experience is real: in a power cut, things do appear after a while. But real rooms are almost never completely dark. There is always a gap under the door, the moon, or a neighbour's light. In this room, the gaps are zero.",
      'tidak-ada': 'Right. Your eyes get more and more sensitive, but no light gets in, so nothing can be seen.',
      'benda-putih': 'White things are easiest to see in dim light, because they pass on the most. With no light at all, there is nothing for them to pass on.',
      ditatap:
        'It does feel as if your eyes "reach out" for things. But staring sends nothing out. If eyes could send something out to see with, a dark room would be no problem.',
    },
    tombolTunggu: 'Wait 2 minutes',
    labelWaktu: 'In the dark',
    menit: 'minutes',
    labelPupil: 'Pupil',
    labelKepekaan: 'Eye sensitivity',
    tingkat: {
      rendah: 'low',
      sedang: 'medium',
      tinggi: 'high',
      sangatTinggi: 'very high',
    },
    labelCahayaMasuk: 'light entering eye',
    nol: 'zero',
    sedikit: 'a little',
    kepekaanLipat: 'times more sensitive than at the start',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'Nothing appeared at all',
    labelModel: "Model: a simplified curve for the eye's adjustment; a thing is seen when the light entering the eye times the sensitivity passes a threshold.",
    tantangan: 'Open the curtain as little as possible while still letting your dark-adapted eye see the glass.',
    labelCelah: 'Curtain gap',
    labelPanah: 'Direction arrows',
    judulPandang: 'What you see',
    gelapTotal: 'pitch dark',
    gelasTerlihat: 'The glass can be seen.',
    nyalakanPanah: 'Turn on the direction arrows to see the path of the light.',
    nama: {
      gelas: 'glass',
      lantai: 'lit patch of floor',
      lemari: 'wardrobe',
      tirai: 'curtain',
      mata: 'eye',
    },
    pgGambar: {
      prompt: 'You are reading a book under a desk lamp. Which diagram shows the path of light correctly?',
      opsi: [
        {
          id: 'mata-buku',
          alt: 'lamp to book; eye to book',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik: 'This one is often chosen, because we feel we "point" our eyes at the book. But nothing leaves the eye. What is needed is an arrow from the book to the eye.',
        },
        { id: 'lampu-buku-mata', alt: 'lamp to book, book to eye', benar: true, miskonsepsi: '', umpanBalik: '' },
        {
          id: 'lampu-buku',
          alt: 'lamp to book, no arrow to the eye',
          benar: false,
          miskonsepsi: 'mis.melihat-tanpa-cahaya',
          umpanBalik: 'The book is lit, but if its light does not reach your eye, you do not see it. Close your eyes: the book stays lit but you cannot see it.',
        },
        {
          id: 'lampu-mata-buku',
          alt: 'lamp to eye, eye to book',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik: 'Light from the lamp going straight into your eye dazzles you; it does not let you see the book. For the book to be seen, the light has to come from the book.',
        },
      ],
      pesanBenar: 'Correct! Light from the lamp hits the book, and some of it goes from the book into your eye.',
      lampu: 'lamp',
      buku: 'book',
      mata: 'eye',
      diagram: 'Diagram',
    },
  },
  sesudahPeraga: [
    'After 10 minutes, your eyes really do change. The pupils widen, and the eye becomes thousands of times more sensitive. But sensitive to zero is still zero. With no light entering the eye, nothing can be seen, however long you wait.',
    'As soon as the curtain opened a little, the whole path showed up: light came in from outside, hit the glass, and some of it turned towards your eye. That is what seeing means: light from an object enters the eye. It is not the eye sending something out to the object. The idea that eyes send something out is very old and very stubborn. The ancient Greeks held it, and the phrase "to cast a glance" still carries it.',
    'So when the power goes out and the wardrobe slowly appears, that is proof that light is leaking in from somewhere. Your increasingly sensitive eyes finally became sensitive enough to catch it.',
  ],
  description: 'Guess first, wait 10 minutes in total darkness, then open the curtain as little as possible until the glass appears.',
  latihan: [
    {
      kind: 'pg',
      id: 'pg-kucing',
      judul: 'Cats Hunting at Night',
      prompt: 'Cats can hunt mice at night. How?',
      opsi: [
        {
          id: 'senter',
          teks: "Cats' eyes give out light like a torch",
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik:
            "Cats' eyes really do shine at night, which makes this a fair guess. But the shine is light bounced back, just like the road studs in lesson #1. With no light coming in, there is no shine.",
        },
        { id: 'peka', teks: "Cats' eyes are very sensitive, so moonlight, starlight or a distant lamp is enough; in total darkness even a cat cannot see", benar: true },
        {
          id: 'tanpa-cahaya',
          teks: 'Cats do not need light to see',
          benar: false,
          miskonsepsi: 'mis.melihat-tanpa-cahaya',
          umpanBalik: 'Cats need far less light than we do, but they still need some. In a completely dark storeroom, even a cat bumps into things.',
        },
        {
          id: 'panas',
          teks: "Cats see the mouse's body heat",
          benar: false,
          umpanBalik: 'Some snakes do have a heat sense. Cats do not; they rely on very sensitive eyes, their ears and their whiskers.',
        },
      ],
    },
    { kind: 'khusus', id: 'pg-gambar-jalur', judul: 'Reading Under a Lamp' },
    {
      kind: 'pg',
      id: 'pg-senter-dinding',
      judul: 'The Circle on the Wall',
      prompt: 'In a dark room, your friend shines a torch at the wall. You stand behind them and see a bright circle on the wall. How does light reach your eye?',
      opsi: [
        { id: 'dinding-mata', teks: 'Torch → wall → your eye: the wall sends light off in many directions, including yours', benar: true },
        {
          id: 'senter-mata',
          teks: 'Torch → straight into your eye',
          benar: false,
          umpanBalik: 'The torch points at the wall, away from you. If it pointed at you, you would be dazzled. The light you receive comes from the direction of the wall.',
        },
        {
          id: 'mata-dinding',
          teks: 'Your eye → the wall',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik: 'If your eye sent something to the wall, the circle would be visible without the torch too. It is not.',
        },
        {
          id: 'tidak-perlu',
          teks: 'No light needs to reach your eye; it is enough that the wall is lit',
          benar: false,
          miskonsepsi: 'mis.melihat-tanpa-cahaya',
          umpanBalik: '"The wall is lit" means the wall is sending light everywhere. You see it because some of that light enters your eye.',
        },
      ],
    },
  ],
  explanation:
    'Seeing means light from an object enters the eye. An object that is not a source must first be lit, and then some of its light is passed on to our eyes. The eye sends nothing out. A dark-adapted eye can be thousands of times more sensitive, but it still needs light: in total darkness, neither people nor cats can see. If you can still see something in the "dark", light must be leaking in from somewhere.',
  eksperimenRumah: {
    langkah:
      "At night, go into a bathroom without windows. Switch off the light and block the gap under the door with a towel. Before you try, guess: after 10 minutes, what will you see? Sit still and wait. If you see anything, look for where the light is leaking in: a water heater's indicator light, a clock display, or a vent. There almost always is one.",
    keselamatan:
      'Sit down; do not walk around in the dark. Tell someone at home. Keep your phone in your pocket as a light. Young children, or anyone uncomfortable in the dark, should have company or skip this one.',
  },
} as const satisfies Terjemahan<typeof lessonO05>
