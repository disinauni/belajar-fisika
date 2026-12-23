import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O43 (lesson #36, PENUTUP Unit 5): teleskop dua lensa, perbesaran
 * kosong, dan difraksi (F19) yang menutup lingkaran ke lubang jarum #7.
 * DIAG dua tahap = palet Unit 4 dipakai dua kali (objektif, lalu okuler).
 */
export const spekO43Objektif = {
  elemen: 'lensa-cembung',
  f: 40,
  jarakBenda: 200,
  tinggiBenda: 20,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah', 'sifat'],
  pilihanWilayah: ['di-luar-2F', 'di-2F', 'antara-F-2F', 'tak-hingga', 'sisi-benda-maya'],
} as const satisfies SpekDiagram

/** Tahap 2: bayangan antara (50 cm) menjadi benda 5 cm di depan okuler f = 5 cm, tepat di F-nya. */
export const spekO43Okuler = {
  elemen: 'lensa-cembung',
  f: 5,
  jarakBenda: 5,
  tinggiBenda: 2,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah'],
  pilihanWilayah: ['di-luar-2F', 'antara-F-2F', 'tak-hingga', 'sisi-benda-maya'],
} as const satisfies SpekDiagram

export const lessonO43 = {
  node: 'opt.O43',
  title: 'Teleskop',
  judulLatihan: 'Latihan: Teleskop Dua Lensa',
  pengait: 'Dua kaca pembesar, satu lemah dan satu kuat, dipegang berjajar dan diarahkan ke sebuah menara yang jauh.',
  peraga: {
    label: 'Peraga: Dua Lup Jadi Teleskop',
    pemicu: 'Objektif membuat bayangan kecil dan terbalik menara di dalam tabung. Apa yang dilakukan okuler terhadap bayangan itu?',
    opsiTebakan: [
      { id: 'membalik', teks: 'membaliknya kembali menjadi tegak' },
      { id: 'lup', teks: 'memperlakukannya sebagai benda dan memperlihatkannya seperti lup' },
      { id: 'hilang', teks: 'tidak ada; bayangan itu sudah hilang di dalam tabung' },
      { id: 'langsung', teks: 'memperbesar menaranya langsung; bayangan di tabung tidak berperan' },
    ],
    umpanBalikTebakan: {
      membalik: 'Teleskop sederhana ini justru memperlihatkan menara terbalik. Okuler bekerja seperti lup, dan lup tidak membalik.',
      lup: 'Ya. Bayangan dari lensa pertama adalah benda bagi lensa kedua, seperti kacamata dan mata di #30.',
      hilang: 'Ingat #25: bayangan nyata tidak butuh layar. Sinar bertemu di udara lalu berjalan terus.',
      langsung: 'Okuler tidak pernah "melihat" menara; yang sampai kepadanya hanya sinar dari bayangan di tabung.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata okuler bekerja seperti lup',
    labelGambar: 'Objektif, bayangan antara di dalam tabung, okuler, dan mata',
    labelJarak: 'Jarak antar lensa',
    labelOkuler: 'Okuler',
    labelDiameter: 'Diameter objektif',
    objektif: 'objektif',
    okuler: 'okuler',
    mata: 'mata',
    bayanganAntara: 'bayangan 1 = benda 2',
    labelInset: 'Yang terlihat',
    tanpaTeleskop: 'tanpa teleskop',
    denganTeleskop: 'dengan teleskop',
    judulUkuran: 'Ukuran tampak menara',
    perbandingan: '×{M}',
    tantangan: 'Atur jarak kedua lensa supaya menara tajam bagi mata santai.',
    tercapai: 'Tajam: bayangan antara tepat di F okuler. Menaranya terbalik.',
    langkah2: 'Naikkan perbesaran dengan okuler yang makin kuat, lalu ubah lebar objektif.',
    diLuarModel: 'di luar model sinar: difraksi',
    perbesaranKosong: 'Perbesaran kosong: kedua lampu hanya membesar menjadi bercak, tanpa detail baru.',
    lampuTerpisah: 'Dua lampu terpisah.',
    lampuMenyatu: 'Dua lampu menyatu menjadi satu bercak.',
    bukaPanel7: 'Buka lagi kamera lubang jarum #7',
    judulPanel7: 'Kamera lubang jarum #7, lubang 0,2 mm',
    kalimatPanel7: 'Lubang terlalu kecil: kabur. Objektif terlalu kecil: kabur. Sebabnya sama.',
    labelBercak7: 'bercak bercincin di layar (±1 mm)',
    ringkasan: {
      jarak: 'Jarak antar lensa',
      tajam: 'Menara tajam.',
      kabur: 'Menara kabur.',
    },
    khusus: {
      'diag-objektif': {
        prompt: 'Objektif f = 40 cm. Sebuah pohon kecil (benda) 2,0 m di kiri objektif. Okuler f = 5 cm dipasang 55 cm di kanan objektif. Tahap 1: pasang dua sinar untuk objektif, pilih letak dan sifat bayangannya.',
        umpanBalik: {
          'perpanjangan-tak-perlu': 'Sinar di sini benar-benar bertemu di kanan objektif, jadi garisnya penuh, bukan putus-putus.',
        },
      },
      'diag-okuler': {
        prompt: 'Tahap 2: bayangan tadi (50 cm di kanan objektif) menjadi benda bagi okuler, 5 cm di depannya. Pasang dua sinar untuk okuler dan pilih letak bayangan akhirnya.',
        umpanBalik: {
          'wilayah-salah.sisi-benda-maya': 'Benda antara tepat di F okuler, jadi sinar keluar sejajar dan tidak bertemu di mana pun, termasuk lewat perpanjangan. Mata santai melihatnya tajam.',
          'perpanjangan-tak-perlu': 'Benda antara tepat di F okuler, jadi sinar keluar sejajar dan tidak bertemu di mana pun, termasuk lewat perpanjangan. Mata santai melihatnya tajam.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Teleskop hanyalah dua lensa dan persamaan yang sama, dipakai dua kali. Objektif membuat bayangan nyata menara di dalam tabung. Bayangan itu tidak hilang: ia menjadi benda bagi okuler, yang tidak lain adalah lup dari #31. Perbesarannya bukan jumlah, melainkan perbandingan: M = f objektif ÷ f okuler, dan yang diperbesar adalah ukuran tampak, bukan menaranya.',
    'Lalu kenapa perbesaran tidak dinaikkan terus? Karena cahaya bukan hanya garis lurus. Lewat bukaan yang sempit, cahaya sedikit melebar: difraksi. Objektif adalah bukaan itu. Di atas batas tertentu, perbesaran hanya membesarkan kekaburan. Inilah lubang jarum #7 yang terlalu kecil. Kamera lubang jarum tanpa kaca dan teleskop melakukan hal yang sama: memilih sinar mana yang sampai. Teleskop besar dibuat besar supaya mengumpulkan lebih banyak cahaya dan kaburnya lebih kecil.',
  ],
  description: 'Tebak dulu, atur jarak dua lensa sampai menara tajam, lalu naikkan perbesaran dan lihat batasnya.',
  latihan: [
    { kind: 'khusus', id: 'diag-objektif', judul: 'Teleskop di Bangku, Tahap 1: Objektif' },
    { kind: 'khusus', id: 'diag-okuler', judul: 'Teleskop di Bangku, Tahap 2: Okuler' },
    {
      kind: 'cocok',
      id: 'cocok-perbesaran',
      judul: 'Perbesaran Teleskop',
      prompt: 'Cocokkan pasangan lensa (f objektif, f okuler) dengan perbesarannya.',
      golongan: [
        { id: 'm50', teks: '50×' },
        { id: 'm15', teks: '15×' },
        { id: 'm30', teks: '30×' },
        { id: 'm10', teks: '10×' },
        { id: 'm102', teks: '102×' },
        { id: 'm002', teks: '0,02×' },
      ],
      butir: [
        { id: 'p100-2', teks: '(100 cm, 2 cm)', kunci: 'm50', umpanBalik: { m102: 'Perbesaran bukan jumlah panjang fokus. Ia perbandingan: f objektif dibagi f okuler.', m002: 'Terbalik: teleskop memperbesar, jadi M > 1. Objektif yang panjang di atas.' } },
        { id: 'p60-4', teks: '(60 cm, 4 cm)', kunci: 'm15' },
        { id: 'p90-3', teks: '(90 cm, 3 cm)', kunci: 'm30' },
        { id: 'p70-7', teks: '(70 cm, 7 cm)', kunci: 'm10' },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-perbesaran-resep',
      judul: 'Teleskop dari Resep (a)',
      prompt: '(a) Objektif +1,25 D, okuler +25 D. Berapa perbesaran teleskopnya?',
      soal: {
        nilai: 20,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 26.25, toleransiRelatif: 0.005, miskonsepsi: 'mis.perbesaran-dijumlahkan', pesan: 'Perbesaran bukan jumlah. Ia perbandingan: f objektif dibagi f okuler.' },
          { nilai: 0.05, toleransiRelatif: 0.01, miskonsepsi: 'mis.rasio-terbalik', pesan: 'Terbalik: teleskop memperbesar, jadi M > 1. Objektif yang panjang di atas.' },
          { nilai: 31.25, toleransiRelatif: 0.005, miskonsepsi: 'mis.kekuatan-dikalikan', pesan: 'Kekuatan tidak dikalikan. Ubah dulu ke f, lalu bandingkan.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-panjang-teleskop',
      judul: 'Teleskop dari Resep (b)',
      prompt: '(b) Untuk teleskop yang sama, berapa panjang teleskop (jarak kedua lensa) untuk mata santai?',
      soal: {
        nilai: 84,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 76, toleransiRelatif: 0.005, miskonsepsi: 'mis.panjang-dikurangi', pesan: 'Bayangan antara harus tepat di F okuler, di sisi depan okuler. Jadi jaraknya f objektif ditambah f okuler.' },
          { nilai: 26.25, toleransiRelatif: 0.005, miskonsepsi: 'mis.dioptri-satuan-panjang', pesan: 'Dioptri bukan sentimeter. Ubah ke f dulu.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-teleskop-besar',
      judul: 'Kenapa Teleskop Besar Dibuat Besar',
      prompt: 'Perbesaran bisa dinaikkan cukup dengan okuler yang lebih kuat. Lalu kenapa teleskop besar dibuat dengan objektif selebar mungkin?',
      opsi: [
        {
          id: 'perbesaran',
          teks: 'supaya perbesarannya lebih besar',
          benar: false,
          miskonsepsi: 'mis.perbesaran-selalu-menambah-detail',
          umpanBalik: 'Lebar objektif tidak masuk ke M = f_ob/f_ok. Ingat tahap 2: tanpa objektif yang lebar, perbesaran tinggi hanya membesarkan kekaburan.',
        },
        { id: 'cahaya-difraksi', teks: 'objektif lebar mengumpulkan lebih banyak cahaya dan membuat bercak difraksi lebih kecil, jadi detailnya lebih halus', benar: true },
        {
          id: 'dekat-bintang',
          teks: 'supaya lensanya lebih dekat ke bintang',
          benar: false,
          miskonsepsi: 'mis.lebih-dekat-lebih-jelas',
          umpanBalik: 'Beberapa meter tidak berarti apa-apa dibanding jarak bintang. Yang penting lebar bukaan, bukan letaknya.',
        },
        {
          id: 'merusak-mata',
          teks: 'okuler yang kuat merusak mata',
          benar: false,
          miskonsepsi: 'mis.okuler-merusak-mata',
          umpanBalik: 'Okuler hanyalah lup yang kuat; ia tidak merusak mata. Ingat tahap 2: yang membatasi detail adalah lebar objektif.',
        },
      ],
    },
    {
      kind: 'bebas',
      id: 'bebas-refleksi',
      judul: 'Refleksi (tidak dinilai)',
      prompt: 'Jelaskan kepada seseorang di rumah, dalam dua kalimat, kenapa lubang jarum yang terlalu kecil dan teleskop yang terlalu kecil sama-sama kabur.',
    },
  ],
  explanation:
    'Objektif f = 40 cm, pohon 2,0 m: V′ = −0,50 + 2,5 = +2,0 D, bayangan nyata terbalik 50 cm di belakang objektif (antara F′ dan 2F′). Bayangan itu 5 cm di depan okuler f = 5 cm, tepat di F-nya: V′ = −20 + 20 = 0, sinar keluar sejajar. Perbesaran M = f_ob/f_ok; objektif +1,25 D (80 cm) dan okuler +25 D (4 cm): M = 20, panjang 84 cm. Lebar objektif tidak mengubah M, tetapi membatasi detail lewat difraksi.',
  eksperimenRumah: {
    langkah:
      'Pakai lensa lemah (kacamata baca +1,5 sampai +2,5 D, atau lup besar ber-f panjang) dan lup kuat (f 3–6 cm), yang f-nya sudah kamu ukur di #23, plus meteran. Berdiri di dekat jendela, arahkan lensa lemah ke pohon atau gedung jauh. Pegang lup kuat dekat satu mata, lalu jauhkan perlahan dari lensa lemah sampai pohon tampak tajam (dan terbalik!). Minta orang lain mengukur jarak kedua lensa, lalu bandingkan dengan f₁ + f₂ (wajarnya selisih ±15 %). Bila kamera lubang jarum dari #7 masih ada, lihat keduanya bergantian: keduanya membalik gambar karena sebab yang sama, garis lurus yang bersilang.',
    keselamatan:
      'JANGAN PERNAH mengarahkan teropong, lensa, atau kaca pembesar ke matahari, dan jangan melihat matahari lewat lensa apa pun: satu kilatan bisa membutakan secara permanen, tanpa rasa sakit. Jangan meninggalkan lensa di bawah sinar matahari (bisa membakar). Anak di bawah 12 tahun hanya dengan pengawasan orang dewasa.',
  },
} as const satisfies KontenLesson
