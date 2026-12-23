import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO11 } from '../o11-ukur-delapan-kali.js'

export const lessonO11En = {
  node: 'opt.O11',
  title: "Measuring Angles and Their Spread",
  judulLatihan: 'Exercise: Reading the Spread',
  pengait: 'You and a friend measure the angle of reflection of the same laser beam, with the same protractor. You get 41°, your friend gets 44°.',
  peraga: {
    label: 'Demo: Measuring Eight Times',
    pemicu: 'You are going to measure the same angle 8 times, as carefully as you can. Roughly how far apart will your largest and smallest readings be?',
    opsiTebakan: [
      { id: 'nol', teks: '0°: if you are careful, they are all the same' },
      { id: 'kecil', teks: 'About 1° to 5°' },
      { id: 'besar', teks: 'More than 10°' },
    ],
    umpanBalikTebakan: {
      nol: 'That is a fair hope, and books often show numbers that way: one neat value. But the spot is wide and the mount never sits in exactly the same place. Care makes the spread smaller; it does not make it vanish.',
      kecil: 'Your own data gives the answer: a few degrees apart, not zero and not large.',
      besar: 'If you are careful, the spread is much smaller than that. Compare with your data.',
    },
    dataRentang: 'Your range is {r}°.',
    dataTeliti: "You were very careful, but it still isn't zero.",
    judulHasilTepat: 'Your guess matches your data',
    judulHasilMeleset: 'Your data says otherwise',
    petunjukUkur: 'Drag the marker to the middle of the spot, then record it. Each time you record, the laser is switched on again and its mount shifts a little.',
    judulRingkas: 'Laser, mirror and protractor paper',
    judulKertas: 'Protractor paper (zoomed in)',
    geserKiri1: 'Move the marker 1° left',
    geserKiri01: 'Move the marker 0.1° left',
    geserKanan01: 'Move the marker 0.1° right',
    geserKanan1: 'Move the marker 1° right',
    bacaan: 'Your reading: {x}°',
    catat: 'Record, then switch on again',
    judulTabel: 'Your readings',
    judulSet1: 'Wide beam (4 mm)',
    judulSet2: 'Narrow beam (1 mm)',
    rentang: 'Range',
    rataRata: 'Average',
    tebakanmu: 'your guess',
    berkasSempit: 'Narrow beam',
    tantangan: 'Switch on "narrow beam", then measure 8 more times. Does the range change?',
    bandingkan: 'Wide beam: range {a}°. Narrow beam: range {b}°.',
    ringkasan: 'Reading {n} of 8. Marker at {x}°.',
  },
  sesudahPeraga: [
    'Your eight readings were not the same, even though the angle did not change and you were careful. This is not a mistake. It is a feature of every measurement. The laser spot has a width, so you have to judge its "middle". The mount shifts a little every time it is touched. And the protractor only has a line every degree.',
    'So a single reading is never enough. Measure several times, then report two things: the best value (the average of your readings) and how wide the spread is. The simplest measure of spread is the range: the largest reading minus the smallest. An honest result is written, for example, "43°, with a range of 4°".',
    'The narrow beam made the range smaller, because one source of uncertainty, the width of the spot, shrank. So uncertainty does not come only from the protractor. It also comes from the light, and from your hands. The opening? 41° and 44° are both reasonable.',
  ],
  description: 'Guess first, then measure the laser spot eight times and see the spread for yourself.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-rentang',
      judul: 'The Range',
      prompt: 'Eight readings of the angle of reflection (°): 43, 41, 44, 42, 43, 45, 42, 43. What is the range?',
      placeholder: 'e.g. 3°',
      soal: {
        nilai: 4,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0,
        angkaPentingMin: 1,
        jebakan: [
          { nilai: 45, miskonsepsi: 'mis.rentang-terbesar', pesan: 'That is the largest reading. The range is the largest minus the smallest.' },
          { nilai: 41, miskonsepsi: 'mis.rentang-terkecil', pesan: 'That is the smallest reading.' },
          { nilai: 2, miskonsepsi: 'mis.rentang-setengah', pesan: 'That is half the range. It is sometimes used, but here the full range is asked for.' },
          { nilai: 42.875, toleransiRelatif: 0.004, miskonsepsi: 'mis.sebaran-nilai-tengah', pesan: 'That is the middle value, not the spread.' },
          { nilai: 43, miskonsepsi: 'mis.sebaran-nilai-tengah', pesan: 'That is the middle value, not the spread.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-rata-rata',
      judul: 'The Average',
      prompt: 'From the same data, what is the average? You may use a calculator.',
      placeholder: 'e.g. 40.5°',
      soal: {
        nilai: 42.875,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0.15,
        jebakan: [
          { nilai: 343, miskonsepsi: 'mis.rata-rata-jumlah', pesan: 'That is the sum of the eight readings. Divide by how many there are.' },
          { nilai: 49, miskonsepsi: 'mis.rata-rata-pembagi', pesan: 'There are 8 readings, not 7.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-kelompok',
      judul: 'Which Group Is More Trustworthy?',
      prompt:
        'Group A measured 3 times and got 40°, 40°, 40° (their protractor is marked only every 5°). Group B measured 8 times with a protractor marked every 1°: average 41°, range 3°. Which result is more trustworthy?',
      opsi: [
        {
          id: 'a-sama',
          teks: 'A, because all its results agree',
          benar: false,
          miskonsepsi: 'mis.ukur-hati-hati-tanpa-sebaran',
          umpanBalik: 'Identical results do feel convincing. But a protractor marked every 5° forces every reading to be 40 or 45. The spread is hidden, not gone.',
        },
        { id: 'b', teks: "B, because it has more readings and its spread is visible; A's results only agree because its protractor is coarse", benar: true },
        {
          id: 'sama-saja',
          teks: 'Equally good, because the numbers are almost the same',
          benar: false,
          umpanBalik: 'The numbers are similar, but only B can tell us how sure we can be.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-berkas-lebar',
      judul: 'A Wider Beam',
      prompt: 'If the laser beam you use is wider, the spread of your readings usually…',
      opsi: [
        { id: 'mengecil', teks: 'gets smaller', benar: false, umpanBalik: 'A wide beam is brighter and easier to see, but its middle is fuzzier.' },
        { id: 'membesar', teks: 'gets bigger', benar: true },
        {
          id: 'tetap',
          teks: 'stays the same, because the protractor is the same',
          benar: false,
          miskonsepsi: 'mis.ketidakpastian-hanya-alat',
          umpanBalik: 'The protractor is one source, but not the only one. A wide spot makes its "middle" harder to judge.',
        },
      ],
    },
  ],
  explanation:
    'Every measurement has a spread, even when you are very careful. Report two numbers: the best value (the average) and its spread. The simplest spread is the range: the largest reading minus the smallest. Spread comes from the instrument (the protractor lines), from what is being measured (a wide spot), and from your hands (a mount that shifts). Results that agree exactly usually mean the instrument is too coarse to show the spread.',
  eksperimenRumah: {
    langkah:
      'Use the paper protractor and slit torch from the previous lesson. Keep the torch in the same place (mark it with tape), then measure the angle of reflection 8 times, switching the torch off and on each time. Write down all eight numbers and work out the range. A range from 0° to 15° is reasonable. Eight identical numbers? Your protractor may be too coarse, or you rounded; try estimating to half a degree. A range above 15°? Check whether the torch or the mirror moved.',
    keselamatan:
      "A slit-covered phone torch is enough. If you use a laser pointer: only with an adult supervising, never towards anyone's eyes, and block the reflected beam with a book so it cannot bounce into a face.",
  },
} as const satisfies Terjemahan<typeof lessonO11>
