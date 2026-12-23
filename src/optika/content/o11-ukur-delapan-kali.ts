import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O11: setiap pengukuran punya sebaran, rezim KE ZO-1 ⚠. Lesson #10
 * v1. Instrumen: NUM+sat (rentang, rata-rata) + PG sumber sebaran. Utang
 * ⟂U5: angka penting TIDAK diajarkan dan TIDAK dinilai; sebaran dinilai
 * lewat rentang (maks − min). Peraga: delapan kali mengukur bercak laser
 * berlebar dengan dudukan yang bergeser (mulberry32, σ = 0,7°) + panel M2.
 */
export const lessonO11 = {
  node: 'opt.O11',
  title: 'Mengukur Sudut dan Sebarannya',
  judulLatihan: 'Latihan: Membaca Sebaran',
  pengait: 'Kamu dan temanmu mengukur sudut pantul berkas laser yang sama, dengan busur yang sama. Hasilmu 41°, hasil temanmu 44°.',
  peraga: {
    label: 'Peraga: Delapan Kali Mengukur',
    pemicu: 'Kamu akan mengukur sudut yang sama 8 kali, sehati-hati mungkin. Berapa kira-kira selisih ukuran terbesar dan terkecilmu?',
    opsiTebakan: [
      { id: 'nol', teks: '0°: kalau hati-hati, semuanya sama' },
      { id: 'kecil', teks: 'Sekitar 1° sampai 5°' },
      { id: 'besar', teks: 'Lebih dari 10°' },
    ],
    umpanBalikTebakan: {
      nol: 'Itu harapan yang wajar, dan memang begitulah buku sering menampilkan angka: satu, rapi. Tapi bercaknya lebar dan dudukannya tidak pernah persis sama. Hati-hati memperkecil sebaran, tapi tidak menghapusnya.',
      kecil: 'Datamu sendiri yang menjawab: selisihnya beberapa derajat, tidak nol dan tidak besar.',
      besar: 'Kalau kamu hati-hati, sebarannya jauh lebih kecil dari itu. Bandingkan dengan datamu.',
    },
    dataRentang: 'Rentangmu {r}°.',
    dataTeliti: 'Kamu sangat teliti, tapi tetap tidak nol.',
    judulHasilTepat: 'Tebakanmu cocok dengan datamu',
    judulHasilMeleset: 'Datamu berkata lain',
    petunjukUkur: 'Seret penanda ke tengah bercak, lalu catat. Setiap kali dicatat, laser dinyalakan lagi dan dudukannya bergeser sedikit.',
    judulRingkas: 'Laser, cermin, dan kertas busur',
    judulKertas: 'Kertas busur (diperbesar)',
    geserKiri1: 'Geser penanda 1° ke kiri',
    geserKiri01: 'Geser penanda 0,1° ke kiri',
    geserKanan01: 'Geser penanda 0,1° ke kanan',
    geserKanan1: 'Geser penanda 1° ke kanan',
    bacaan: 'Bacaanmu: {x}°',
    catat: 'Catat, lalu nyalakan lagi',
    judulTabel: 'Ukuranmu',
    judulSet1: 'Berkas lebar (4 mm)',
    judulSet2: 'Berkas sempit (1 mm)',
    rentang: 'Rentang',
    rataRata: 'Rata-rata',
    tebakanmu: 'tebakanmu',
    berkasSempit: 'Berkas sempit',
    tantangan: 'Nyalakan "berkas sempit", lalu ukur 8 kali lagi. Apakah rentangnya berubah?',
    bandingkan: 'Berkas lebar: rentang {a}°. Berkas sempit: rentang {b}°.',
    ringkasan: 'Ukuran {n} dari 8. Penanda di {x}°.',
  },
  sesudahPeraga: [
    'Delapan ukuranmu tidak sama, padahal sudutnya tidak berubah dan kamu sudah hati-hati. Ini bukan kesalahan. Ini sifat setiap pengukuran. Bercak laser punya lebar, jadi "tengahnya" harus kamu taksir. Dudukan bergeser sedikit setiap kali disentuh. Busur pun hanya bergaris tiap derajat.',
    'Karena itu, satu ukuran saja tidak pernah cukup. Ukur berulang kali, lalu laporkan dua hal: nilai terbaik (rata-rata ukuranmu) dan seberapa lebar sebarannya. Cara paling sederhana untuk sebaran adalah rentang, yaitu ukuran terbesar dikurangi yang terkecil. Hasil yang jujur ditulis misalnya "43°, dengan rentang 4°".',
    'Berkas sempit memperkecil rentang, karena satu sumber ketidakpastian, yaitu lebar bercak, berkurang. Jadi ketidakpastian tidak hanya datang dari busur. Ia juga datang dari cahayanya, dan dari tanganmu. Pengait tadi? 41° dan 44° sama-sama wajar.',
  ],
  description: 'Tebak dulu, lalu ukur bercak laser delapan kali dan lihat sebarannya sendiri.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-rentang',
      judul: 'Rentang',
      prompt: 'Delapan ukuran sudut pantul (°): 43, 41, 44, 42, 43, 45, 42, 43. Berapa rentangnya?',
      placeholder: 'mis. 3°',
      soal: {
        nilai: 4,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0,
        angkaPentingMin: 1,
        jebakan: [
          { nilai: 45, miskonsepsi: 'mis.rentang-terbesar', pesan: 'Itu ukuran terbesar. Rentang adalah terbesar dikurangi terkecil.' },
          { nilai: 41, miskonsepsi: 'mis.rentang-terkecil', pesan: 'Itu ukuran terkecil.' },
          { nilai: 2, miskonsepsi: 'mis.rentang-setengah', pesan: 'Itu setengah rentang. Kadang memang dipakai, tapi di sini yang ditanya rentang penuh.' },
          { nilai: 42.875, toleransiRelatif: 0.004, miskonsepsi: 'mis.sebaran-nilai-tengah', pesan: 'Itu nilai tengahnya, bukan sebarannya.' },
          { nilai: 43, miskonsepsi: 'mis.sebaran-nilai-tengah', pesan: 'Itu nilai tengahnya, bukan sebarannya.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-rata-rata',
      judul: 'Rata-rata',
      prompt: 'Dari data yang sama, berapa rata-ratanya? Kalkulator boleh dipakai.',
      placeholder: 'mis. 40,5°',
      soal: {
        nilai: 42.875,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0.15,
        jebakan: [
          { nilai: 343, miskonsepsi: 'mis.rata-rata-jumlah', pesan: 'Itu jumlah kedelapan ukuran. Bagi dengan banyaknya ukuran.' },
          { nilai: 49, miskonsepsi: 'mis.rata-rata-pembagi', pesan: 'Ada 8 ukuran, bukan 7.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-kelompok',
      judul: 'Kelompok Mana yang Lebih Bisa Dipercaya?',
      prompt:
        'Kelompok A mengukur 3 kali dan mendapat 40°, 40°, 40° (busur mereka hanya bergaris tiap 5°). Kelompok B mengukur 8 kali dengan busur bergaris tiap 1°: rata-rata 41°, rentang 3°. Hasil mana yang lebih bisa dipercaya?',
      opsi: [
        {
          id: 'a-sama',
          teks: 'A, karena hasilnya sama semua',
          benar: false,
          miskonsepsi: 'mis.ukur-hati-hati-tanpa-sebaran',
          umpanBalik: 'Hasil yang sama memang terasa meyakinkan. Tapi busur yang bergaris tiap 5° memaksa setiap ukuran menjadi 40 atau 45. Sebarannya tersembunyi, bukan hilang.',
        },
        { id: 'b', teks: 'B, karena lebih banyak ukuran dan sebarannya terlihat; hasil A sama hanya karena busurnya kasar', benar: true },
        {
          id: 'sama-saja',
          teks: 'Sama saja, karena angkanya hampir sama',
          benar: false,
          umpanBalik: 'Angkanya mirip, tapi hanya B yang bisa memberi tahu seberapa yakin kita.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-berkas-lebar',
      judul: 'Berkas yang Lebih Lebar',
      prompt: 'Kalau berkas laser yang dipakai lebih lebar, sebaran ukuranmu biasanya…',
      opsi: [
        { id: 'mengecil', teks: 'mengecil', benar: false, umpanBalik: 'Berkas lebar lebih terang dan mudah dilihat, tapi tengahnya lebih kabur.' },
        { id: 'membesar', teks: 'membesar', benar: true },
        {
          id: 'tetap',
          teks: 'tetap, karena busurnya sama',
          benar: false,
          miskonsepsi: 'mis.ketidakpastian-hanya-alat',
          umpanBalik: 'Busur memang salah satu sumbernya, tapi bukan satu-satunya. Bercak yang lebar membuat "tengahnya" lebih sulit ditentukan.',
        },
      ],
    },
  ],
  explanation:
    'Setiap pengukuran punya sebaran, bahkan kalau kamu sangat hati-hati. Laporkan dua angka: nilai terbaik (rata-rata) dan sebarannya. Sebaran paling sederhana adalah rentang: ukuran terbesar dikurangi terkecil. Sebaran datang dari alat (garis busur), dari benda yang diukur (bercak yang lebar), dan dari tangan (dudukan yang bergeser). Hasil yang sama persis biasanya berarti alatnya terlalu kasar untuk memperlihatkan sebarannya.',
  eksperimenRumah: {
    langkah:
      'Pakai susunan busur kertas dan senter bercelah dari lesson sebelumnya. Pertahankan senter di posisi yang sama (tandai dengan selotip), lalu ukur sudut pantul 8 kali, menyalakan ulang senter setiap kali. Catat kedelapan angkanya dan hitung rentangnya. Rentang 0° sampai 15° wajar. Delapan angka sama persis? Busurmu mungkin terlalu kasar, atau kamu membulatkan; coba taksir sampai setengah derajat. Rentang lebih dari 15°? Periksa apakah senter atau cerminnya ikut bergeser.',
    keselamatan:
      'Senter HP bercelah sudah cukup. Kalau memakai laser pointer: hanya di bawah pengawasan orang dewasa, jangan pernah ke mata, dan tutup arah pantulan dengan buku supaya tidak memantul ke wajah.',
  },
} as const satisfies KontenLesson
