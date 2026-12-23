import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O40 (lesson #30, Unit 5): cacat mata & koreksi lensa. Rezim HM.
 * Rantai dua langkah: kacamata membuat bayangan, bayangan itu benda bagi
 * mata (F12); P = V′ − V dari #29 dipakai ulang. Rumus hafalan sekolah
 * tidak diajarkan (07 §6 butir 8). Jarak verteks diabaikan.
 */
/** #30 L1 tahap 1: kacamata −2,5 D, papan 2,0 m → bayangan maya −33,3 cm (antara F dan lensa). */
export const spekO40Kacamata = {
  elemen: 'lensa-cekung',
  f: -40,
  jarakBenda: 200,
  tinggiBenda: 30,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah', 'sifat'],
  pilihanWilayah: ['antara-F-dan-lensa-sisi-benda', 'di-luar-F-sisi-benda', 'antara-F-2F', 'di-luar-2F', 'tak-hingga'],
} as const satisfies SpekDiagram

export const lessonO40 = {
  node: 'opt.O40',
  title: 'Cacat Mata dan Kacamata',
  judulLatihan: 'Latihan: Resep Kacamata',
  pengait: 'Seseorang bisa membaca buku dengan jelas, tetapi tulisan di papan yang jauh tampak berkabut. Kacamatanya melakukan sesuatu pada cahaya sebelum cahaya itu masuk ke mata.',
  peraga: {
    label: 'Peraga: Mata yang Terlalu Kuat',
    pemicu: 'Mata ini melihat pohon jauh kabur: sinar-sinarnya bertemu di depan retina. Kacamata yang menolong adalah…',
    opsiTebakan: [
      { id: 'plus-lemah', teks: 'lensa plus, karena lensa matanya terlalu lemah' },
      { id: 'plus-besar', teks: 'lensa plus, supaya pohon tampak lebih besar' },
      { id: 'minus', teks: 'lensa minus' },
      { id: 'tidak-ada', teks: 'tidak ada; mata yang kabur tidak bisa ditolong lensa' },
    ],
    umpanBalikTebakan: {
      'plus-lemah': 'Lihat di mana sinar bertemu: di depan retina. Lensanya sudah terlalu kuat. Lensa plus akan menambah kekuatan lagi.',
      'plus-besar': 'Di resep, "plus" berarti mengumpulkan (#26), bukan memperbesar. Coba pasang lensa plus dan lihat ke mana titik temunya bergeser.',
      minus: 'Ya. Lensa minus menyebarkan berkas sedikit, sehingga mata yang terlalu kuat pas mengumpulkannya di retina. Cari kekuatan yang tepat.',
      'tidak-ada': 'Mata ini tajam untuk benda sampai 50 cm. Yang dibutuhkan hanyalah membawa bayangan pohon ke jarak itu.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata lensa minus yang menolong',
    labelKacamata: 'Kacamata',
    tanpaKacamata: 'tanpa',
    labelBangku: 'Bangku optik: benda, kacamata tepat di depan mata, dan mata (jarak tidak berskala)',
    labelMata: 'Mata tampak samping',
    labelLensa: 'model satu lensa',
    labelRetina: 'retina',
    labelTampak: 'Yang terlihat',
    labelBendaAntara: 'bayangan kacamata = benda bagi mata',
    pohon: 'pohon jauh (≥ 20 m)',
    koran: 'koran',
    tahap1Label: 'Mata rabun jauh: P santai 52 D, sama saja dengan bola mata yang terlalu panjang. Titik jauh 50 cm, titik dekat 10 cm. Otot mata: santai (terkunci).',
    tantangan1: 'Cari kekuatan kacamata yang membuat pohon tajam.',
    tahap2Judul: 'Tahap 2: Mata Kakek',
    tahap2Label: 'Mata kakek: titik jauh normal (P santai 50 D), titik dekat 100 cm (P maks 51 D). Otot matanya bekerja sendiri. Koran dipegang 25 cm dari mata.',
    tantangan2: 'Pilih kacamata baca paling lemah yang membuat koran terbaca tajam.',
    tajamLemahkan: 'Tajam, tetapi masih ada kacamata yang lebih lemah yang cukup.',
    tercapai1: 'Pohon tajam.',
    tercapai2: 'Koran tajam.',
    temuDepan: 'Sinar bertemu di depan retina: kabur.',
    temuBelakang: 'Sinar bertemu di belakang retina: kabur.',
    temuTepat: 'Sinar bertemu tepat di retina: tajam.',
    judulVergensi: 'Pengukur vergensi per elemen',
    barisKacamata: 'kacamata',
    barisMata: 'mata',
    labelTarget: 'tuntutan retina',
    judulUkuran: 'Ukuran tampak (tinggi ÷ jarak)',
    ukuranKoran: 'koran di 25 cm',
    ukuranBayangan: 'bayangan di 100 cm (4× lebih tinggi)',
    sama: 'Sama besar: kacamata baca tidak memperbesar, ia memindahkan.',
    ringkasan: {
      kacamata: 'Kacamata',
      tajam: 'Tajam.',
      kabur: 'Kabur.',
    },
    khusus: {
      'diag-kacamata': {
        prompt: 'Mata rabun jauh: titik jauh 40 cm, titik dekat 10 cm. Ia memakai kacamata −2,5 D (f = −40 cm) dan melihat papan nama 2,0 m jauhnya. Tahap 1: pasang dua sinar istimewa untuk kacamata dan pilih letak bayangannya.',
        umpanBalik: {
          'mis.cekung-dianggap-memusatkan': 'Itu aturan lensa cembung. Lensa cekung menyebarkan sinar sejajar seolah-olah berasal dari F di depannya.',
          'perpanjangan-hilang': 'Sinar-sinar di kanan lensa menyebar dan tidak pernah bertemu. Telusuri baliknya dengan garis putus-putus; titik temu perpanjangannya adalah bayangan maya.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Mata rabun jauh tidak lemah; justru terlalu kuat untuk panjang bola matanya. Sinar dari benda jauh bertemu di depan retina. Mata itu hanya bisa menajamkan benda sampai jarak tertentu, titik jauh-nya, misalnya 50 cm. Kacamata minus tidak memperbesar apa pun. Ia menyebarkan berkas dari pohon seolah-olah berasal dari titik 50 cm di depan mata. Bayangan maya itu menjadi benda baru bagi mata, dan benda di titik jauh bisa ditajamkan.',
    'Itulah rantai dua langkah: kacamata membuat bayangan, mata memotret bayangan itu. Pada mata yang titik dekatnya jauh (sering setelah usia 45), lensa plus memindahkan bayangan koran dari 25 cm ke titik dekat. Bayangan itu 4 kali lebih besar, tetapi juga 4 kali lebih jauh, jadi tampak sama besar. Kacamata memindahkan bayangan ke tempat yang bisa dilihat mata.',
  ],
  description: 'Tebak dulu, lalu pasang kacamata dari rak resep sampai pohon tajam, dan pilih kacamata baca untuk kakek.',
  latihan: [
    { kind: 'khusus', id: 'diag-kacamata', judul: 'Diagram Dua Tahap: Kacamata' },
    {
      kind: 'pg',
      id: 'pg-tahap-mata',
      judul: 'Diagram Dua Tahap: Mata',
      prompt: 'Tahap 2: bayangan kacamata tadi (33 cm di depan mata) menjadi benda bagi mata. Di mana ia berada terhadap jangkauan tajam mata ini (titik dekat 10 cm, titik jauh 40 cm)?',
      opsi: [
        {
          id: 'lebih-jauh-dari-titik-jauh',
          teks: 'lebih jauh dari titik jauh',
          benar: false,
          miskonsepsi: 'mis.kacamata-tak-memindahkan',
          umpanBalik: 'Bayangan kacamata ada 33 cm di depan mata, lebih dekat dari titik jauh (40 cm). Itulah tugas kacamata: membawa benda jauh ke dalam jangkauan mata.',
        },
        { id: 'dalam-rentang-tajam', teks: 'di dalam jangkauan tajam, antara titik dekat dan titik jauh', benar: true },
        {
          id: 'lebih-dekat-dari-titik-dekat',
          teks: 'lebih dekat dari titik dekat',
          benar: false,
          miskonsepsi: 'mis.kacamata-tak-memindahkan',
          umpanBalik: 'Titik dekat mata ini 10 cm; 33 cm masih lebih jauh dari itu.',
        },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-resep-minus',
      judul: 'Resep untuk Rabun Jauh',
      prompt: 'Titik jauh seseorang 80 cm. Berapa kekuatan kacamata yang membuatnya melihat benda sangat jauh dengan tajam (mata santai)?',
      soal: {
        nilai: -1.25,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 1.25, toleransiRelatif: 0.001, miskonsepsi: 'mis.tanda-P-ditebak', pesan: 'Bayangan harus berada di sisi pohon (maya), jadi V′ negatif, dan P ikut negatif: lensa minus.' },
          { nilai: -0.0125, toleransiRelatif: 0.001, miskonsepsi: 'mis.P-dengan-cm', pesan: 'Itu memakai cm. Pakai meter: 80 cm = 0,80 m.' },
          { nilai: -0.8, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: 'Itu jaraknya. Kekuatan adalah kebalikannya.' },
          { nilai: -80, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: 'Itu jaraknya. Kekuatan adalah kebalikannya.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-kacamata-baca',
      judul: 'Kacamata Baca Nenek',
      prompt: 'Titik dekat seorang nenek 50 cm. Ia ingin membaca koran yang dipegang 25 cm dari mata. Berapa kekuatan kacamata bacanya?',
      soal: {
        nilai: 2,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 6, toleransiRelatif: 0.001, miskonsepsi: 'mis.tanda-V′', pesan: 'Bayangannya harus di sisi koran (maya), supaya mata nenek melihatnya di 50 cm. Jadi V′ = −2, bukan +2.' },
          { nilai: 4, toleransiRelatif: 0.001, miskonsepsi: 'mis.rumus-tanpa-bayangan-antara', pesan: 'Itu hanya 1/0,25. Kamu melewatkan langkah kedua: bayangan harus mendarat di titik dekatnya, 50 cm.' },
          { nilai: -2, toleransiRelatif: 0.001, miskonsepsi: 'mis.tanda-P-ditebak', pesan: 'Mata yang sulit melihat dekat butuh bantuan mengumpulkan: lensa plus.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-kerja-kacamata',
      judul: 'Apa yang Dikerjakan Kacamata',
      prompt: 'Apa yang sebenarnya dilakukan kacamata minus pada mata rabun jauh?',
      opsi: [
        {
          id: 'memperbesar',
          teks: 'memperbesar benda jauh',
          benar: false,
          miskonsepsi: 'mis.kacamata-memperbesar',
          umpanBalik: 'Lewat kacamata minus, benda justru tampak sedikit lebih kecil. Yang berubah adalah letak bayangannya.',
        },
        {
          id: 'menguatkan',
          teks: 'menguatkan lensa mata yang lemah',
          benar: false,
          miskonsepsi: 'mis.miopi-lensa-lemah',
          umpanBalik: 'Mata rabun jauh terlalu kuat, bukan lemah. Lensa minus mengurangi kekuatan totalnya.',
        },
        { id: 'bayangan-maya', teks: 'membentuk bayangan maya benda jauh di dalam jangkauan mata', benar: true },
        {
          id: 'permanen',
          teks: 'memindahkan titik jauh mata secara permanen',
          benar: false,
          miskonsepsi: 'mis.kacamata-menyembuhkan',
          umpanBalik: 'Lepas kacamatanya, dan pohon kabur lagi. Mata tidak berubah; bayangannya yang dipindah selama kacamata dipakai.',
        },
      ],
    },
  ],
  explanation:
    'Kacamata dan mata adalah rantai dua penjumlahan. Kacamata mengubah vergensi berkas: V₂ = V + P_kacamata, dan bayangan yang dibentuknya menjadi benda bagi mata. Untuk rabun jauh, bayangan maya benda jauh harus jatuh di titik jauh: P = 1/(−titik jauh). Untuk kacamata baca, bayangan koran harus jatuh di titik dekat: P = V′ − V. Rumus hafalan sekolah memberi angka yang sama, tetapi rantai ini menjelaskan kenapa.',
  eksperimenRumah: {
    langkah:
      'Pinjam kacamata siapa pun di rumah (dengan izin) dan siapkan koran atau buku. Pegang kacamata 10–20 cm di atas tulisan, lalu geser pelan ke kiri dan kanan. Huruf tampak lebih besar dan bergerak berlawanan arah geseran: lensa plus. Huruf tampak lebih kecil dan bergerak searah: lensa minus. Tanyakan pada pemiliknya: sulit melihat jauh atau dekat? Biasanya minus untuk yang sulit melihat jauh, plus untuk yang sulit melihat dekat.',
    keselamatan: 'Minta izin pemiliknya dan pegang di tepi bingkai. Jangan memakai kacamata orang lain lebih dari beberapa detik. Jangan arahkan lensa ke matahari.',
  },
} as const satisfies KontenLesson
