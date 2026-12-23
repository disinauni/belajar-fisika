import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO29 } from '../o29-pemantulan-sempurna.js'

export const lessonO29En = {
  node: 'opt.O29',
  title: 'When Light Cannot Get Out',
  judulLatihan: 'Exercise: The Critical Angle',
  pengait: 'A lamp at the bottom of a pool shines up at the surface. You slowly tilt it.',
  peraga: {
    label: 'Demo: The Pool Lamp',
    pemicu: 'Keep tilting the lamp. The ray in the air dips closer and closer to the surface. If you tilt it further still, what happens?',
    opsiTebakan: [
      { id: 'selalu-keluar', teks: 'The ray in the air keeps dipping, but always gets out' },
      { id: 'pantul-semua', teks: 'No ray gets out any more; all the light is reflected back into the water' },
      { id: 'berbalik', teks: 'The ray comes back along the same path it arrived on' },
      { id: 'menempel', teks: 'The light stops at the surface and travels along it for ever' },
    ],
    umpanBalikTebakan: {
      'selalu-keluar': 'Throughout this unit every ray has found a way out, so this is a natural guess. But at about 48.8° the ray in the air lies flat along the surface, then disappears. All the light is reflected downwards.',
      'pantul-semua': 'Right. Beyond a certain angle no light gets out; all of it is reflected.',
      berbalik: 'The light does go back into the water, but not along the path it came. It reflects as in a mirror: the angle of reflection equals the angle of incidence, on the other side of the normal.',
      menempel: 'Exactly at the critical angle the ray in the air does lie flat along the surface. But tilt a little more and it does not cling; all the light is reflected back into the water.',
    },
    labelSudut: 'Lamp tilt',
    belumTebak: 'Guess first, then tilt the lamp.',
    kurangi: 'Decrease by 0.1°',
    tambahi: 'Increase by 0.1°',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'All the light is reflected',
    labelModel: 'Model: the brightness of the reflected ray comes from the Fresnel formula; it strengthens gradually rather than appearing suddenly.',
    labelAir: 'water',
    labelUdara: 'air',
    labelNormal: 'normal',
    keadaan: {
      keluar: 'most of the light gets out into the air',
      rebah: 'the ray in the air is almost flat along the surface',
      pantul: 'no light gets out: total internal reflection',
    },
    tantangan1: 'Challenge 1: find the exact angle at which the ray in the air has only just disappeared.',
    tantangan1Selesai: 'Found it. This angle is called the critical angle.',
    judulTahap2: 'Flowing water',
    tahap2: 'The laser now shines into a stream of water pouring from a hole in a bottle. New knob: how sharply the stream bends.',
    labelJari: 'Bend radius',
    tantangan2: 'Challenge 2: make the stream bend as sharply as possible without any light leaking out.',
    bocor: 'spots of leaking light',
    tanpaBocor: 'no light leaks out',
    batasKetemu: 'You found the limit: a little sharper and light starts to leak. A gentle bend holds the light in; a sharp bend makes rays hit the surface below the critical angle.',
    alatPengantar: 'Try the tool: type 1 divided by 1.33 = 0.752. Then type a number bigger than 1.',
    contohSinus: 'e.g. 0.752',
    diagram: {
      'sb-kaca-tir': {
        prompt: 'Inside a glass block (n = 1.50), a ray hits the top surface at 50° to the normal. Choose what happens there.',
        asal: 'glass',
        tujuan: 'air',
        sudut: 50,
        kunci: 'tidak-ada',
        arah: 'naik',
        umpanBalik: {
          'menjauhi-normal': 'Check the glass critical angle (first exercise). 50° is beyond it.',
          'mendekati-normal': 'Going out into air never bends towards the normal. Besides, 50° is already past the critical angle of glass.',
          lurus: 'Glass and air are different, so the ray cannot pass straight through. And at 50° it does not get through at all.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Light leaving water bends away from the normal, so its angle in air is always larger than its angle in water. At one angle, the air angle is already 90°, lying flat along the surface. Tilt further and there is no direction left in the air: Snell would need a sine larger than 1, and on a circle of radius 1 there is no point that far from the normal. So all of the light is reflected. This is total internal reflection, and "total" means one hundred percent, not "most of it".',
    'The angle where it starts is the critical angle. It belongs to a pair of materials, and it exists only when light goes from a larger n to a smaller n. The stream of water had no mirrored walls; light was trapped because it kept hitting the inner surface beyond the critical angle. Internet fibre-optic cables work the same way.',
  ],
  description: 'Guess first, tilt the pool lamp, then shine the laser into a stream of water.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-kritis-kaca',
      judul: 'Critical Angle, Glass to Air',
      prompt: 'What is the critical angle for light inside glass (n = 1.50) heading into air (n = 1.00)? Hint: at the critical angle the air angle is 90°, and sin 90° = 1.',
      placeholder: 'e.g. 30.0°',
      soal: {
        nilai: 41.81,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          { nilai: 0.6667, toleransiRelatif: 0.03, miskonsepsi: 'mis.sinus-dianggap-sudut', pesan: "That is the sine of the critical angle. Turn it into an angle with the 'angle from sine' tool." },
          { nilai: 48.75, toleransiRelatif: 0.012, miskonsepsi: 'mis.salin-angka-peraga', pesan: "That is water's critical angle from the demo. This question is about glass." },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-kritis-kaca-air',
      judul: 'The Critical Angle Belongs to the Pair',
      prompt: 'Now the glass block (n = 1.50) is under water (n = 1.33). What is the critical angle for light inside the glass heading into the water?',
      placeholder: 'e.g. 30.0°',
      soal: {
        nilai: 62.46,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 41.81,
            toleransiRelatif: 0.012,
            miskonsepsi: 'mis.sudut-kritis-sifat-satu-bahan',
            pesan: 'That is glass-to-air. The critical angle belongs to the pair: under water, glass lets light out more easily, so the angle is larger.',
          },
          { nilai: 0.8867, toleransiRelatif: 0.03, miskonsepsi: 'mis.sinus-dianggap-sudut', pesan: 'That is the sine (1.33 ÷ 1.50). One more step: turn it into an angle.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-arah-mungkin',
      judul: 'Which Way Can It Happen?',
      prompt: 'Which of these can undergo total internal reflection?',
      opsi: [
        {
          id: 'udara-air',
          teks: 'Light in air heading for a water surface',
          benar: false,
          miskonsepsi: 'mis.TIR-renggang-ke-rapat',
          umpanBalik: 'From air into water or glass, light bends towards the normal, so its inside angle is always under 90°. There is always a way in. Total internal reflection only happens going from larger n to smaller n.',
        },
        { id: 'berlian-udara', teks: 'Light inside a diamond heading into air', benar: true },
        {
          id: 'udara-kaca',
          teks: 'Light in air heading into glass',
          benar: false,
          miskonsepsi: 'mis.TIR-renggang-ke-rapat',
          umpanBalik: 'From air into water or glass, light bends towards the normal, so its inside angle is always under 90°. There is always a way in. Total internal reflection only happens going from larger n to smaller n.',
        },
        {
          id: 'semua',
          teks: 'All of them, if the angle is large enough',
          benar: false,
          miskonsepsi: 'mis.TIR-renggang-ke-rapat',
          umpanBalik: 'From air into water or glass, light bends towards the normal, so its inside angle is always under 90°. There is always a way in. Total internal reflection only happens going from larger n to smaller n.',
        },
      ],
    },
    { kind: 'khusus', id: 'sb-kaca-tir', judul: 'Out or Not?' },
  ],
  explanation:
    'When light goes from larger n to smaller n, it bends away from the normal. At the critical angle θc the angle in the second material is already 90°: n₁ · sin θc = n₂ · 1, so sin θc = n₂ / n₁. Tilted beyond θc, all of the light is reflected (total internal reflection, 100 %). Water–air 48.8°, glass–air 41.8°, glass–water 62.5°, diamond–air 24.4° (which is why diamonds sparkle). Going from smaller n to larger n there is no critical angle. Optical fibres and streams of water trap light this way.',
  eksperimenRumah: {
    langkah:
      '(a) A fibre optic from a bottle: make a hole near the bottom of a 1.5 L plastic bottle, fill it with water, stand it at the edge of a basin, and turn off the lights. Shine a toy laser from the opposite side of the bottle straight at the hole. Does the light follow the stream and make a bright spot at the bottom of the basin? (b) A window under water: hold a clear glass of water above your eyes and look up at the water surface at a slant. It looks like a silver mirror. Note: the light follows the stream, does not, or partly does.',
    keselamatan:
      'Never point a laser at anyone\'s eyes, including by reflection off the water and the bottle (wet surfaces reflect in unexpected directions). Work near a sink or bathroom, away from sockets and electrical devices. Let an adult make the hole in the bottle with a nail.',
  },
} as const satisfies Terjemahan<typeof lessonO29>
