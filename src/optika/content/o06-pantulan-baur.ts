import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O06: pemantulan baur vs teratur (rezim FN, kontras). Lesson #6 v1.
 * Instrumen: COCOK, PG ×2. Peraga: foil yang bisa diremas (40 facet,
 * seed mulberry32) + kaca pembesar.
 */
const umpanKasar =
  'Permukaannya terlihat halus, tapi kalau dilihat dengan kaca pembesar, seratnya kasar. Kamu tidak bisa bercermin di situ, dan itu tandanya.'
const umpanAspal =
  'Kalau aspal kering tidak memantulkan sama sekali, jalan di malam hari tidak akan terlihat di bawah lampu motormu. Aspal memantulkan sedikit, dan menyebarkannya ke segala arah.'

export const lessonO06 = {
  node: 'opt.O06',
  title: 'Kenapa Tembok Tidak Jadi Cermin?',
  judulLatihan: 'Latihan: Pantulan Teratur atau Baur?',
  pengait: 'Aluminium foil yang baru dibuka dari gulungannya mengilap seperti cermin. Setelah diremas lalu dibuka lagi, ia jadi kusam.',
  peraga: {
    label: 'Peraga: Foil yang Bisa Diremas',
    pemicu: 'Foil masih mulus. Cahaya lampu terpantul tepat ke mata A. Seperti apa foil itu di mata B?',
    opsiTebakan: [
      { id: 'lampu-juga', teks: 'B juga melihat kilau lampu di foil' },
      { id: 'gelap', teks: 'Foil tampak gelap bagi B' },
      { id: 'terang-rata', teks: 'Foil tampak terang merata bagi B' },
    ],
    umpanBalikTebakan: {
      'lampu-juga':
        'Wajar, karena benda yang disinari biasanya terlihat dari mana saja. Foil mulus tidak begitu: semua cahayanya pergi ke satu arah, ke mata A.',
      gelap: 'Tepat. Foil mulus mengirim semua cahayanya ke satu arah, ke mata A; tidak ada yang mengarah ke B.',
      'terang-rata':
        'Foil memang sedang disinari. Tapi "disinari" tidak sama dengan "terlihat terang". Bagi B, yang penting adalah apakah ada cahaya foil yang mengarah ke B.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata foil tampak gelap bagi B',
    labelModel: 'Model: foil = 40 potongan kecil yang miring acak (makin kusut, makin miring); tiap potongan memantul seperti cermin kecil. Kecerahan dihitung dari arah pantulan semua potongan, bukan hanya 9 sinar yang digambar.',
    labelSlider: 'Kekusutan foil',
    mulus: 'mulus',
    kusut: 'kusut',
    tombolPerbesar: 'Perbesar',
    tombolTutupPerbesar: 'Tutup kaca pembesar',
    judulPerbesar: 'Kaca pembesar: sepotong foil',
    tantangan: 'Atur kekusutan foil sampai mata A dan mata B melihatnya sama terang.',
    samaTerang: 'Mata A dan mata B melihat foil sama terang.',
    bukaPerbesar: 'Sekarang buka kaca pembesar: apa yang dilakukan setiap potongan foil?',
    mataA: 'Mata A',
    mataB: 'Mata B',
    terang: 'terang',
    kilau: 'kilau lampu',
    kusam: 'kusam',
    gelapLabel: 'gelap',
    lampu: 'lampu jauh',
    foil: 'foil',
    ringkasan: {
      kekusutan: 'Kekusutan',
      terangA: 'terang di mata A',
      terangB: 'terang di mata B',
    },
  },
  sesudahPeraga: [
    'Foil mulus mengirim seluruh cahayanya ke satu arah. Mata yang berada di arah itu melihat kilau lampu; mata lain melihat foil gelap. Ini pemantulan teratur, dan cermin bekerja dengan cara ini.',
    'Foil kusut tidak berhenti memantulkan. Kaca pembesar tadi memperlihatkan bahwa setiap potongan kecilnya tetap memantul seperti cermin kecil. Hanya saja potongan-potongan itu miring ke arah yang berbeda-beda, sehingga pantulannya menyebar ke segala arah. Ini pemantulan baur. Hampir semua benda di sekitarmu, seperti tembok, kertas, kulit, dan kain, memantulkan dengan cara ini. Karena itulah kamu bisa melihat mereka dari mana saja.',
    'Jadi tembok tidak gelap karena "tidak memantulkan". Tembok putih memantulkan hampir sama banyak dengan cermin. Bedanya hanya ke mana cahaya itu pergi. Tembok tidak jadi cermin karena permukaannya, dilihat dari dekat sekali, kasar.',
  ],
  description: 'Tebak dulu, remas foilnya sedikit demi sedikit, lalu intip potongan-potongannya dengan kaca pembesar.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-pantulan',
      judul: 'Teratur atau Baur?',
      prompt: 'Pasangkan setiap permukaan dengan cara utamanya memantulkan.',
      golongan: [
        { id: 'teratur', teks: 'Teratur, seperti cermin' },
        { id: 'baur', teks: 'Baur, ke segala arah' },
      ],
      butir: [
        {
          id: 'kaca-malam',
          teks: 'Kaca jendela di malam hari, dilihat dari dalam rumah yang terang',
          kunci: 'teratur',
          umpanBalik: { baur: 'Malam hari, kaca jendela memperlihatkan wajahmu dan isi kamar dengan jelas. Gambar yang jelas hanya mungkin dari pantulan teratur.' },
        },
        { id: 'hvs', teks: 'Kertas HVS', kunci: 'baur', umpanBalik: { teratur: umpanKasar } },
        {
          id: 'kolam-tenang',
          teks: 'Air kolam yang tenang',
          kunci: 'teratur',
          umpanBalik: { baur: 'Kolam yang tenang memantulkan pohon dan langit seperti cermin. Saat ada angin dan riak, barulah pantulannya pecah.' },
        },
        { id: 'tembok-cat', teks: 'Tembok bercat', kunci: 'baur', umpanBalik: { teratur: umpanKasar } },
        {
          id: 'layar-mati',
          teks: 'Layar HP yang mati',
          kunci: 'teratur',
          umpanBalik: { baur: 'Layar yang mati menampilkan wajahmu. Kalau ada gambar wajah, berarti teratur.' },
        },
        { id: 'kaos', teks: 'Kaos katun', kunci: 'baur', umpanBalik: { teratur: umpanKasar } },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-jalan-basah',
      judul: 'Jalan Basah di Malam Hari',
      prompt: 'Malam hari setelah hujan, lampu mobil dari arah depan menyilaukan pengendara motor, karena pantulannya di jalan basah. Kenapa jalan aspal yang kering tidak menyilaukan seperti itu?',
      opsi: [
        {
          id: 'air-bersinar',
          teks: 'Air hujan memancarkan cahaya sendiri',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik: 'Jalan basah memang tampak bercahaya, tapi hanya saat ada lampu. Air hanya meneruskan cahaya lampu mobil.',
        },
        { id: 'licin', teks: 'Lapisan air membuat permukaan licin, jadi pantulannya teratur dan mengarah ke pengendara; aspal kering kasar, jadi pantulannya baur', benar: true },
        { id: 'serap', teks: 'Aspal kering menyerap semua cahaya', benar: false, miskonsepsi: 'mis.baur-sama-dengan-serap', umpanBalik: umpanAspal },
        { id: 'tidak-pantul', teks: 'Aspal kering tidak memantulkan cahaya sama sekali', benar: false, miskonsepsi: 'mis.hanya-cermin-memantul', umpanBalik: umpanAspal },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-tembok-cermin',
      judul: 'Tembok Putih atau Cermin?',
      prompt: 'Mana yang memantulkan lebih banyak cahaya: tembok putih atau cermin?',
      opsi: [
        {
          id: 'cermin',
          teks: 'Cermin, karena tembok tidak memantulkan',
          benar: false,
          miskonsepsi: 'mis.hanya-cermin-memantul',
          umpanBalik:
            'Cermin memang terasa "lebih memantul" karena kilaunya tajam. Tapi tembok putih memantulkan sebagian besar cahaya yang mengenainya juga. Kalau tidak, tembok putih akan tampak kelabu.',
        },
        { id: 'hampir-sama', teks: 'Kira-kira sama banyak; bedanya ke mana pantulannya pergi', benar: true },
        {
          id: 'tembok',
          teks: 'Tembok, karena ia terlihat terang dari mana saja',
          benar: false,
          umpanBalik: 'Benar bahwa tembok terlihat terang dari mana saja, tapi itu karena pantulannya tersebar, bukan karena lebih banyak. Jumlahnya kira-kira sama.',
        },
      ],
    },
  ],
  explanation:
    'Permukaan yang licin memantulkan semua cahaya ke satu arah (pemantulan teratur), jadi ia tampak berkilau dari satu tempat dan gelap dari tempat lain; cermin, kaca, dan air tenang bekerja begini. Permukaan yang kasar terdiri dari potongan kecil yang miring ke segala arah; setiap potongan tetap memantul seperti cermin kecil, tetapi bersama-sama mereka menyebarkan cahaya ke segala arah (pemantulan baur). Karena itulah tembok, kertas, dan kain terlihat dari mana saja, padahal tembok putih memantulkan hampir sama banyak dengan cermin.',
  eksperimenRumah: {
    langkah:
      'Ambil dua potong aluminium foil dapur. Satu biarkan mulus, satu remas lalu buka lagi. Taruh keduanya di meja di bawah senter HP di ruangan setengah gelap. Tebak dulu: kalau kepalamu digeser ke kiri dan kanan, foil mana yang terangnya berubah-ubah? Lalu coba.',
    keselamatan: 'Jangan arahkan kilau pantulan senter ke mata orang lain.',
  },
} as const satisfies KontenLesson
