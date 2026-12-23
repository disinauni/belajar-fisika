import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Lesson #15 v1: node O24 ⊕ O08 (naskah 07-naskah-unit-3-5.md §2 #15).
 * Cahaya berbelok tepat di batas dua bahan; tembus/baur/tak tembus.
 * Rezim FN, nol angka. Peraga: cangkir dan teko (koin "muncul").
 */
export const lessonO24 = {
  node: 'opt.O24',
  title: 'Cahaya Berbelok di Permukaan Air',
  judulLatihan: 'Latihan: Di Mana Cahaya Berbelok?',
  pengait: 'Sebuah koin tergeletak di dasar cangkir kosong. Dari tempatmu duduk, koin itu tersembunyi di balik bibir cangkir.',
  peraga: {
    label: 'Peraga: Cangkir dan Teko',
    pemicu: 'Kalau cangkir diisi air pelan-pelan dan kamu tidak bergerak sedikit pun, apa yang terjadi pada koin?',
    opsiTebakan: [
      { id: 'tetap', teks: 'Tetap tersembunyi; air bening tidak mengubah apa-apa' },
      { id: 'muncul', teks: 'Koin mulai terlihat' },
      { id: 'lebih-dalam', teks: 'Terlihat, tapi tampak lebih dalam' },
      { id: 'berwarna', teks: 'Terlihat hanya kalau airnya berwarna' },
    ],
    umpanBalikTebakan: {
      tetap: 'Masuk akal: air bening seperti tidak berbuat apa-apa, dan cahaya berjalan lurus. Tapi lihat jendela pandang: koin muncul di atas bibir cangkir, padahal kamu dan koin diam.',
      muncul: 'Tepat. Koin muncul tanpa ada yang bergerak, selain air.',
      'lebih-dalam': 'Koin memang muncul, tapi arahnya kebalikan: ia tampak naik, lebih tinggi dari tempat sebenarnya. Kalau tampak lebih dalam, ia akan makin tersembunyi.',
      berwarna: 'Air di peraga ini bening sama sekali, dan koin tetap muncul. Warna tidak dibutuhkan; yang dibutuhkan hanya batas antara air dan udara.',
    },
    labelTuang: 'Tuang air',
    belumTebak: 'Tebak dulu, baru tuang.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Koinnya muncul',
    labelModel: 'Model: satu sinar dari tepi koin digambar; matamu sebenarnya menerima seberkas sinar.',
    tandaBelok: 'di sini cahaya berbelok',
    judulInset: 'Yang terlihat dari matamu',
    tahapDua: 'Sekarang ganti isi cangkir. Bahan lain, tinggi yang sama: koinnya terlihat jelas, kabur, atau tidak sama sekali?',
    labelGanti: 'Isi cangkir',
    isi: {
      air: 'air',
      kaca: 'kaca padat',
      kertas: 'kertas minyak',
      kayu: 'kayu',
    },
    kejelasan: {
      jelas: 'koin terlihat jelas',
      kabur: 'cahaya lewat, koin kabur',
      tidak: 'koin tidak terlihat',
    },
    sudahDicoba: 'Sudah dicoba:',
    syaratSelesai: 'Coba setidaknya dua isi selain air.',
    ringkasan: {
      tinggiIsi: 'Tinggi isi',
      dari: 'dari',
      cm: 'cm',
    },
  },
  sesudahPeraga: [
    'Kamu tidak bergerak, koinnya juga tidak. Yang berubah hanya satu hal: sekarang ada air di antara koin dan matamu. Cahaya dari koin berjalan lurus di dalam air, lalu berbelok tepat di permukaan, di tempat air bertemu udara. Sesudah itu ia lurus lagi. Belokan itulah yang membuatnya bisa melewati bibir cangkir dan sampai ke matamu. Otakmu tidak tahu ada belokan; ia mengira cahaya datang lurus, jadi koin tampak lebih tinggi dari tempat sebenarnya.',
    'Fisikawan menyebut belokan di batas ini pembiasan. Hati-hati: "bias" di sini bukan "berat sebelah" seperti dalam "berita yang bias". Artinya hanya: arah cahaya berubah saat pindah bahan. Kertas minyak membiarkan cahaya lewat tapi mengacaknya; kayu tidak meloloskannya sama sekali.',
  ],
  description: 'Tebak dulu, tuang airnya pelan-pelan, lalu ganti isi cangkir dengan bahan lain.',
  latihan: [
    {
      kind: 'pg',
      id: 'pg-sedotan',
      judul: 'Di Mana Sedotan "Patah"?',
      prompt: 'Sedotan dicelupkan miring ke gelas berisi air. Dilihat dari samping, sedotan tampak patah. Di mana letak patahannya?',
      opsi: [
        { id: 'permukaan', teks: 'Tepat di permukaan air', benar: true },
        {
          id: 'dasar',
          teks: 'Di dasar gelas',
          benar: false,
          umpanBalik: 'Bagian bawah sedotan tidak menyentuh batas apa pun yang baru. Cahaya berbelok di batas antara dua bahan, dan batas itu ada di permukaan air.',
        },
        {
          id: 'melengkung',
          teks: 'Tidak di satu tempat: sedotan melengkung pelan sepanjang air',
          benar: false,
          miskonsepsi: 'mis.belok-sepanjang-medium',
          umpanBalik: 'Wajar mengira air "mendorong" cahaya terus-menerus. Tapi di peraga tadi, berkas di dalam air lurus. Belokannya hanya terjadi di batas.',
        },
        {
          id: 'benar-bengkok',
          teks: 'Sedotannya benar-benar bengkok karena air',
          benar: false,
          miskonsepsi: 'mis.sedotan-benar-bengkok',
          umpanBalik: 'Coba angkat sedotannya: ia lurus. Yang berbelok adalah jalan cahaya, bukan sedotannya.',
        },
      ],
    },
    {
      kind: 'cocok',
      id: 'cocok-tembus',
      judul: 'Tembus, Baur, Tak Tembus',
      prompt: 'Cocokkan benda dengan apa yang terjadi pada cahaya yang mengenainya.',
      golongan: [
        { id: 'tembus', teks: 'Tembus: benda di baliknya terlihat jelas' },
        { id: 'baur', teks: 'Baur: cahaya lewat, benda di baliknya tidak jelas' },
        { id: 'tak-tembus', teks: 'Tak tembus: cahaya tidak lewat' },
      ],
      butir: [
        {
          id: 'kaca-jendela',
          teks: 'Kaca jendela bening',
          kunci: 'tembus',
          umpanBalik: { baur: 'Lewat kaca jendela bening kamu bisa membaca tulisan di seberang jalan. Arah cahaya tidak diacak.' },
        },
        {
          id: 'kertas-minyak',
          teks: 'Kertas minyak (kertas roti)',
          kunci: 'baur',
          umpanBalik: {
            tembus: 'Di peraga, koin di bawah kertas minyak hanya tampak sebagai noda kabur. Cahaya lewat, tapi arahnya diacak.',
            'tak-tembus': 'Angkat kertas roti ke arah lampu: terang di baliknya masih tembus. Cahaya lewat, hanya diacak.',
          },
        },
        {
          id: 'triplek',
          teks: 'Triplek',
          kunci: 'tak-tembus',
          umpanBalik: { baur: 'Lampu di balik triplek tidak membuat triplek bercahaya sama sekali. Kayu tidak meloloskan cahaya.' },
        },
        {
          id: 'air-jernih',
          teks: 'Air jernih dalam toples',
          kunci: 'tembus',
          umpanBalik: { baur: 'Air jernih meloloskan cahaya tanpa mengacaknya; koin di dasar cangkir terlihat tajam, hanya bergeser.' },
        },
        {
          id: 'kaca-buram',
          teks: 'Kaca buram kamar mandi',
          kunci: 'baur',
          umpanBalik: {
            'tak-tembus': 'Kamar mandi berkaca buram tetap terang di siang hari. Cahaya lewat, tetapi arahnya diacak.',
            tembus: 'Lewat kaca buram kamu tidak bisa melihat jelas orang di baliknya, hanya bayangan samar. Arah cahayanya diacak.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-kolam',
      judul: 'Ke Mana Koin Tampak?',
      prompt: 'Kali ini kamu melihat koin di dasar kolam dari tepi kolam. Dibandingkan letak sebenarnya, koin tampak…',
      opsi: [
        { id: 'lebih-tinggi', teks: 'Lebih tinggi (lebih dekat ke permukaan)', benar: true },
        {
          id: 'sama',
          teks: 'Di tempat yang sama',
          benar: false,
          umpanBalik: 'Kalau tempatnya sama, koin di cangkir tadi tidak akan muncul. Ada yang bergeser.',
        },
        {
          id: 'lebih-dalam',
          teks: 'Lebih dalam',
          benar: false,
          miskonsepsi: 'mis.air-memperdalam',
          umpanBalik: "Di peraga, koin justru 'naik' ke atas bibir cangkir. Cahaya yang berbelok di permukaan membuat otak menelusurinya balik ke titik yang lebih tinggi.",
        },
        {
          id: 'tak-terlihat',
          teks: 'Tidak terlihat sama sekali',
          benar: false,
          umpanBalik: 'Air kolam yang jernih meloloskan cahaya, seperti air di cangkir. Koin tetap terlihat, hanya tidak di tempat sebenarnya.',
        },
      ],
    },
  ],
  explanation:
    'Cahaya berjalan lurus selama tetap di satu bahan, dan berbelok tepat di batas tempat ia pindah ke bahan lain: itulah pembiasan. Mata dan otak selalu menelusuri cahaya yang datang secara lurus ke belakang, jadi benda di dalam air tampak bergeser, biasanya lebih tinggi dari tempat sebenarnya. Bahan bisa tembus (cahaya lewat dengan arah teratur), baur (cahaya lewat tapi arahnya diacak), atau tak tembus (cahaya tidak lewat).',
  eksperimenRumah: {
    langkah:
      'Bahan: cangkir atau mangkuk tak tembus pandang, koin, air, seorang teman (atau HP yang disandarkan untuk merekam). Taruh koin di dasar cangkir, lalu mundur sampai koin baru saja tersembunyi di balik bibir cangkir. Diam di situ. Sebelum mulai, tebak dulu: apakah koin akan muncul? Lalu minta temanmu menuang air pelan-pelan. Catat yang terjadi: muncul, tidak muncul, atau muncul tapi kabur.',
    keselamatan: 'Tidak ada risiko khusus. Lap air yang tumpah supaya lantai tidak licin.',
  },
} as const satisfies KontenLesson
