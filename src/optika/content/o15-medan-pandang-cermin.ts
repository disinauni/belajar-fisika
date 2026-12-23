import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekTitikPantulBadan } from '../lib/diag-cermin.js'

/**
 * Node O15: medan pandang cermin datar, rezim HM. Lesson #14 v1.
 * Instrumen: PRED "mundur dua langkah", DIAG titik pantul dua sinar batas
 * (M12-06), NUM+sat, PG ×2 (BEBAS korpus kiri-kanan diganti PG tertutup).
 * Peraga: anak 160 cm, mata 150 cm, cermin dengan dua selotip (125–175 cm);
 * kerucut medan pandang (M11-28) + inset yang dilihat. Jembatan geo.G22
 * (segitiga setengah), G09 (bayangan kongruen), G11 lewat L4.
 */
export const lessonO15 = {
  node: 'opt.O15',
  title: 'Medan Pandang Cermin Datar',
  judulLatihan: 'Latihan: Berapa Tinggi Cermin yang Kamu Butuhkan?',
  pengait: 'Di toko baju, orang sering mundur menjauhi cermin supaya bisa melihat sepatunya. Apakah cara itu berhasil?',
  peraga: {
    label: 'Peraga: Cermin dan Dua Selotip',
    pemicu: 'Dari jarak 1 m, anak ini melihat badannya dari ubun-ubun sampai pinggang. Ia mundur dua langkah, menjadi 2,2 m dari cermin. Sekarang ia melihat…',
    opsiTebakan: [
      { id: 'lebih-banyak', teks: 'Lebih banyak, sampai lutut atau kaki' },
      { id: 'sama', teks: 'Sama: tetap dari ubun-ubun sampai pinggang' },
      { id: 'lebih-sedikit', teks: 'Lebih sedikit, karena cerminnya terlihat lebih kecil dari jauh' },
    ],
    umpanBalikTebakan: {
      'lebih-banyak':
        'Banyak orang dewasa menjawab ini, dan bayanganmu memang mengecil saat kamu mundur. Tapi lihat inset: bingkai cermin juga mengecil, dengan perbandingan yang sama persis. Pinggang tetap di tepi bawah cermin.',
      sama: 'Tepat. Bayangan dan bingkai cermin mengecil bersama, jadi isi cermin tidak berubah: tetap dari ubun-ubun sampai pinggang.',
      'lebih-sedikit':
        'Separuh benar: dari jauh, cermin memang terlihat lebih kecil. Tapi bayanganmu mengecil bersamanya, jadi isi cermin tidak berubah.',
    },
    tombolUngkap: 'Mundur dua langkah',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata tetap sama: ubun-ubun sampai pinggang',
    labelPinggang: 'sinar dari pinggang memantul di 125 cm, di jarak berapa pun',
    tantangan:
      '(1) Geser kedua selotip supaya anak ini melihat dirinya dari ujung kaki sampai ubun-ubun, dengan cermin terbuka sependek mungkin. (2) Lalu ubah jaraknya ke cermin. Masih cukup?',
    labelJarak: 'Jarak ke cermin',
    jauh: 'Mundur 0,1 m',
    dekat: 'Maju 0,1 m',
    labelBawah: 'Tepi selotip bawah',
    labelAtas: 'Tepi selotip atas',
    turun: 'turunkan 1 cm',
    naik: 'naikkan 1 cm',
    petunjukShift: 'Tahan Shift sambil menekan tombol untuk 5 cm.',
    cermin: 'cermin',
    labelSkala: 'jarak mendatar digambar setengah skala',
    bayangan: 'bayangan',
    pinggang: 'pinggang',
    selotip: 'selotip',
    judulInset: 'Yang dilihat anak',
    pengukur: 'Cermin terbuka {c} cm · tinggi badan {b} cm',
    terlihat: 'Terlihat: {dari} sampai {sampai} cm dari lantai',
    seluruhBadan: 'seluruh badan terlihat',
    sudahDiubah: 'jarak sudah diubah dan tetap cukup',
    tunjukkanSegitiga: 'Tunjukkan segitiganya',
    labelSegitiga: 'cermin di tengah jalan → potongan setengah tinggi',
    labelKongruen: 'bayangan sama besar, hanya menghadap arah berlawanan',
    ringkasan: 'Jarak {d} m. Selotip {bawah} sampai {atas} cm. Terlihat {dari} sampai {sampai} cm.',
  },
  sesudahPeraga: [
    'Mundur tidak menambah bagian badan yang terlihat. Bayanganmu memang mengecil, tapi cerminnya juga, dengan perbandingan yang sama persis.',
    'Kenapa? Sinar dari ujung kakimu memantul di cermin tepat di tengah antara kaki dan matamu, dan titik itu tidak bergantung pada jarakmu ke cermin. Sinar dari ubun-ubun memantul di tengah antara ubun-ubun dan mata. Jadi cermin setinggi setengah tinggi badanmu sudah cukup, dari jarak berapa pun, asal tepi bawahnya di setengah tinggi matamu.',
    'Bagian dunia yang bisa kamu lihat lewat cermin disebut medan pandang. Ia ditentukan oleh cermin dan letak matamu, jadi adikmu di depan cermin yang sama melihat bagian yang berbeda.',
    'Satu lagi: cermin tidak menukar kiri dan kanan. Tanganmu di sisi timur, tangan bayanganmu juga di timur. Yang terbalik adalah depan dan belakang: kamu menghadap utara, bayanganmu menghadap selatan.',
  ],
  description: 'Tebak dulu, mundur dua langkah, lalu geser selotip sampai seluruh badan terlihat.',
  latihan: [
    { kind: 'khusus', id: 'diag-titik-pantul-badan', judul: 'Dua Sinar Batas' },
    {
      kind: 'num-satuan',
      id: 'num-cermin-ayah',
      judul: 'Cermin untuk Ayah',
      prompt: 'Ayah tingginya 172 cm, matanya 160 cm dari lantai. Berapa tinggi cermin terpendek yang cukup supaya ayah bisa melihat seluruh badannya?',
      placeholder: 'mis. 50 cm',
      soal: {
        nilai: 86,
        satuan: 'cm',
        jebakan: [
          {
            nilai: 172,
            miskonsepsi: 'mis.cermin-setinggi-badan',
            pesan: 'Itu tinggi badan ayah. Sinar dari kaki dan ubun-ubun memantul di titik-titik tengah, jadi cermin cukup setengahnya.',
          },
          {
            nilai: 80,
            miskonsepsi: 'mis.tepi-bawah-bukan-panjang',
            pesan: '80 cm adalah setengah tinggi mata, yaitu letak tepi bawah cermin. Yang ditanya panjang cerminnya: dari 80 sampai 166 cm.',
          },
          {
            nilai: 166,
            miskonsepsi: 'mis.tepi-atas-bukan-panjang',
            pesan: 'Itu letak tepi atas cermin, diukur dari lantai. Kurangi letak tepi bawahnya.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-cermin-adik',
      judul: 'Cermin Ayah, Mata Adik',
      prompt:
        'Cermin dari soal sebelumnya dipasang pas untuk ayah: tepi bawah 80 cm, tepi atas 166 cm. Adik (tinggi 120 cm, mata 110 cm) berdiri di depannya. Apa yang dilihat adik?',
      opsi: [
        {
          id: 'seluruh',
          teks: 'Seluruh badannya, karena cermin itu cukup untuk ayah yang lebih tinggi',
          benar: false,
          miskonsepsi: 'mis.medan-pandang-sifat-cermin',
          umpanBalik:
            'Cermin itu memang lebih dari cukup panjang, tapi letaknya terlalu tinggi untuk adik. Sinar dari kakinya harus memantul di 55 cm (setengah dari 110), di bawah tepi cermin. Medan pandang milik pasangan cermin dan mata.',
        },
        { id: 'dari-paha', teks: 'Dari sekitar paha (50 cm dari lantai) ke atas; kakinya tidak terlihat dari jarak berapa pun', benar: true },
        {
          id: 'mundur',
          teks: 'Seluruh badannya, asal ia mundur cukup jauh',
          benar: false,
          miskonsepsi: 'mis.mundur-lihat-lebih-banyak',
          umpanBalik: 'Mundur tidak mengubah titik tengah antara kaki dan mata. Titik itu tetap 55 cm, tetap di bawah tepi cermin.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-timur-barat',
      judul: 'Tangan yang Terangkat',
      prompt:
        'Kamu berdiri menghadap cermin di dinding utara dan mengangkat tangan kananmu, yang berada di sisi timur. Tangan yang terangkat pada bayanganmu berada di sisi…',
      opsi: [
        { id: 'timur', teks: 'timur', benar: true },
        {
          id: 'barat',
          teks: 'barat',
          benar: false,
          miskonsepsi: 'mis.cermin-tukar-kiri-kanan',
          umpanBalik:
            'Wajar, karena kita sering bilang "di cermin, kanan jadi kiri". Tapi lipat bidang di garis cermin seperti di lesson #12: setiap titik pindah lurus ke balik cermin, tegak lurus kaca. Tangan di timur tetap di timur. Yang berbalik hanyalah arah depan-belakang. Bayanganmu terasa "kidal" karena ia menghadap ke arahmu.',
        },
        {
          id: 'tengah',
          teks: 'tidak ke mana-mana, karena bayangan tidak punya sisi',
          benar: false,
          umpanBalik: 'Bayangan punya letak, seperti di lesson #12: setiap titik badanmu punya titik bayangan di balik cermin.',
        },
      ],
    },
  ],
  explanation:
    'Sinar dari suatu titik badan memantul ke mata di tengah antara tinggi titik itu dan tinggi mata, berapa pun jaraknya ke cermin. Karena itu cermin setinggi setengah tinggi badan sudah cukup untuk melihat seluruh badan, asal tepi bawahnya di setengah tinggi mata. Medan pandang ditentukan oleh cermin dan letak mata bersama-sama; mundur tidak menambah bagian yang terlihat. Cermin tidak menukar kiri dan kanan; yang berbalik adalah depan dan belakang.',
  eksperimenRumah: {
    langkah:
      'Berdirilah sekitar satu lengan di depan cermin kamar mandi atau cermin lemari. Tanpa menggerakkan kepala, minta orang lain (atau pakai tanganmu sendiri) menempelkan selotip kertas di cermin tepat di bayangan ubun-ubun dan di bayangan dagu. Ukur jarak antara kedua selotip, lalu ukur panjang wajahmu dari dagu ke ubun-ubun. Perbandingannya sekitar setengah (0,4–0,6)? Kalau jauh dari itu, mungkin kepalamu ikut bergerak saat selotip ditempel; coba lagi dengan satu mata ditutup. Sebelum mundur, tebak dulu: wajahmu akan lebih kecil dari jarak selotip, tetap pas, atau lebih besar? Lalu mundurlah dua langkah: apakah bayangan wajahmu masih pas di antara kedua selotip? Wajahmu memang terlihat mengecil, tapi lihat apakah dagu dan ubun-ubunnya masih menyentuh kedua selotip.',
    keselamatan: 'Pakai selotip kertas yang mudah dilepas dan minta izin dulu. Jangan naik kursi atau menekan cermin kaca dengan keras.',
  },
} as const satisfies KontenLesson

export const diagO15 = {
  prompt:
    'Budi tingginya 170 cm, matanya 158 cm dari lantai, berdiri di depan cermin dinding. Pilih titik di cermin tempat sinar dari ujung kaki Budi memantul ke matanya, lalu titik tempat sinar dari ubun-ubun memantul ke matanya.',
  judulSvg: 'Budi tampak samping di depan cermin dinding, dengan tujuh penanda tinggi di cermin',
  kaki: 'Sinar dari ujung kaki',
  ubun: 'Sinar dari ubun-ubun',
  jarak: '1,5 m',
  periksa: 'Periksa',
  tepat: 'Tepat! Cermin minimum: 164 − 79 = 85 cm, setengah dari 170 cm.',
  spek: {
    kind: 'titik-pantul-badan',
    kosakataTertutup: ['sinar-batas-kaki', 'sinar-batas-ubun'],
    dimensiDinilai: ['jumlah', 'perpotongan'],
    tinggi: 170,
    mata: 158,
    penanda: [0, 79, 85, 120, 158, 164, 170],
    meleset: [
      {
        untuk: 'kaki',
        pilih: 85,
        kode: 'kaki-tengah-badan',
        miskonsepsi: 'mis.titik-pantul-tengah-badan',
        pesan: 'Dekat sekali. 85 cm adalah setengah tinggi badan. Sinar dari kaki memantul di tengah antara kaki dan mata, karena yang menerima sinar itu matanya.',
      },
      {
        untuk: 'kaki',
        pilih: 0,
        kode: 'kaki-lantai',
        miskonsepsi: 'mis.cermin-harus-sampai-lantai',
        pesan: 'Sinar yang memantul di dasar cermin hanya sampai ke mata kalau berangkat dari titik di bawah lantai. Sinar dari kaki Budi memantul lebih tinggi, di tengah antara kaki dan mata.',
      },
      {
        untuk: 'kaki',
        pilih: 158,
        kode: 'setinggi-mata',
        miskonsepsi: 'mis.lihat-setinggi-mata',
        pesan: 'Di setinggi mata, Budi melihat matanya sendiri. Sinar dari titik lain memantul di tengah antara titik itu dan matanya.',
      },
      {
        untuk: 'ubun',
        pilih: 158,
        kode: 'setinggi-mata',
        miskonsepsi: 'mis.lihat-setinggi-mata',
        pesan: 'Di setinggi mata, Budi melihat matanya sendiri. Sinar dari titik lain memantul di tengah antara titik itu dan matanya.',
      },
      {
        untuk: 'ubun',
        pilih: 170,
        kode: 'ubun-setinggi-badan',
        miskonsepsi: 'mis.cermin-setinggi-badan',
        pesan: 'Cermin tidak perlu setinggi kepala. Sinar dari ubun-ubun memantul di tengah antara ubun-ubun (170) dan mata (158), yaitu 164 cm.',
      },
    ],
    pesanBelum: 'Pilih satu titik untuk sinar dari kaki dan satu untuk sinar dari ubun-ubun.',
    pesanLainnya: 'Gunakan aturan dari peraga: titik pantul selalu di tengah antara titik badan dan mata.',
  },
} as const satisfies { readonly spek: SpekTitikPantulBadan } & Readonly<Record<string, unknown>>
