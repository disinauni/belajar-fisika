import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Lesson #19 v1: node O28 (naskah 07 §2 #19). Kedalaman semu sebagai
 * bayangan maya; h' = h/n hanya untuk pandangan hampir tegak (batas model).
 * Peraga: ember 40 cm dan mata di busur.
 */
export const lessonO28 = {
  node: 'opt.O28',
  title: 'Kedalaman Semu',
  judulLatihan: 'Latihan: Seberapa Dalam Sebenarnya?',
  pengait: 'Kamu berdiri di tepi kolam dan melihat ubin di dasarnya. Seberapa dalam kolam itu?',
  peraga: {
    label: 'Peraga: Ember dan Mata',
    pemicu: 'Mata tepat di atas, melihat lurus ke bawah. Koin di dasar ember sedalam 40 cm tampak berada di…',
    opsiTebakan: [
      { id: 'kurang', teks: 'Kurang dari 40 cm di bawah permukaan' },
      { id: 'tepat', teks: 'Tepat 40 cm; melihat lurus, jadi tidak ada belokan' },
      { id: 'lebih', teks: 'Lebih dari 40 cm' },
      { id: 'permukaan', teks: 'Di permukaan air' },
    ],
    umpanBalikTebakan: {
      kurang: 'Tepat. Koin tampak sekitar 30 cm di bawah permukaan.',
      tepat: 'Masuk akal setelah lesson arah belokan: sinar tepat di normal tidak berbelok. Tapi matamu tidak menerima satu sinar. Ia menerima seberkas sinar yang sedikit miring, dan sinar-sinar itu berbelok. Koin tampak sekitar 30 cm.',
      lebih: 'Air tidak memperdalam. Perpanjangan sinar yang masuk ke matamu bertemu di atas koin, bukan di bawahnya: sekitar 30 cm.',
      permukaan: 'Koin memang tampak naik, tapi tidak sampai ke permukaan. Perpanjangan sinarnya bertemu sekitar 30 cm di bawah permukaan.',
    },
    labelMata: 'Posisi mata',
    belumTebak: 'Tebak dulu, baru lihat.',
    tombolLihat: 'Lihat dari atas',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Koin tampak lebih dangkal',
    labelModel: 'Model: dua sinar ke tepi pupil digambar; pupil diperbesar supaya keduanya terlihat terpisah.',
    labelKoin: 'koin',
    labelBayangan: 'bayangan',
    tampak: 'Koin tampak',
    diBawah: 'di bawah permukaan',
    sebenarnya: 'sebenarnya 40 cm',
    tantangan: 'Tantangan: temukan posisi mata yang membuat koin tampak paling dangkal.',
    syaratSelesai: 'Geser mata sampai miring sekali (minimal 60° dari tegak).',
  },
  sesudahPeraga: [
    'Melihat lurus ke bawah pun, koin tampak lebih tinggi. Matamu tidak menerima satu sinar, melainkan seberkas sinar yang sedikit melebar, dan sinar-sinar di tepi berkas itu berbelok menjauhi normal saat keluar dari air. Ditelusuri balik, mereka seolah berasal dari titik yang lebih tinggi. Itu bayangan maya koin, sama jenisnya dengan bayangan di cermin datar: tidak ada cahaya yang benar-benar berasal dari sana.',
    'Untuk pandangan hampir tegak, kedalaman tampak = kedalaman sebenarnya dibagi n. Untuk air, sekitar tiga perempat. Kalau kamu melihat miring, kolam tampak makin dangkal lagi, dan rumus sederhana tadi tidak berlaku. Inilah sebabnya kolam yang tampak setinggi pinggang bisa ternyata setinggi dada. Sebelum melompat ke air yang belum kamu kenal, jangan percaya matamu.',
  ],
  description: 'Tebak dulu, lihat dari atas, lalu geser matamu ke samping.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-kolam',
      judul: 'Kedalaman Tampak',
      prompt: 'Kolam renang sedalam 2,0 m berisi air (n = 1,33). Dilihat hampir tegak dari atas, berapa kedalaman yang tampak?',
      placeholder: 'mis. 1,2 m',
      soal: {
        nilai: 1.504,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 2.66,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.air-memperdalam',
            pesan: 'Hasilmu lebih dalam dari kolamnya. Di peraga, koin tampak naik, bukan turun. Bagi dengan n, jangan kali.',
          },
          { nilai: 2.0, toleransiRelatif: 0.01, miskonsepsi: 'mis.tegak-tak-ada-efek', pesan: 'Itu kedalaman sebenarnya. Pertanyaannya kedalaman yang terlihat.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-ikan',
      judul: 'Balik Arah',
      prompt: 'Ikan di akuarium tampak 0,60 m di bawah permukaan, dilihat tegak dari atas. Berapa kedalaman ikan sebenarnya? (n air = 1,33)',
      placeholder: 'mis. 1,2 m',
      soal: {
        nilai: 0.798,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 0.451,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.air-memperdalam',
            pesan: 'Kamu membagi lagi. Ikan sebenarnya lebih dalam dari yang terlihat, jadi jawabannya harus lebih dari 0,60 m.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-miring',
      judul: 'Kapan Rumusnya Berlaku?',
      prompt: 'Seorang anak berdiri di tepi kolam dan melihat ujung kolam yang jauh, dengan pandangan sangat miring. Kedalaman yang tampak di sana…',
      opsi: [
        {
          id: 'h-per-n',
          teks: 'Sama dengan h/n, seperti biasa',
          benar: false,
          miskonsepsi: 'mis.rumus-berlaku-semua-sudut',
          umpanBalik: 'h/n hanya berlaku untuk pandangan hampir tegak. Di peraga, menyeret mata ke samping membuat koin naik lebih tinggi lagi.',
        },
        { id: 'lebih-dangkal', teks: 'Lebih dangkal lagi dari h/n', benar: true },
        {
          id: 'sebenarnya',
          teks: 'Sama dengan kedalaman sebenarnya',
          benar: false,
          umpanBalik: 'Pandangan miring justru membuat cahaya berbelok lebih banyak di permukaan. Di peraga, koin malah tampak makin dangkal.',
        },
        {
          id: 'lebih-dalam',
          teks: 'Lebih dalam dari sebenarnya',
          benar: false,
          miskonsepsi: 'mis.air-memperdalam',
          umpanBalik: 'Air tidak pernah membuat dasar tampak lebih dalam. Di peraga, setiap posisi mata membuat koin tampak naik.',
        },
      ],
    },
  ],
  explanation:
    'Benda di dalam air tampak di bayangan mayanya: titik tempat perpanjangan sinar yang keluar dari air bertemu. Karena sinar menjauhi normal saat keluar, bayangan itu lebih tinggi dari benda. Untuk pandangan hampir tegak, kedalaman tampak = kedalaman sebenarnya / n (air: sekitar tiga perempat); untuk pandangan miring, dasar tampak lebih dangkal lagi dan rumus itu tidak berlaku. Air selalu lebih dalam dari kelihatannya.',
  eksperimenRumah: {
    langkah:
      'Bahan: ember atau baskom, koin, penggaris, air, sumpit atau tusuk sate. Dari atas, tanpa melihat ke dalam air dari samping, turunkan ujung sumpit di luar ember sampai sejajar dengan tempat koin terlihat, lalu ukur. Sesudah itu ukur kedalaman air sebenarnya. Bandingkan: sebenarnya dibagi tampak biasanya 1,15–1,45. Kalau di luar itu, apakah kamu melihat tegak dari atas? Dari samping, rasionya berubah. Itu bukan kesalahan; itu soal latihan ketiga.',
    keselamatan: 'Tidak ada risiko khusus. Ingat pesan dari lesson ini: kolam dan sungai selalu lebih dalam dari kelihatannya.',
  },
} as const satisfies KontenLesson
