import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO24 } from '../o24-koin-cangkir.js'

export const lessonO24En = {
  node: 'opt.O24',
  title: 'Light Bends at the Surface of Water',
  judulLatihan: 'Exercise: Where Does Light Bend?',
  pengait: 'A coin lies at the bottom of an empty cup. From where you sit, it is hidden behind the rim.',
  peraga: {
    label: 'Demo: The Cup and the Jug',
    pemicu: 'If the cup is slowly filled with water and you do not move at all, what happens to the coin?',
    opsiTebakan: [
      { id: 'tetap', teks: 'It stays hidden; clear water changes nothing' },
      { id: 'muncul', teks: 'The coin comes into view' },
      { id: 'lebih-dalam', teks: 'It comes into view, but looks deeper' },
      { id: 'berwarna', teks: 'It shows only if the water is coloured' },
    ],
    umpanBalikTebakan: {
      tetap: 'Sensible: clear water seems to do nothing, and light travels in straight lines. But look at the view window: the coin rises above the rim, even though you and the coin stay still.',
      muncul: 'Right. The coin appears with nothing moving except the water.',
      'lebih-dalam': 'The coin does appear, but the other way round: it looks raised, higher than it really is. If it looked deeper, it would be even more hidden.',
      berwarna: 'The water in this demo is perfectly clear, and the coin still appears. No colour is needed; all it takes is a boundary between water and air.',
    },
    labelTuang: 'Pour water',
    belumTebak: 'Guess first, then pour.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The coin appeared',
    labelModel: 'Model: one ray from the edge of the coin is drawn; your eye really receives a narrow bundle of rays.',
    tandaBelok: 'light bends here',
    judulInset: 'What your eye sees',
    tahapDua: 'Now change what is in the cup. Other materials, same height: is the coin clear, blurry, or not visible at all?',
    labelGanti: 'Fill the cup with',
    isi: {
      air: 'water',
      kaca: 'solid glass',
      kertas: 'greaseproof paper',
      kayu: 'wood',
    },
    kejelasan: {
      jelas: 'coin clearly visible',
      kabur: 'light gets through, coin blurry',
      tidak: 'coin not visible',
    },
    sudahDicoba: 'Tried so far:',
    syaratSelesai: 'Try at least two fillings other than water.',
    ringkasan: {
      tinggiIsi: 'Fill height',
      dari: 'of',
      cm: 'cm',
    },
  },
  sesudahPeraga: [
    'You did not move, and neither did the coin. Only one thing changed: there is now water between the coin and your eye. Light from the coin travels straight inside the water, then bends exactly at the surface, where water meets air. After that it is straight again. That bend is what lets it clear the rim of the cup and reach your eye. Your brain does not know about the bend; it assumes the light came in a straight line, so the coin looks higher than it really is.',
    'Physicists call this bending at a boundary refraction. Greaseproof paper lets light through but scrambles it; wood does not let it through at all.',
  ],
  description: 'Guess first, pour the water in slowly, then fill the cup with other materials.',
  latihan: [
    {
      kind: 'pg',
      id: 'pg-sedotan',
      judul: 'Where Is the Straw "Broken"?',
      prompt: 'A straw is dipped at a slant into a glass of water. Seen from the side, it looks broken. Where is the break?',
      opsi: [
        { id: 'permukaan', teks: 'Exactly at the water surface', benar: true },
        {
          id: 'dasar',
          teks: 'At the bottom of the glass',
          benar: false,
          umpanBalik: 'Nothing new happens at the bottom. Light bends at the boundary between two materials, and that boundary is the water surface.',
        },
        {
          id: 'melengkung',
          teks: 'Nowhere in particular: it curves gradually through the water',
          benar: false,
          miskonsepsi: 'mis.belok-sepanjang-medium',
          umpanBalik: 'It is natural to think water keeps "pushing" light. But in the demo the beam inside the water was straight. The bend happens only at the boundary.',
        },
        {
          id: 'benar-bengkok',
          teks: 'The straw really bends because of the water',
          benar: false,
          miskonsepsi: 'mis.sedotan-benar-bengkok',
          umpanBalik: 'Lift the straw out: it is straight. What bends is the path of light, not the straw.',
        },
      ],
    },
    {
      kind: 'cocok',
      id: 'cocok-tembus',
      judul: 'Transparent, Translucent, Opaque',
      prompt: 'Match each object with what happens to light that hits it.',
      golongan: [
        { id: 'tembus', teks: 'Transparent: things behind it look sharp' },
        { id: 'baur', teks: 'Translucent: light gets through, things behind it look blurry' },
        { id: 'tak-tembus', teks: 'Opaque: no light gets through' },
      ],
      butir: [
        {
          id: 'kaca-jendela',
          teks: 'Clear window glass',
          kunci: 'tembus',
          umpanBalik: { baur: 'Through clear window glass you can read a sign across the street. The directions of light are not scrambled.' },
        },
        {
          id: 'kertas-minyak',
          teks: 'Greaseproof (baking) paper',
          kunci: 'baur',
          umpanBalik: {
            tembus: 'In the demo, the coin under greaseproof paper was only a blurry smudge. Light gets through, but its directions are scrambled.',
            'tak-tembus': 'Hold baking paper up to a lamp: the brightness still shows through. Light gets through, only scrambled.',
          },
        },
        {
          id: 'triplek',
          teks: 'Plywood',
          kunci: 'tak-tembus',
          umpanBalik: { baur: 'A lamp behind plywood does not make the plywood glow at all. Wood does not let light through.' },
        },
        {
          id: 'air-jernih',
          teks: 'Clear water in a jar',
          kunci: 'tembus',
          umpanBalik: { baur: 'Clear water lets light through without scrambling it; the coin at the bottom looked sharp, just shifted.' },
        },
        {
          id: 'kaca-buram',
          teks: 'Frosted bathroom glass',
          kunci: 'baur',
          umpanBalik: {
            'tak-tembus': 'A bathroom with frosted glass is still bright by day. Light gets through; its directions are scrambled.',
            tembus: 'Through frosted glass you cannot see the person behind it clearly, only a faint shape. The directions of light are scrambled.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-kolam',
      judul: 'Where Does the Coin Seem to Be?',
      prompt: 'This time you look at a coin on the floor of a pool from the edge. Compared with where it really is, the coin looks…',
      opsi: [
        { id: 'lebih-tinggi', teks: 'Higher (closer to the surface)', benar: true },
        {
          id: 'sama',
          teks: 'In the same place',
          benar: false,
          umpanBalik: 'If it stayed in the same place, the coin in the cup would never have appeared. Something shifted.',
        },
        {
          id: 'lebih-dalam',
          teks: 'Deeper',
          benar: false,
          miskonsepsi: 'mis.air-memperdalam',
          umpanBalik: "In the demo the coin 'rose' above the rim. Light bent at the surface makes the brain trace it back to a higher point.",
        },
        {
          id: 'tak-terlihat',
          teks: 'Not visible at all',
          benar: false,
          umpanBalik: 'Clear pool water lets light through, just like the water in the cup. The coin is still visible, only not where it really is.',
        },
      ],
    },
  ],
  explanation:
    'Light travels straight as long as it stays in one material, and bends exactly at the boundary where it passes into another: that is refraction. Your eye and brain always trace incoming light straight back, so things under water look shifted, usually higher than they really are. A material can be transparent (light passes through in an orderly way), translucent (light passes through but its directions are scrambled), or opaque (no light passes through).',
  eksperimenRumah: {
    langkah:
      'You need: a cup or bowl you cannot see through, a coin, water, and a friend (or a phone propped up to record). Put the coin at the bottom of the cup, then move back until the coin is only just hidden behind the rim. Stay there. Before you start, guess: will the coin appear? Then ask your friend to pour water in slowly. Note what happens: it appears, it does not appear, or it appears but blurry.',
    keselamatan: 'No special risks. Wipe up any spilt water so the floor is not slippery.',
  },
} as const satisfies Terjemahan<typeof lessonO24>
