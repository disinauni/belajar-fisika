import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O07: kamera lubang jarum (rezim FN+KE, lapisan sin). Lesson #7 v1,
 * jangkar lingkaran penutup #36 (kabur difraksi sebagai suku model).
 * Instrumen: DIAG lewat-lubang (M12-03, slot `khusus`), NUM+satuan (h′/h =
 * s′/s, dibaca "berapa kali"), PG dua tahap (bulatan di bawah pohon).
 * Peraga: panah bercahaya, pelat berlubang (bulat/segitiga/bintang),
 * layar kalkir; tiga tahap kontrol, ≤2 kontrol aktif per tahap.
 */
export const lessonO07 = {
  node: 'opt.O07',
  title: 'Kamera Lubang Jarum',
  judulLatihan: 'Latihan: Gambar dari Sebuah Lubang',
  pengait: 'Siang hari di bawah pohon rindang, tanah dipenuhi bulatan-bulatan cahaya. Padahal celah di antara daun tidak ada yang bulat.',
  peraga: {
    label: 'Peraga: Kotak Gelap Berlubang Kecil',
    pemicu: 'Lubangnya diganti berbentuk bintang kecil. Gambar apa yang muncul di layar?',
    opsiTebakan: [
      { id: 'bintang', teks: 'Bintang terang' },
      { id: 'panah-terbalik', teks: 'Panah bercahaya, terbalik' },
      { id: 'panah-tegak', teks: 'Panah bercahaya, tegak' },
      { id: 'samar', teks: 'Tidak ada gambar, hanya cahaya samar' },
    ],
    umpanBalikTebakan: {
      bintang:
        'Masuk akal, karena cahaya memang lewat lubang berbentuk bintang. Lihat lebih dekat: setiap titik panah membuat satu bintang mungil di layar, dan ribuan bintang mungil itu bersama-sama membentuk panah.',
      'panah-terbalik': 'Tepat. Ujung jingga (A) mendarat di bawah, ujung biru (B) di atas.',
      'panah-tegak':
        'Gambar memang tampak seperti "pindah" dari benda ke layar. Tapi cahaya dari ujung atas berjalan lurus melewati lubang dan terus turun, jadi ia mendarat di bawah.',
      samar: 'Dengan lubang besar memang hanya cahaya samar. Lubang yang kecil cukup untuk membuat gambar, tanpa kaca apa pun.',
    },
    tombolBuka: 'Pasang lubang bintang dan lihat layarnya',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata muncul panah yang terbalik',
    labelModel: 'Model: setiap titik panah membuat satu bercak berbentuk lubang di layar. Di bawah ukuran lubang tertentu, sinar saja tidak cukup: cahaya melebar di lubang (kabur difraksi, λ = 550 nm).',
    labelBentuk: 'Bentuk lubang',
    bentuk: { bulat: 'bulat', segitiga: 'segitiga', bintang: 'bintang' },
    labelUkuran: 'Ukuran lubang',
    labelLayar: 'Jarak layar',
    labelSinar: 'Sinar dari ujung panah',
    tombolPerbesar: 'Perbesar layar',
    tombolTutupPerbesar: 'Tutup perbesaran',
    judulLayar: 'Layar kalkir (dilihat dari belakang kotak)',
    judulPerbesar: 'Layar diperbesar: sekitar ujung A',
    layarTertutup: 'kotak masih tertutup',
    tantangan2: 'Perbesar lubangnya pelan-pelan. Kapan bentuk bintang mulai kelihatan? Lalu coba lubang yang paling kecil.',
    tantangan3: 'Atur jarak layar supaya gambar panah sama tinggi dengan panahnya.',
    syarat2: { besar: 'lubang ≥ 5 mm', kecil: 'lubang ≤ 0,3 mm' },
    sudahDicoba: 'Sudah dicoba:',
    labelKabur: 'Lebar kabur',
    kaburGeometri: 'dari ukuran lubang',
    kaburDifraksi: 'model: di bawah ukuran ini, sinar saja tidak cukup',
    bentukMenang: 'Bercak sebesar ini membuat bentuk lubang ikut terlihat di gambar.',
    pengukurLayar: 'layar sejauh',
    pengukurJarakPanah: 'jarak panah',
    pengukurGambar: 'gambar setinggi',
    pengukurPanah: 'panah',
    bentukSama: 'bentuknya sama, ukurannya beda',
    tercapai3: 'Gambar setinggi panahnya: layar sejauh panah dari lubang.',
    labelPanah: 'panah',
    labelPelat: 'lubang',
    labelLayarPendek: 'layar',
    ringkasan: {
      bentuk: 'Lubang',
      ukuran: 'ukuran',
      layar: 'Layar',
      gambar: 'Gambar terbalik, tinggi',
    },
    diag: {
      prompt:
        'Sebuah lilin berdiri di depan kotak berlubang jarum. Untuk ujung api (A) dan dasar lilin (B), pilih jalan cahaya setelah lubang. Lalu pilih letak gambar A dan B di layar.',
      label: 'Diagram: lilin, lubang, dan layar (tampak samping)',
      aturan: {
        'lurus-terus': 'lurus terus',
        'mendatar-dari-lubang': 'mendatar dari lubang',
        'berhenti-di-lubang': 'berhenti di lubang',
      },
      darat: { atas: 'atas', tengah: 'tengah', bawah: 'bawah' },
      labelJalan: 'Jalan cahaya',
      labelDarat: 'Mendarat di layar',
      ujungA: 'Ujung api (A)',
      ujungB: 'Dasar lilin (B)',
      periksa: 'Periksa',
      pesanBenar: 'Tepat! Kedua garis lurus bersilang di lubang: A mendarat di bawah, B di atas.',
      umpanBalik: {
        'belum-lengkap': 'Pilih jalan cahaya dan letak mendarat untuk A dan B dulu.',
        mendatar: 'Kamu membayangkan lubang meluruskan cahaya. Lubang tidak bisa mengubah arah; cahaya dari A sudah turun saat sampai di lubang dan terus turun.',
        berhenti: 'Kalau gambar berhenti di lubang, layar akan gelap. Cahaya lewat lubang dan baru berhenti di layar.',
        'a-mendarat': 'Ikuti garis lurusnya, jangan gambarnya. Garis dari atas lewat lubang di tengah akan berakhir di bawah.',
        'b-mendarat': 'Ikuti garis lurusnya, jangan gambarnya. Garis dari bawah lewat lubang di tengah akan berakhir di atas.',
      },
      labelLilin: 'lilin',
      labelLubang: 'lubang',
      labelLayar: 'layar',
    },
  },
  sesudahPeraga: [
    'Setiap titik panah mengirim cahaya ke segala arah, tapi hanya seberkas tipis yang lolos lubang. Berkas dari ujung atas berjalan lurus, turun melewati lubang, dan mendarat di bawah; berkas dari ujung bawah mendarat di atas. Karena itulah gambarnya terbalik. Lubang tidak membalik apa pun; garis lurus yang bersilang di lubanglah yang membaliknya.',
    'Gambar di layar ini disebut bayangan (bukan bayang-bayang!), dan karena cahaya benar-benar sampai di layar, ia disebut bayangan nyata.',
    'Bentuk lubang hanya menentukan bentuk setiap titik kecilnya. Lubang besar membuat titik-titik itu besar dan bertumpuk, jadi gambar terang tapi kabur. Bulatan di bawah pohon adalah gambar Matahari yang bulat, dibuat oleh celah daun.',
    'Tapi lubang yang terlalu kecil membuat gambar kabur lagi. Di situ, menggambar cahaya sebagai garis tidak cukup. Kita kembali ke sini di akhir perjalanan.',
  ],
  description: 'Tebak dulu, ganti bentuk dan ukuran lubangnya, lalu atur layar sampai gambar panah setinggi panahnya.',
  latihan: [
    { kind: 'khusus', id: 'diag-lubang', judul: 'Jalan Cahaya Lewat Lubang' },
    {
      kind: 'num-satuan',
      id: 'num-pohon',
      judul: 'Gambar Pohon di Kotak Sepatu',
      prompt:
        'Sebatang pohon setinggi 6 m berada 30 m di depan kamera lubang jarum dari kotak sepatu. Layar kalkir 20 cm di belakang lubang. Berapa tinggi gambar pohon di layar? (Kalau layar sekian kali lebih dekat ke lubang daripada pohon, gambarnya sekian kali lebih pendek.)',
      soal: {
        nilai: 4,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 90000,
            miskonsepsi: 'mis.rasio-terbalik',
            pesan: 'Gambarnya jauh lebih besar dari pohonnya? Rasionya terbalik. Layar jauh lebih dekat ke lubang daripada pohon, jadi gambarnya jauh lebih kecil.',
          },
          { nilai: 400, miskonsepsi: 'rasio-10^k', pesan: 'Angkanya pas, tapi satuannya meleset 100 kali. Jarak layar 20 cm, bukan 20 m.' },
          {
            nilai: 600,
            miskonsepsi: 'mis.citra-seukuran-benda',
            pesan: 'Itu tinggi pohonnya sendiri. Gambar di layar seukuran benda hanya kalau layar sejauh benda dari lubang.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-pohon-a',
      judul: 'Bulatan di Bawah Pohon',
      prompt: 'Bulatan-bulatan cahaya di tanah di bawah pohon. Bentuk bulat itu berasal dari apa?',
      opsi: [
        {
          id: 'celah-bulat',
          teks: 'Celah daun yang kebetulan bulat',
          benar: false,
          miskonsepsi: 'mis.lubang-menentukan-bentuk',
          umpanBalik: 'Celah daun bentuknya macam-macam, tapi bulatannya selalu bulat. Seperti lubang bintang di peraga: bentuk lubang kalah oleh bentuk sumbernya.',
        },
        { id: 'matahari', teks: 'Matahari yang bulat; setiap celah kecil bekerja seperti lubang jarum', benar: true },
        {
          id: 'menyebar',
          teks: 'Cahaya selalu menyebar membentuk lingkaran',
          benar: false,
          miskonsepsi: 'mis.cahaya-mengisi-ruang',
          umpanBalik: 'Bercak senter di dinding bisa lonjong atau bersudut, tergantung bentuk kacanya. Bulatan di bawah pohon selalu bulat karena sumbernya bulat.',
        },
        {
          id: 'bayang-daun',
          teks: 'Bayang-bayang daun yang bulat',
          benar: false,
          miskonsepsi: 'mis.bayangan-bayang-bayang',
          umpanBalik: 'Bulatan itu terang, bukan gelap. Bayang-bayang adalah tempat gelapnya; bulatan terang adalah bayangan Matahari.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-pohon-b',
      judul: 'Saat Gerhana',
      prompt: 'Saat gerhana matahari sebagian, Bulan menutupi sebagian Matahari. Bulatan di bawah pohon berubah menjadi apa?',
      opsi: [
        { id: 'sabit', teks: 'Sabit, terbalik dari sabit Matahari', benar: true },
        {
          id: 'tetap',
          teks: 'Tetap bulat, hanya lebih redup',
          benar: false,
          miskonsepsi: 'mis.lubang-menentukan-bentuk',
          umpanBalik: 'Lebih redup memang benar. Tapi setiap bulatan adalah gambar Matahari; kalau Matahari berbentuk sabit, gambarnya juga.',
        },
        {
          id: 'hilang',
          teks: 'Hilang semua',
          benar: false,
          umpanBalik: 'Matahari hanya tertutup sebagian, jadi masih ada cahaya yang lewat celah daun, dan bentuknya mengikuti bagian Matahari yang tersisa.',
        },
      ],
    },
  ],
  explanation:
    'Lubang kecil meloloskan seberkas tipis dari setiap titik benda; berkas-berkas itu berjalan lurus dan bersilang di lubang, sehingga gambar di layar terbalik. Gambar ini adalah bayangan nyata. Bentuk lubang hanya menentukan bentuk tiap bercak kecil; lubang besar membuat gambar terang tapi kabur, lubang yang terlalu kecil membuatnya kabur lagi karena cahaya melebar di lubang. Ukuran gambar mengikuti dua segitiga kembar: layar 30 m ÷ 20 cm = 150 kali lebih dekat ke lubang daripada pohon, jadi gambar pohon 150 kali lebih pendek, 6 m ÷ 150 = 4 cm.',
  eksperimenRumah: {
    langkah:
      'Kamera lubang jarum dari kotak sepatu. Lubangi satu ujung kotak (±1 cm), tutup dengan aluminium foil, lalu tusuk foil dengan jarum. Di ujung lainnya, potong jendela dan tutup dengan kertas kalkir atau plastik kresek putih tipis. Tutupi kepala dan kotak dengan sarung atau handuk gelap, arahkan lubang ke jendela yang terang, lalu lihat layarnya. Tebak dulu: gambarnya tegak atau terbalik?',
    keselamatan:
      'Jangan arahkan kamera ke Matahari lalu melihat lewat lubangnya. Melihat gambar Matahari di layar kalkir aman; menatap Matahari tidak. Hati-hati dengan jarum dan cutter; anak kecil didampingi orang dewasa.',
  },
} as const satisfies KontenLesson
