import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO02 } from '../o02-cahaya-lurus.js'

export const lessonO02En = {
  node: 'opt.O02',
  title: 'Light Travels in a Straight Line',
  judulLatihan: 'Exercise: Where Does the Light Go?',
  pengait: 'Early morning in a dusty room, sunlight comes in through a gap in the roof tiles and looks like a slanted pole cutting through the air.',
  peraga: {
    label: 'Demo: Three Cards with Holes',
    pemicu: 'The middle card is moved up by 1 cm. What happens to the bright spot on the wall?',
    opsiTebakan: [
      { id: 'ikut-naik', teks: 'The spot moves up a little too' },
      { id: 'redup', teks: 'The spot stays put, only dimmer' },
      { id: 'gelap', teks: 'The spot disappears; the wall goes dark' },
    ],
    umpanBalikTebakan: {
      'ikut-naik':
        'That makes sense if light followed the holes the way water follows a hose. Turn on the smoke and look: the light does not bend to find the second hole.',
      redup:
        'In a real room there is always some faint bounced light. But the beam from this bulb does not seep around; all of it is stopped by the middle card.',
      gelap: 'Right. As soon as the middle card moved, the wall went dark.',
    },
    tombolGeser: 'Move the middle card up 1 cm',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The wall actually went dark',
    labelModel: 'Model: the bulb is treated as tiny; heights are drawn 5× larger than distances so the 3 mm holes can be seen.',
    tantangan: 'Bring the bright spot back to the wall. Drag the middle card, or use the ▲ ▼ buttons.',
    tantanganAsap: 'Turn the smoke off. Where did the line of light go?',
    nyalakanAsap: 'Turn the smoke on first to see the path of the light through all three holes.',
    labelKartu: 'Middle card',
    naik: 'Move the middle card up 1 mm',
    turun: 'Move the middle card down 1 mm',
    labelAsap: 'Incense smoke',
    labelBohlam: 'bulb',
    labelDinding: 'wall',
    posisi: {
      diGaris: 'exactly on the line',
      diAtas: 'mm above the line',
      diBawah: 'mm below the line',
    },
    ringkasan: {
      kartu: 'Middle card',
      dindingTerang: 'Wall: there is a bright spot.',
      dindingGelap: 'Wall is dark; the light stops at card',
      asapNyala: 'Smoke on: the path of the light is visible.',
      asapMati: 'No smoke: only the spots on surfaces are visible.',
    },
    sudahKembali: 'The bright spot is back on the wall.',
    diag: {
      prompt:
        'A small bulb is 10 cm above the table. A card stands 30 cm from it, with a hole 6 cm above the table. The wall is 60 cm from the bulb. At what height does the light that passes through the hole hit the wall? Choose the point.',
      label: 'Diagram: bulb, card with a hole, and wall (side view)',
      kandidat: { t2: '2 cm', t6: '6 cm', t10: '10 cm', rata: 'the whole wall faintly lit' },
      periksa: 'Check',
      pesanBenar: 'Correct! The line from the bulb through the hole keeps going down at the same slope until it reaches 2 cm on the wall.',
      umpanBalik: {
        t6: 'You pictured the light leaving the hole and then running level. But the light has been going down ever since it left the bulb, and the hole does not change its direction. It keeps going down at the same slope.',
        t10: "That is the bulb's height. The light passing the hole has already dropped 4 cm in the first 30 cm; it does not climb back up.",
        rata: 'Only light in line with the bulb and the hole can get through. The rest of the wall is behind the card.',
      },
      labelMeja: 'table',
      labelKartu: 'card',
    },
  },
  sesudahPeraga: [
    "As soon as the middle card moved, the wall went dark. Light does not bend to look for the next hole. It travels straight from the bulb, and anything that blocks that line stops it. The only way to get the bright spot back is to put the hole exactly on the straight line from the bulb through the first hole. The physics sentence is short: in air, or in glass, that is the same all the way through, light travels in straight lines.",
    "The smoke did not change the light's path. It only made the path visible. Without smoke, the line of light in the air cannot be seen, yet the light is still there; the spot on the wall stays bright. That is also what you saw in the dusty room: the pole of light from the roof tiles is the straight path of sunlight, made visible by the dust. Why does dust make it visible? That is for the next lesson.",
  ],
  description: 'Guess first, move the middle card, then bring the bright spot back to the wall with the help of smoke.',
  latihan: [
    { kind: 'khusus', id: 'diag-titik', judul: 'Where Does the Light Land?' },
    {
      kind: 'pg',
      id: 'pg-lampu-teras',
      judul: 'The Porch Light',
      prompt: 'The porch light is switched on at night. How far does its light go?',
      opsi: [
        {
          id: 'lingkaran',
          teks: 'Only as far as the bright circle on the porch floor',
          benar: false,
          miskonsepsi: 'mis.cahaya-sejauh-terlihat',
          umpanBalik:
            'The circle is just where there is enough light to stand out. A neighbour across the street can still see your lamp, which means its light reaches their eye.',
        },
        { id: 'lurus-terus', teks: 'It keeps going in straight lines until it hits something; the farther it goes, the more it spreads out, so the dimmer it gets', benar: true },
        {
          id: 'habis',
          teks: 'Just a few metres, then it runs out',
          benar: false,
          miskonsepsi: 'mis.cahaya-habis',
          umpanBalik:
            'Light does get dimmer, but not because it runs out on the way. It spreads over a wider and wider area. Light from stars trillions of kilometres away still arrives.',
        },
        {
          id: 'mengisi',
          teks: 'It fills the yard like water filling a pond, then stops',
          benar: false,
          miskonsepsi: 'mis.cahaya-mengisi-ruang',
          umpanBalik: 'Light does not pool. If a post blocks it, part of the yard behind the post stays dark, whereas "water" would flow around it.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-lubang-kunci',
      judul: 'The Keyhole',
      prompt: 'You peek through a keyhole to see a lamp at the far end of the next room. When can you see the lamp?',
      opsi: [
        { id: 'segaris', teks: 'When your eye, the keyhole and the lamp are on one straight line', benar: true },
        {
          id: 'dekat',
          teks: 'When your eye is close enough to the hole, from any direction',
          benar: false,
          miskonsepsi: 'mis.cahaya-mengisi-ruang',
          umpanBalik: 'Getting closer does widen your view through the hole, but the line from the lamp to your eye still has to pass through it.',
        },
        {
          id: 'terang',
          teks: 'When the lamp is bright enough, from any position',
          benar: false,
          miskonsepsi: 'mis.cahaya-ikut-lubang',
          umpanBalik: 'A brighter lamp is easier to see, but if the hole is not in line, the light hits the door. However bright it is.',
        },
      ],
    },
  ],
  explanation:
    'In a material that is the same all the way through, such as air or glass, light travels in straight lines. Light reaches a place only if the straight line from its source to that place is not blocked. A hole does not guide or bend light; it only lets through the part that happens to be in line. Smoke or dust does not change the path of light; it only makes it visible.',
  eksperimenRumah: {
    langkah:
      'Use a bamboo skewer to make a hole in the same spot in three pieces of old cardboard (stack them first, then pierce them all at once). Stand them in a row using clothes pegs. Put your phone torch behind them. Guess first: if the middle piece is moved by a fingertip, will light still reach the wall? Then try it. Bonus: stretch a thread from the torch to the wall through all three holes.',
    keselamatan: 'Mind the sharp tip of the skewer; young children should have an adult with them. Do not use a laser pointer for this.',
  },
} as const satisfies Terjemahan<typeof lessonO02>
