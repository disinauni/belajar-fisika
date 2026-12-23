import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Lesson #20 v1: node O29 ⊕ O30 (naskah 07 §2 #20; O30 hanya serat optik,
 * pergeseran lateral dibuang). Pemantulan sempurna, sudut kritis sebagai
 * sifat pasangan, cahaya terperangkap dalam aliran air.
 */
export const lessonO29 = {
  node: 'opt.O29',
  title: 'Saat Cahaya Tidak Bisa Keluar',
  judulLatihan: 'Latihan: Sudut Kritis',
  pengait: 'Lampu di dasar kolam menyorot ke atas, ke permukaan air. Kamu memiringkan lampunya pelan-pelan.',
  peraga: {
    label: 'Peraga: Lampu Kolam',
    pemicu: 'Terus miringkan lampunya. Sinar di udara makin merunduk mendekati permukaan. Kalau dimiringkan lebih jauh lagi, apa yang terjadi?',
    opsiTebakan: [
      { id: 'selalu-keluar', teks: 'Sinar di udara terus merunduk, tapi selalu keluar' },
      { id: 'pantul-semua', teks: 'Sinar tidak keluar lagi; semua cahaya dipantulkan kembali ke dalam air' },
      { id: 'berbalik', teks: 'Sinar keluar lewat jalur yang sama dengan sinar datang (berbalik)' },
      { id: 'menempel', teks: 'Cahaya berhenti di permukaan dan merambat sepanjang permukaan selamanya' },
    ],
    umpanBalikTebakan: {
      'selalu-keluar': 'Sepanjang unit ini setiap sinar selalu menemukan jalan keluar, jadi wajar menduga begitu. Tapi di sekitar 48,8° sinar di udara rebah di permukaan, lalu hilang. Semua cahaya dipantulkan ke bawah.',
      'pantul-semua': 'Tepat. Lewat sudut tertentu, tidak ada cahaya yang keluar; semuanya dipantulkan.',
      berbalik: 'Cahaya memang kembali ke dalam air, tapi tidak lewat jalan datangnya. Ia memantul seperti di cermin: sudut pantul sama dengan sudut datang, di sisi lain normal.',
      menempel: 'Tepat di sudut kritis, sinar di udara memang rebah sejajar permukaan. Tapi lebih miring sedikit saja, ia tidak menempel; semua cahaya dipantulkan kembali ke air.',
    },
    labelSudut: 'Kemiringan lampu',
    belumTebak: 'Tebak dulu, baru miringkan lampunya.',
    kurangi: 'Kurangi 0,1°',
    tambahi: 'Tambah 0,1°',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Semua cahaya dipantulkan',
    labelModel: 'Model: kecerahan sinar pantul dihitung dari rumus Fresnel; ia menguat perlahan, bukan muncul tiba-tiba.',
    labelAir: 'air',
    labelUdara: 'udara',
    labelNormal: 'normal',
    keadaan: {
      keluar: 'sebagian besar cahaya keluar ke udara',
      rebah: 'sinar di udara hampir rebah di permukaan',
      pantul: 'tidak ada cahaya yang keluar: pemantulan sempurna',
    },
    tantangan1: 'Tantangan 1: temukan sudut tepat ketika sinar di udara baru saja hilang.',
    tantangan1Selesai: 'Ketemu. Sudut ini disebut sudut kritis.',
    judulTahap2: 'Air yang mengalir',
    tahap2: 'Laser kini ditembakkan ke dalam aliran air dari lubang botol. Kenop baru: jari-jari belokan aliran.',
    labelJari: 'Jari-jari belokan',
    tantangan2: 'Tantangan 2: buat aliran melengkung setajam mungkin tanpa cahaya bocor.',
    bocor: 'titik cahaya bocor',
    tanpaBocor: 'tidak ada cahaya yang bocor',
    batasKetemu: 'Batasnya ketemu: lebih tajam sedikit, cahaya mulai bocor. Lengkungan landai menahan cahaya; lengkungan tajam membuat sinar menabrak permukaan di bawah sudut kritis.',
    alatPengantar: 'Coba di alat: ketik 1 dibagi 1,33 = 0,752. Lalu ketik bilangan yang lebih dari 1.',
    contohSinus: 'mis. 0,752',
    diagram: {
      'sb-kaca-tir': {
        prompt: 'Di dalam balok kaca (n = 1,50), sinar mengenai permukaan atas pada sudut 50° terhadap normal. Pilih apa yang terjadi di permukaan.',
        asal: 'kaca',
        tujuan: 'udara',
        sudut: 50,
        kunci: 'tidak-ada',
        arah: 'naik',
        umpanBalik: {
          'menjauhi-normal': 'Hitung dulu sudut kritis kaca (soal pertama). 50° lebih besar dari itu.',
          'mendekati-normal': 'Keluar ke udara tidak pernah mendekati normal. Lagi pula, 50° sudah melewati sudut kritis kaca.',
          lurus: 'Kaca dan udara berbeda, jadi sinar tidak bisa lewat lurus. Dan pada 50°, ia tidak lewat sama sekali.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Cahaya yang keluar dari air menjauhi normal, jadi sudutnya di udara selalu lebih besar dari sudutnya di air. Pada satu sudut, sudut di udara sudah 90°, rebah di permukaan. Lebih miring lagi, tidak ada lagi arah yang tersisa di udara: Snell meminta sinus yang lebih besar dari 1, dan di lingkaran berjari-jari 1 tidak ada titik sejauh itu dari normal. Maka semua cahaya dipantulkan. Ini pemantulan sempurna, dan "sempurna" di sini artinya seratus persen, bukan "hampir semua".',
    'Sudut tempat ini dimulai disebut sudut kritis. Ia milik pasangan bahan, dan hanya ada bila cahaya berjalan dari n besar ke n kecil. Aliran air tadi tidak berdinding cermin; cahaya terperangkap karena terus menabrak permukaan dalam di atas sudut kritis. Kabel serat optik internet bekerja dengan cara yang sama.',
  ],
  description: 'Tebak dulu, miringkan lampu kolam, lalu tembakkan laser ke aliran air.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-kritis-kaca',
      judul: 'Sudut Kritis Kaca–Udara',
      prompt: 'Berapa sudut kritis untuk cahaya di dalam kaca (n = 1,50) yang menuju udara (n = 1,00)? Petunjuk: di sudut kritis, sudut di udara = 90°, dan sin 90° = 1.',
      placeholder: 'mis. 30,0°',
      soal: {
        nilai: 41.81,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          { nilai: 0.6667, toleransiRelatif: 0.03, miskonsepsi: 'mis.sinus-dianggap-sudut', pesan: "Itu sinus sudut kritisnya. Ubah ke sudut dengan alat 'sudut dari sinus'." },
          { nilai: 48.75, toleransiRelatif: 0.012, miskonsepsi: 'mis.salin-angka-peraga', pesan: 'Itu sudut kritis air, dari peraga. Bahan di soal ini kaca.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-kritis-kaca-air',
      judul: 'Sudut Kritis Milik Pasangan',
      prompt: 'Sekarang balok kaca (n = 1,50) dicelupkan ke dalam air (n = 1,33). Berapa sudut kritis untuk cahaya di dalam kaca yang menuju air?',
      placeholder: 'mis. 30,0°',
      soal: {
        nilai: 62.46,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 41.81,
            toleransiRelatif: 0.012,
            miskonsepsi: 'mis.sudut-kritis-sifat-satu-bahan',
            pesan: "Itu untuk kaca–udara. Sudut kritis milik pasangan bahan: di dalam air, kaca 'melepas' cahaya lebih mudah, jadi sudutnya lebih besar.",
          },
          { nilai: 0.8867, toleransiRelatif: 0.03, miskonsepsi: 'mis.sinus-dianggap-sudut', pesan: 'Itu sinusnya (1,33 ÷ 1,50). Satu langkah lagi: ubah ke sudut.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-arah-mungkin',
      judul: 'Arah yang Mungkin',
      prompt: 'Mana yang bisa mengalami pemantulan sempurna?',
      opsi: [
        {
          id: 'udara-air',
          teks: 'Cahaya dari udara menuju permukaan air',
          benar: false,
          miskonsepsi: 'mis.TIR-renggang-ke-rapat',
          umpanBalik: 'Dari udara ke air atau kaca, cahaya membelok mendekati normal, jadi sudutnya di dalam selalu lebih kecil dari 90°. Selalu ada jalan masuk. Pemantulan sempurna hanya terjadi dari n besar ke n kecil.',
        },
        { id: 'berlian-udara', teks: 'Cahaya dari dalam berlian menuju udara', benar: true },
        {
          id: 'udara-kaca',
          teks: 'Cahaya dari udara menuju kaca',
          benar: false,
          miskonsepsi: 'mis.TIR-renggang-ke-rapat',
          umpanBalik: 'Dari udara ke air atau kaca, cahaya membelok mendekati normal, jadi sudutnya di dalam selalu lebih kecil dari 90°. Selalu ada jalan masuk. Pemantulan sempurna hanya terjadi dari n besar ke n kecil.',
        },
        {
          id: 'semua',
          teks: 'Semua, asal sudutnya cukup besar',
          benar: false,
          miskonsepsi: 'mis.TIR-renggang-ke-rapat',
          umpanBalik: 'Dari udara ke air atau kaca, cahaya membelok mendekati normal, jadi sudutnya di dalam selalu lebih kecil dari 90°. Selalu ada jalan masuk. Pemantulan sempurna hanya terjadi dari n besar ke n kecil.',
        },
      ],
    },
    { kind: 'khusus', id: 'sb-kaca-tir', judul: 'Ada atau Tidak?' },
  ],
  explanation:
    'Saat cahaya pergi dari n besar ke n kecil, ia menjauhi normal. Pada sudut kritis θc, sudut di bahan kedua sudah 90°: n₁ · sin θc = n₂ · 1, jadi sin θc = n₂ / n₁. Lebih miring dari θc, semua cahaya dipantulkan (pemantulan sempurna, 100 %). Air–udara 48,8°, kaca–udara 41,8°, kaca–air 62,5°, berlian–udara 24,4° (itulah sebabnya berlian berkilau). Dari n kecil ke n besar tidak ada sudut kritis. Serat optik dan aliran air memerangkap cahaya dengan cara ini.',
  eksperimenRumah: {
    langkah:
      '(a) Serat optik dari botol: lubangi botol plastik 1,5 L di dekat dasarnya, isi air, taruh di tepi baskom, dan matikan lampu. Sorotkan laser mainan dari sisi botol yang berseberangan, lurus ke lubang. Apakah cahaya mengikuti aliran dan membuat titik terang di dasar baskom? (b) Jendela di bawah air: angkat gelas bening berisi air di atas matamu dan lihat permukaan air dari bawah secara miring. Permukaannya tampak seperti cermin perak. Catat: cahaya mengikuti aliran, tidak, atau sebagian.',
    keselamatan:
      'Jangan pernah mengarahkan laser ke mata, termasuk lewat pantulan dari permukaan air dan botol (permukaan basah memantulkan ke arah tak terduga). Kerjakan di dekat bak atau kamar mandi, jauh dari stopkontak dan perangkat listrik. Biarkan orang dewasa yang melubangi botol dengan paku.',
  },
} as const satisfies KontenLesson
