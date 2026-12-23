import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO32 } from '../o32-lensa-dua-belokan.js'

export const lessonO32En = {
  node: 'opt.O32',
  title: 'A Lens Is Two Bends',
  judulLatihan: 'Exercise: Two Bends, One Lens',
  pengait: 'A piece of glass that is thick in the middle gathers sunlight. Inside an aquarium there is an air bubble with exactly the same shape.',
  peraga: {
    label: 'Demo: Same Shape, Different Filling',
    pemicu:
      'The shape is filled with air instead, so it is exactly the same shape but now it is an air bubble inside water. A parallel beam passing through it will…',
    opsiTebakan: [
      { id: 'lebih-kuat', teks: 'converge more strongly, because the shape is convex' },
      { id: 'sama', teks: 'converge just like the glass' },
      { id: 'menyebar', teks: 'spread out' },
      { id: 'lurus', teks: 'go straight, because air does not bend light' },
    ],
    umpanBalikTebakan: {
      'lebih-kuat':
        'Understandable, since "convex means converging" is often memorised. But look at each surface: from water into air, a ray bends away from the normal. Both bends reverse, so the beam opens up.',
      sama: 'The shape is exactly the same. But the direction of the bend at each surface depends on the pair of materials, and water-to-air bends the opposite way to water-to-glass.',
      menyebar: 'Right. The same convex shape, filled with air and sitting in water, spreads light out.',
      lurus:
        'Air does look "empty" next to glass, but it is the boundary that bends light: every time light passes from water into air or back, it bends.',
    },
    labelIsi: 'Filling:',
    isi: { kaca: 'glass', air: 'water', udara: 'air' },
    ajakanUdara: 'Now change the filling to air.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The beam actually spreads out',
    sesudahAir: 'Water inside water: no boundary, no bend. The shape seems to vanish.',
    labelModelDua: 'Model: two surfaces, Snell worked out exactly at each boundary.',
    labelModelTipis: 'Model: one thin plane, each ray bends once at the centre line.',
    tahapKedua: 'Drain the aquarium: the glass lens is now surrounded by air. Then compare two ways of drawing the same lens.',
    tombolKuras: 'Drain the aquarium',
    saklarTipis: 'One thin plane',
    sudahDicoba: 'Tried so far:',
    sudahModel: 'model switched',
    namaAir: 'water',
    namaUdara: 'air',
    ringkasan: {
      isiKaca: 'Glass inside water: the beam converges gently, far to the right.',
      isiAir: 'Water inside water: the beam goes straight, no bend.',
      isiUdara: 'Air inside water: the beam spreads out.',
      kering: 'Aquarium drained: the glass lens in air converges the beam close on the right.',
    },
    khusus: {
      'diag-dua-permukaan': {
        prompt:
          'One ray parallel to the axis, above it, enters a glass lens (thick in the middle) surrounded by air. Place the normal at both surfaces, then choose the bend at the entry surface and at the exit surface.',
        judulGambar: 'Cross-section of a glass lens in air with one ray and the normals you placed',
        permukaan1: 'Entry surface (air → glass)',
        permukaan2: 'Exit surface (glass → air)',
        labelNormal: 'Normal',
        labelBelok: 'Bend',
        normal: {
          'ke-pusat': 'tilted, towards the centre of curvature',
          mendatar: 'level, parallel to the axis',
          tegak: 'vertical, parallel to the lens centre line',
        },
        belok: {
          'mendekati-normal': 'towards the normal',
          'menjauhi-normal': 'away from the normal',
          lurus: 'straight',
          'tidak-ada': 'none (all reflected)',
        },
        periksa: 'Check',
        tepat: 'Correct! Into glass it bends towards the normal, out into air it bends away. The end result: the ray heads for the axis.',
        bukanSumbu: 'Look where your ray ends up going.',
        pesan: {
          'normal-kosong': 'Place a normal at both surfaces first.',
          'normal-mendatar': 'On a curved surface the normal is perpendicular to the surface at that point, so it tilts, pointing to the centre of curvature.',
          'normal-tegak': 'That vertical line is parallel to the lens centre line, not perpendicular to the curved surface. The normal points to the centre of curvature.',
          'belok-kosong': 'Choose a bend at both surfaces.',
          'belok1-menjauhi': 'At the first surface light goes from air into glass, like air into water in #16: towards the normal.',
          'belok1-lurus': 'This ray does not meet the surface square on (its normal is tilted), so it bends.',
          'belok1-tidak-ada': 'From air into glass, light can always enter. Total internal reflection only happens going from a denser to a less dense material.',
          'belok2-mendekati': 'At the second surface light leaves glass into air: it bends away from the normal, like water into air in #16.',
          'belok2-lurus': 'The normal at the second surface is also tilted relative to the ray, so it bends again on the way out.',
          'belok2-tidak-ada': 'The angle to the normal here is still small, well below the critical angle of glass, so the light gets out.',
        },
      },
    },
  },
  sesudahPeraga: [
    'A lens has no "pull" on light. All that happens is two refractions in a row: once going in, once coming out. For glass surrounded by air, both bends push rays towards the axis, so the beam converges. For an air bubble surrounded by water, both bends reverse, so the beam spreads, even though the shape is identical. For a water-filled shape in water, there is no boundary and no bend.',
    'So "convex" and "concave" only describe shape; the effect depends on shape and on the pair of materials. From the next lesson on we use a simplification: the lens is treated as thin, and the two bends are merged into one bend at the centre line. You have just seen that the result is almost the same. It is a model, not reality, and it holds as long as the lens is thin compared with the distances involved.',
  ],
  description: 'Guess first, change what fills the lens, then compare two ways of drawing a lens.',
  latihan: [
    { kind: 'khusus', id: 'diag-dua-permukaan', judul: 'Two Surfaces, Two Bends' },
    {
      kind: 'cocok',
      id: 'cocok-bentuk',
      judul: 'Shape and Effect',
      prompt: 'Match each glass lens shape (in air) with its effect on a parallel beam.',
      golongan: [
        { id: 'mengumpulkan', teks: 'converging' },
        { id: 'menyebarkan', teks: 'diverging' },
      ],
      butir: [
        { id: 'bikonveks', teks: 'Thick in the middle, both sides convex', kunci: 'mengumpulkan' },
        { id: 'datar-cembung', teks: 'Flat–convex', kunci: 'mengumpulkan' },
        { id: 'bikonkaf', teks: 'Thin in the middle, both sides concave', kunci: 'menyebarkan' },
        { id: 'datar-cekung', teks: 'Flat–concave', kunci: 'menyebarkan' },
        {
          id: 'sabit',
          teks: 'Curved like a crescent moon, thicker in the middle',
          kunci: 'mengumpulkan',
          umpanBalik: {
            menyebarkan: 'Look at thickness, not curvature. Thicker at the centre than at the edge → converging (glass in air).',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-kaca-di-air',
      judul: 'A Magnifying Glass in an Aquarium',
      prompt: 'A magnifying glass is put into an aquarium. A parallel beam passing through it under water will…',
      opsi: [
        {
          id: 'sama-kuat',
          teks: 'converge just as strongly as in air',
          benar: false,
          miskonsepsi: 'mis.f-sifat-kaca-saja',
          umpanBalik: "A lens's strength depends on how different the glass is from its surroundings. Glass (1.50) in water (1.33) differs much less than glass in air.",
        },
        { id: 'lebih-lemah', teks: 'still converge, but more weakly (the focal point is further away)', benar: true },
        {
          id: 'menyebar',
          teks: 'spread out',
          benar: false,
          miskonsepsi: 'mis.bentuk-menentukan-efek',
          umpanBalik: 'Spreading happens when the inside has a smaller n than the outside, like the air bubble. Glass is still above water.',
        },
        {
          id: 'lebih-kuat',
          teks: 'converge more strongly',
          benar: false,
          miskonsepsi: 'mis.f-sifat-kaca-saja',
          umpanBalik: 'Water makes the difference between the materials smaller, not bigger. The bend at each surface gets weaker, so the focal point moves away.',
        },
      ],
    },
  ],
  explanation:
    'A lens works through two refractions: in and out. A glass lens in air that is thick in the middle makes both bends steer rays towards the axis, so the beam converges. The same shape filled with air inside water spreads the beam, and a water-filled shape in water does not bend it at all. A lens\'s strength depends on how different its material is from its surroundings. The thin-lens model merges the two bends into one at the centre line; the result is almost the same as long as the lens is thin.',
  eksperimenRumah: {
    langkah:
      'Take a clear cylindrical glass of water and a piece of paper with an arrow "→" on it. Put the paper 10–20 cm behind the glass and look at the arrow through the glass while slowly moving the paper back. At a certain distance the arrow flips direction. Note whether it flips, and at what distance (3–15 cm is reasonable for a glass 6–8 cm across).',
    keselamatan:
      'A glass can break; a clear plastic cup is safer. Do not leave a glass of water in direct sunlight near paper or cloth: a cylindrical glass can focus the light and heat them up.',
  },
} as const satisfies Terjemahan<typeof lessonO32>
