import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO33 } from '../o33-titik-fokus.js'

export const lessonO33En = {
  node: 'opt.O33',
  title: 'The Focal Point and How to Measure It',
  judulLatihan: 'Exercise: Measuring the Focal Length',
  pengait: 'There are two magnifying glasses: one thin and gently curved, one thick and strongly curved. Both gather light from a distant lamp.',
  peraga: {
    label: 'Demo: The Focus Bench',
    pemicu: 'The lens is made thicker and more strongly curved. The point where the beam gathers will move…',
    opsiTebakan: [
      { id: 'lebih-dekat', teks: 'closer to the lens' },
      { id: 'lebih-jauh', teks: 'further from the lens' },
      { id: 'tetap', teks: 'nowhere, because the beam is the same' },
      { id: 'hilang', teks: 'it vanishes; a thick lens spreads light' },
    ],
    umpanBalikTebakan: {
      'lebih-dekat': 'Right. A more strongly curved lens bends light more sharply, so the rays meet sooner.',
      'lebih-jauh':
        'It is natural to think a thick lens "reaches further". But watch the rays: a more strongly curved surface bends them more sharply, so they meet closer.',
      tetap: 'The beam is the same, but the lens is not. The bend at each surface depends on how steeply that surface slopes.',
      hilang: 'This lens is still thick in the middle and thin at the edge, glass in air: it still converges, only more strongly.',
    },
    labelKenop: 'Lens curvature',
    landai: 'gentle',
    melengkung: 'curved',
    lebihLandai: 'Make it gentler',
    lebihMelengkung: 'Make it more curved',
    ajakanGeser: 'Now move the curvature control and watch the meeting point.',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The meeting point actually moves closer',
    labelF: 'f',
    labelTitikF: 'F′',
    ajakanMaks: 'Move it all the way to "curved" to start measuring.',
    tantangan: 'Measure the f of this lens 5 times. Move the screen until the spot of light is smallest, then press "Record".',
    tombolMulai: 'Put up the screen',
    labelLayar: 'Screen position',
    layarKiri: 'Move the screen towards the lens',
    layarKanan: 'Move the screen away from the lens',
    judulBercak: 'Spot on the screen',
    catat: 'Record',
    ulanganKe: 'Trial',
    kolomUlangan: 'Trial',
    kolomJarak: 'Lens-to-screen distance',
    rata: 'Average',
    rentang: 'Spread',
    labelModel: 'Model: each trial gets a small deliberate disturbance (the beam is not perfectly parallel, the spot never becomes a point), as in a real measurement.',
    tahapKedua: 'One more thing: what if the lamp is not far away?',
    tombolDekat: 'Bring the lamp close to the lens (40 cm)',
    sesudahDekat: 'The sharp spot now forms further away than F′. The F′ marker does not move: f belongs to the lens, not to the lamp.',
    labelLampu: 'lamp',
    labelLayarSvg: 'screen',
    judulGambar: 'Focus bench: light beam, lens, and screen',
    ringkasan: {
      kumpul: 'The parallel beam gathers to the right of the lens.',
      layar: 'Screen in place. Spot width:',
      dekat: 'The lamp is brought to 40 cm from the lens. The sharp spot moves further away than F′.',
    },
  },
  sesudahPeraga: [
    'A parallel beam from a very distant lamp gathers at one point behind the lens: the focal point. Its distance from the lens is the focal length, f. A more strongly curved lens bends light more sharply, so its f is shorter. Your five measurements were not identical. That is normal: the spot never becomes a perfect point. Report the average and the spread.',
    'Then, when the lamp was brought close, the sharp spot moved further away, but f did not change. f is a property of the lens, and it can only be read directly when the source is far away. The lens-to-screen distance in any other situation is not f. Careful with the word "focus" too: in everyday speech it means "concentration". Here it means a fixed place that belongs to the lens. Never measure f with the Sun while looking at the lens: a focused sunspot can burn paper and skin and damage eyes.',
  ],
  description: 'Guess first, change the curvature of the lens, then measure its focal length five times.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-rata',
      judul: 'Average of Five Measurements',
      prompt:
        'A student focuses the image of a distant window onto paper and records the lens-to-paper distance five times: 9.8 cm, 10.3 cm, 10.1 cm, 9.9 cm, 10.4 cm. What is the best value for the focal length?',
      soal: {
        nilai: 10.1,
        satuan: 'cm',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 10.4, toleransiRelatif: 0.001, miskonsepsi: 'mis.satu-ukuran-cukup', pesan: 'That is a single measurement (the largest). Use all five.' },
          { nilai: 9.8, toleransiRelatif: 0.001, miskonsepsi: 'mis.satu-ukuran-cukup', pesan: 'That is a single measurement (the smallest). Use all five.' },
          { nilai: 50.5, toleransiRelatif: 0.001, miskonsepsi: 'mis.rata-rata-jumlah', pesan: 'That is the sum. Divide by the number of measurements.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-rentang',
      judul: 'Spread',
      prompt: 'From the same data, what is the spread (largest minus smallest)?',
      soal: {
        nilai: 0.6,
        satuan: 'cm',
        toleransiMutlak: 0.05,
        pesanBenar: 'So the result can be written f = 10.1 cm ± 0.3 cm (half the spread).',
      },
    },
    {
      kind: 'pg',
      id: 'pg-bukan-jarak-layar',
      judul: 'A Nearby Candle',
      prompt: "The same kind of lens focuses a candle flame only 30 cm away. The sharp image lands 15 cm behind the lens. What is this lens's f?",
      opsi: [
        {
          id: '15',
          teks: '15 cm',
          benar: false,
          miskonsepsi: 'mis.f-jarak-layar',
          umpanBalik: '15 cm is the image distance for a nearby candle. In the demo, bringing the lamp close moved the sharp spot beyond F′, so F′ is under 15 cm.',
        },
        {
          id: '30',
          teks: '30 cm',
          benar: false,
          miskonsepsi: 'mis.f-jarak-benda',
          umpanBalik: '30 cm is the candle-to-lens distance; it belongs to this set-up, not to the lens. f is measured with a very distant source.',
        },
        { id: 'kurang-15', teks: 'less than 15 cm; 15 cm is not f yet because the candle is close', benar: true },
        {
          id: '45',
          teks: '45 cm (added together)',
          benar: false,
          miskonsepsi: 'mis.f=s+s′',
          umpanBalik: 'Adding two distances does not give f. Remember the second stage of the demo: a nearby source makes the sharp spot land beyond F′, so F′ is closer than 15 cm.',
        },
      ],
    },
  ],
  explanation:
    'A parallel beam (a very distant source) gathers at the focal point F′; its distance from the lens is the focal length f, a property of the lens. A more strongly curved lens has a shorter f. Repeated measurements are never exactly equal, so report the average and the spread, e.g. 10.1 cm ± 0.3 cm. If the source is close, the sharp image lands further away than F′, so the lens-to-screen distance then is not f.',
  eksperimenRumah: {
    langkah:
      'You need a magnifying glass, white paper, a ruler, and a bright window or a lamp at the far end of the room, at least 3 m away. Hold the paper on the wall opposite the window, move the magnifier until the image of the window (upside down!) is sharp on the paper, then measure the magnifier-to-paper distance. Repeat 5 times and note all five numbers. 3–30 cm is reasonable, with a spread of no more than 15% of the average; if it is more, is the window far enough away? An honest note: with a window 3 m away and f = 10 cm, the image lands at 10.3 cm, so your result is slightly too long; the further the source, the better.',
    keselamatan:
      'Never look at the Sun through a magnifier, and do not point the magnifier at the Sun for this experiment; use a window or a lamp. A focused sunspot can burn paper, cloth and skin within seconds, and can damage the retina permanently without any pain. Children under 12 only with an adult watching. Keep magnifiers away from sunny windows, as they can start fires.',
  },
} as const satisfies Terjemahan<typeof lessonO33>
