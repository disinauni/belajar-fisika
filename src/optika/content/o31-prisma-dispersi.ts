import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Lesson #21 v1: node O31 (naskah 07 §2 #21; hitungan sudut deviasi
 * dibuang, urutan dan arah dipertahankan). Prisma memisahkan warna yang
 * sudah ada; n kaca per warna; batas model sinar (kenapa n berbeda).
 */
export const lessonO31 = {
  node: 'opt.O31',
  title: 'Prisma dan Warna Cahaya',
  judulLatihan: 'Latihan: Warna dan Prisma',
  pengait: 'Cahaya putih lampu senter masuk ke sepotong kaca berbentuk segitiga, dan di dinding muncul pelangi.',
  peraga: {
    label: 'Peraga: Prisma dan Tiga Lampu',
    pemicu: 'Sekarang sumbernya diganti menjadi lampu merah saja. Di dinding akan muncul…',
    opsiTebakan: [
      { id: 'pelangi', teks: 'Pelangi lengkap, karena prisma membuat warna' },
      { id: 'merah', teks: 'Titik merah saja' },
      { id: 'dekat-merah', teks: 'Merah ditambah jingga dan kuning (warna "di dekat" merah)' },
      { id: 'kosong', teks: 'Tidak ada apa-apa, karena prisma butuh cahaya putih' },
    ],
    umpanBalikTebakan: {
      pelangi: 'Pelangi memang tampak "lahir" di dalam prisma, jadi wajar menduga begitu. Tapi lampu merah masuk, hanya merah yang keluar. Prisma tidak membuat warna.',
      merah: 'Tepat. Merah masuk, merah keluar.',
      'dekat-merah': 'Prisma tidak menggeser warna ke tetangganya. Yang muncul hanya merah, persis yang masuk.',
      kosong: 'Prisma tetap membelokkan cahaya merah; ia hanya tidak punya warna lain untuk dipisahkan. Di dinding muncul titik merah.',
    },
    belumTebak: 'Tebak dulu, baru ganti lampunya.',
    labelSumber: 'Lampu',
    sumber: { putih: 'putih', merah: 'merah saja', hijau: 'hijau saja' },
    tombolPasang: 'Pasang prisma kedua terbalik',
    tombolLepas: 'Lepas prisma kedua',
    labelPembesar: 'Pembesar sebaran ×10',
    peringatanPembesar: 'Dibesar-besarkan supaya terlihat; sebaran sungguhan 10× lebih sempit.',
    judulDinding: 'Dinding, dilihat dari dekat',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Hanya titik merah',
    labelModel: 'Model: n kaca per warna dari tabel (merah 1,514 … ungu 1,530); sinar digambar satu per warna.',
    tantangan: 'Tantangan: buat cahaya putih masuk, warna terpisah, lalu putih lagi.',
    tantanganSelesai: 'Putih lagi. Prisma kedua membatalkan pekerjaan prisma pertama.',
    keadaanDinding: {
      pelangi: 'di dinding: pita warna',
      satu: 'di dinding: satu titik berwarna',
      putih: 'di dinding: titik putih',
    },
    urutan: {
      prompt: 'Susun kartu warna dari yang paling sedikit dibelokkan prisma sampai yang paling banyak.',
      awal: 'paling sedikit',
      akhir: 'paling banyak',
      warna: { merah: 'merah', jingga: 'jingga', kuning: 'kuning', hijau: 'hijau', biru: 'biru', ungu: 'ungu' },
      naik: 'Geser ke atas',
      turun: 'Geser ke bawah',
      umpanBalik: {
        terbalik: 'Urutanmu benar, arahnya terbalik. Warna dengan n paling besar dibelokkan paling banyak: ungu.',
        hampir: 'Hampir. Urutannya sama dengan pelangi: me-ji-ku-hi-bi-(ni)-u.',
        salah: 'Belum tepat. Lihat lagi pita di dinding peraga: warna mana yang paling dekat dengan arah semula, dan mana yang paling jauh?',
      },
    },
  },
  sesudahPeraga: [
    'Lampu merah masuk, merah keluar. Tidak ada warna baru. Jadi warna-warna pelangi tadi sudah ada di dalam cahaya putih sejak awal; prisma hanya memisahkannya. Caranya: n kaca sedikit berbeda untuk setiap warna. Untuk merah sekitar 1,514, untuk ungu sekitar 1,530. Ungu dibelokkan paling banyak, merah paling sedikit, dan sisanya berurutan di antaranya. Prisma kedua yang terbalik membelokkan setiap warna balik dengan jumlah yang sama, sehingga semuanya bertemu lagi menjadi putih.',
    'Isaac Newton melakukan percobaan yang mirip pada 1666. Satu hal lagi: model sinar kita bisa menyatakan bahwa n berbeda per warna, tapi tidak bisa menjelaskan kenapa. Untuk itu, cahaya harus dipandang sebagai gelombang. Itu batas pertama model ini yang kita temui di Unit 3.',
  ],
  description: 'Tebak dulu, ganti lampunya, lalu pasang prisma kedua terbalik.',
  latihan: [
    { kind: 'khusus', id: 'urutan-warna', judul: 'Urutan Belokan' },
    {
      kind: 'pg',
      id: 'pg-penyaring',
      judul: 'Penyaring Hijau',
      prompt: 'Cahaya putih dilewatkan ke kaca film hijau, lalu ke prisma. Di dinding muncul…',
      opsi: [
        {
          id: 'pelangi-hijau',
          teks: 'Pelangi lengkap tapi kehijauan',
          benar: false,
          miskonsepsi: 'mis.prisma-menciptakan-warna',
          umpanBalik: 'Penyaring hijau sudah membuang warna lain sebelum cahaya sampai di prisma. Prisma tidak bisa memisahkan warna yang tidak ada.',
        },
        { id: 'hijau', teks: 'Hanya hijau', benar: true },
        {
          id: 'kebalikan',
          teks: 'Hijau dan warna kebalikannya (ungu/merah)',
          benar: false,
          miskonsepsi: 'mis.prisma-menggeser-warna',
          umpanBalik: 'Prisma tidak menambahkan "pasangan" sebuah warna. Di peraga, lampu hijau saja menghasilkan titik hijau saja.',
        },
        {
          id: 'putih',
          teks: 'Putih',
          benar: false,
          umpanBalik: 'Putih butuh semua warna bersama-sama. Sesudah penyaring hijau, yang tersisa hanya hijau.',
        },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-sebaran',
      judul: 'Seberapa Kecil Sebarannya?',
      prompt: 'Cahaya putih masuk dari udara ke permukaan kaca dengan sudut datang 45°. n kaca untuk merah 1,514 dan untuk ungu 1,530. Berapa selisih sudut bias merah dan ungu? (Alat "sudut dari sinus" ada di bawah latihan.)',
      placeholder: 'mis. 1,5°',
      soal: {
        nilai: 0.316,
        satuan: '°',
        toleransiMutlak: 0.06,
        jebakan: [
          { nilai: 27.84, toleransiRelatif: 0.006, miskonsepsi: 'mis.satu-sudut-bukan-selisih', pesan: 'Itu salah satu sudutnya. Soal menanyakan selisihnya.' },
          { nilai: 27.53, toleransiRelatif: 0.006, miskonsepsi: 'mis.satu-sudut-bukan-selisih', pesan: 'Itu salah satu sudutnya. Soal menanyakan selisihnya.' },
        ],
      },
    },
  ],
  explanation:
    'Cahaya putih adalah campuran warna. Indeks bias kaca sedikit berbeda untuk tiap warna (merah 1,514 … ungu 1,530), jadi setiap permukaan membelokkan tiap warna sedikit berbeda: ungu paling banyak, merah paling sedikit. Prisma memisahkan warna yang sudah ada; ia tidak membuat warna baru, dan prisma kedua yang terbalik menyatukannya lagi. Sebarannya kecil (pada 45°, sekitar 0,3° per permukaan); pelangi prisma tampak lebar karena dindingnya jauh dan cahaya berbelok dua kali.',
  eksperimenRumah: {
    langkah:
      'Pilih salah satu: (a) gelas bening penuh air di tepi jendela yang terkena matahari pagi atau sore, dengan kertas putih di lantai; (b) CD atau DVD bekas dan lampu senter; (c) semprotan air dengan matahari di belakang punggungmu. Cari pelanginya, lalu catat urutan warna yang terlihat dari tepi ke tepi. Pada CD, urutannya bisa terbalik; itu tidak apa-apa.',
    keselamatan:
      'Jangan pernah menatap matahari langsung, juga tidak melalui gelas, prisma, atau CD. Lihat pelanginya di kertas atau di dinding, bukan sumbernya. Taruh gelas kaca di tempat yang stabil; pakai gelas plastik bening bila ada anak kecil.',
  },
} as const satisfies KontenLesson
