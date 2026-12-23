import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO25 } from '../o25-arah-belok.js'

export const lessonO25En = {
  node: 'opt.O25',
  title: 'Towards the Normal, or Away from It?',
  judulLatihan: 'Exercise: Which Way Does the Ray Bend?',
  pengait: 'A laser beam passes through a tank of water and into a layer of another material below. You can swap the lower material.',
  peraga: {
    label: 'Demo: The Two-Layer Tank',
    pemicu: 'The lower material is changed to air (like a big bubble at the bottom of the tank). Compared with the incoming ray, the ray in the air will…',
    opsiTebakan: [
      { id: 'mendekati', teks: 'Bend towards the normal' },
      { id: 'menjauhi', teks: 'Bend away from the normal' },
      { id: 'lurus', teks: 'Go straight on, no bend' },
      { id: 'memantul', teks: 'Be reflected entirely back into the water' },
    ],
    umpanBalikTebakan: {
      mendekati: 'Many people remember "light entering water bends towards the normal" and use it for every case. Here it is the other way round: from water into air, the ray swings away from the normal.',
      menjauhi: 'Right. From water into air, the ray bends away from the normal.',
      lurus: 'Air does feel like "nothing". But to light, air is a different material from water, and the boundary bends the ray: away from the normal.',
      memantul: 'That can happen, and you will meet it in another lesson, but only at much steeper angles. At 35° the ray still gets out into the air, bending away from the normal.',
    },
    tombolNyala: 'Switch on the laser',
    belumTebak: 'Guess first, then switch on the laser.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The ray bends away from the normal',
    labelModel: 'Model: the angle of incidence stays at 35°; the drawn angles are calculated from the real materials.',
    labelBahan: 'Lower layer',
    bahan: {
      udara: 'air',
      minyak: 'cooking oil',
      air: 'water',
      berlian: 'diamond',
      kaca: 'glass',
    },
    lapisanAtas: 'water',
    labelNormal: 'normal',
    labelSemula: 'original direction',
    arah: {
      'mendekati-normal': 'ray bends towards the normal',
      'menjauhi-normal': 'ray bends away from the normal',
      lurus: 'ray goes straight on, no bend',
      'tidak-ada': 'ray is entirely reflected',
    },
    tantangan: 'Challenge: find the material that makes the laser not bend at all.',
    sudahDicoba: 'Materials tried:',
    syaratSelesai: 'Try at least four materials.',
    diagram: {
      'sb-udara-kaca': {
        prompt: 'A laser goes from air into a glass block at 40° to the normal. Place the normal, then choose the correct refracted ray.',
        asal: 'air',
        tujuan: 'glass',
        sudut: 40,
        kunci: 'mendekati-normal',
        arah: 'turun',
        umpanBalik: {
          'menjauhi-normal': 'Air into glass is the reverse of water into air, which you saw bend away. Reverse the path.',
          lurus: 'Air and glass are two different materials, so there is a bend at the boundary. In the demo, only water into water went straight.',
          'tidak-ada': 'Light can always get from air into glass; nothing forces it to be reflected entirely.',
        },
      },
      'sb-kaca-udara': {
        prompt: 'The same ray leaves the bottom of the glass block into air (angle inside the glass 25°). Choose the outgoing ray.',
        asal: 'glass',
        tujuan: 'air',
        sudut: 25,
        kunci: 'menjauhi-normal',
        arah: 'turun',
        umpanBalik: {
          'mendekati-normal': 'Going into a material that bends light less (air) means bending away from the normal.',
          lurus: 'Glass and air are different, so the ray bends at the boundary, just like water into air in the demo.',
          'tidak-ada': 'At 25° the ray can still get out, like the laser in the demo leaving the water into air.',
        },
      },
    },
  },
  sesudahPeraga: [
    'The direction of the bend is not set by "going in" or "coming out", nor by the surface itself. It is set by the pair of materials, and it is measured from the normal line, not from the surface. From water into air, light bends away from the normal. From water into glass or diamond, it bends towards the normal, and diamond bends it the most. From water into water there is no bend, because there is really no boundary.',
    'If the laser points straight down the normal, perpendicular to the surface, it does not bend either, whatever lies below. One way to remember this without memorising: light paths can be run backwards. If water-to-air bends away from the normal, then air-to-water must bend towards it, along exactly the same path.',
  ],
  description: 'Guess first, switch on the laser, then swap the lower material.',
  latihan: [
    { kind: 'khusus', id: 'sb-udara-kaca', judul: 'Air into Glass' },
    { kind: 'khusus', id: 'sb-kaca-udara', judul: 'Glass into Air' },
    {
      kind: 'pg',
      id: 'pg-tegak',
      judul: 'A Ray Along the Normal',
      prompt: 'A torch points straight down at a pool surface, exactly along the normal. What happens to the direction of light in the water?',
      opsi: [
        { id: 'tetap', teks: 'It does not change; it stays perpendicular', benar: true },
        {
          id: 'mendekati-permukaan',
          teks: 'It bends slightly towards the surface',
          benar: false,
          miskonsepsi: 'mis.tegak-lurus-tetap-belok',
          umpanBalik: 'Bending is always measured from the normal. A ray already on the normal has no side to bend towards or away from.',
        },
        {
          id: 'tergantung-dalam',
          teks: 'It bends slightly, depending on the depth',
          benar: false,
          miskonsepsi: 'mis.tegak-lurus-tetap-belok',
          umpanBalik: 'Bending is always measured from the normal. A ray already on the normal has no side to bend towards or away from.',
        },
        {
          id: 'berhenti',
          teks: 'It stops at the surface',
          benar: false,
          umpanBalik: 'Clear water lets light through, whichever way it arrives. A torch shining straight down into a pool still lights up the bottom.',
        },
      ],
    },
  ],
  explanation:
    'When light changes material, the direction of the bend is measured from the normal, the line perpendicular to the surface at the point where the ray arrives. Moving into a material that bends light more strongly (e.g. water into glass), the ray bends towards the normal; moving into one that bends it less (e.g. water into air), it bends away. The same material on both sides, or a ray arriving exactly along the normal, gives no bend. A light path can always be run backwards.',
  eksperimenRumah: {
    langkah:
      'You need: a toy laser pointer, a clear glass of water, a little milk or soap (so the beam shows), and a wall. Shine the laser at a slant down into the water and look from the side. Does the beam in the water bend towards or away from the line perpendicular to the surface? Then shine it straight down: does the beam bend?',
    keselamatan:
      'Read this before you start: never point a laser at anyone\'s eyes, including by reflection off the water or the glass. Use only a class 1–2 toy laser (≤1 mW, red). Children under 12 only with an adult. Point the laser down or at a wall, never at a window.',
  },
} as const satisfies Terjemahan<typeof lessonO25>
