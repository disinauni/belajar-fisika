import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O01 (riset/research/fisika-kurikulum/2026-08-30-rantai-vertikal-optika-geometris.md):
 * sumber cahaya vs benda yang diterangi (kontras), rezim FN. Lesson #1 v1.
 * Instrumen: PG (distraktor bulan/mata kucing), COCOK. Peraga: kamar gelap.
 */
export const lessonO01 = {
  node: 'opt.O01',
  title: 'Yang Bersinar dan yang Disinari',
  judulLatihan: 'Latihan: Siapa yang Membuat Cahayanya Sendiri?',
  pengait:
    'Malam purnama, halaman rumah cukup terang untuk berjalan tanpa senter. Bulan dan lampu teras sama-sama terang. Apakah keduanya terang dengan cara yang sama?',
  peraga: {
    label: 'Peraga: Kamar yang Gelap',
    pemicu: 'Lampu kamar dimatikan. Dari pintu, benda apa yang masih terlihat?',
    opsiTebakan: [
      { id: 'cermin-kertas', teks: 'Cermin dan kertas putih' },
      { id: 'bola-kucing', teks: 'Bola putih dan mata kucing' },
      { id: 'bara', teks: 'Hanya bara obat nyamuk' },
      { id: 'tidak-ada', teks: 'Tidak ada sama sekali' },
    ],
    umpanBalikTebakan: {
      'cermin-kertas':
        'Wajar, cermin dan kertas putih memang paling mencolok saat lampu menyala. Tapi lihat jendela pandang: begitu lampu mati, keduanya hilang. Mereka terang karena lampu, bukan karena dirinya.',
      'bola-kucing':
        'Banyak orang mengira begitu, karena mata kucing memang berkilau di malam hari. Tapi kilau itu muncul hanya kalau ada cahaya yang mengenainya. Di kamar ini, tidak ada.',
      bara: 'Tepat. Hanya bara yang masih terlihat.',
      'tidak-ada':
        'Bara memang kecil, tapi ia membuat cahayanya sendiri, dan cahaya itu cukup untuk sampai ke matamu dari pintu.',
    },
    tombolMatikan: 'Matikan lampu',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata hanya bara yang tersisa',
    labelModel: 'Model: cahaya bara di peraga ini terlalu lemah untuk menerangi benda lain.',
    tantangan:
      'Sekarang senter bisa dipakai. Buat kucing, bola, dan kertas terlihat dari pintu satu per satu, tanpa menyorot pintunya langsung.',
    labelSenter: 'Senter',
    putarKiri: 'Putar senter ke kiri',
    putarKanan: 'Putar senter ke kanan',
    nyalakan: 'Nyalakan senter',
    matikan: 'Matikan senter',
    silau: 'Silau! Itu cahaya senter langsung ke matamu, bukan cahaya dari benda.',
    judulPandang: 'Yang kamu lihat dari pintu',
    gelapTotal: 'gelap',
    sudahTerlihat: 'Sudah terlihat dari pintu:',
    nama: {
      cermin: 'cermin',
      kertas: 'kertas putih',
      bola: 'bola pingpong',
      kucing: 'kucing',
      bara: 'bara obat nyamuk',
      lampu: 'lampu',
    },
    ringkasan: {
      lampuNyala: 'Lampu kamar menyala. Semua benda terlihat dari pintu.',
      lampuMati: 'Lampu kamar mati.',
      terlihat: 'Terlihat:',
      tidakAda: 'tidak ada',
    },
  },
  sesudahPeraga: [
    'Saat lampu padam, hanya bara obat nyamuk yang tetap terlihat. Cermin, kertas, bola, dan kucing tidak hilang. Mereka hanya berhenti mengirim cahaya ke matamu, karena tidak ada lagi cahaya yang datang kepada mereka. Bara berbeda: ia membuat cahayanya sendiri. Fisika menyebutnya sumber cahaya. Yang lain adalah benda yang diterangi: mereka hanya meneruskan cahaya yang menimpanya. Mata kucing pun begitu; ia berkilau hanya kalau ada cahaya yang mengenainya. Bulan termasuk golongan kedua. Ia terang karena disinari Matahari, persis seperti bola yang kamu sorot senter tadi.',
    'Hati-hati dengan kata terang. Sehari-hari, "kamar terang" terdengar seperti keadaan kamar, seperti hangat atau sejuk. Dalam fisika, terang berarti ada cahaya yang sedang berpindah: keluar dari sumber, mengenai benda, lalu sebagian sampai ke matamu.',
  ],
  description: 'Tebak dulu, matikan lampunya, lalu pakai senter untuk membuat benda-benda terlihat kembali.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-golongan',
      judul: 'Sumber atau Diterangi?',
      prompt: 'Pasangkan setiap benda dengan golongannya.',
      golongan: [
        { id: 'sumber', teks: 'Membuat cahayanya sendiri' },
        { id: 'diterangi', teks: 'Hanya meneruskan cahaya yang datang' },
      ],
      butir: [
        { id: 'matahari', teks: 'Matahari', kunci: 'sumber' },
        {
          id: 'bulan',
          teks: 'Bulan purnama',
          kunci: 'diterangi',
          umpanBalik: {
            sumber:
              'Bulan memang paling terang di langit malam, tapi seluruh cahayanya berasal dari Matahari. Saat gerhana bulan, ketika Bumi menghalangi Matahari, Bulan meredup.',
          },
        },
        {
          id: 'kunang',
          teks: 'Kunang-kunang',
          kunci: 'sumber',
          umpanBalik: { diterangi: 'Kunang-kunang menyala di kebun yang gelap gulita. Tubuhnya membuat cahaya sendiri lewat reaksi kimia.' },
        },
        {
          id: 'layar-hp',
          teks: 'Layar HP yang menyala',
          kunci: 'sumber',
          umpanBalik: { diterangi: 'Coba nyalakan HP di kamar gelap: layar tetap terlihat. Ia sumber.' },
        },
        {
          id: 'mata-kucing-jalan',
          teks: '"Mata kucing" di marka jalan',
          kunci: 'diterangi',
          umpanBalik: {
            sumber:
              'Marka itu menyala terang saat kena lampu kendaraan, tapi gelap sama sekali kalau tidak ada kendaraan lewat. Ia memantulkan cahaya kembali ke arah datangnya.',
          },
        },
        {
          id: 'awan',
          teks: 'Awan putih di siang hari',
          kunci: 'diterangi',
          umpanBalik: {
            sumber: 'Awan putih terlihat menyilaukan, tapi di malam tanpa bulan ia tidak terlihat. Terangnya pinjaman dari Matahari.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-halaman',
      judul: 'Malam Purnama',
      prompt: 'Malam purnama, halaman rumahmu terlihat jelas. Bagaimana cahaya sampai ke matamu dari rumput di halaman?',
      opsi: [
        {
          id: 'bulan-lampu',
          teks: 'Bulan memancarkan cahaya seperti lampu, mengenai rumput, lalu ke mata',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik:
            'Separuh benar: cahaya memang datang dari arah Bulan. Tapi Bulan tidak membuatnya; ia meneruskan cahaya Matahari. Rantainya satu mata rantai lebih panjang.',
        },
        { id: 'rantai', teks: 'Dari Matahari ke Bulan, dari Bulan ke rumput, dari rumput ke mata', benar: true },
        {
          id: 'udara-terang',
          teks: 'Udara malam itu sedang terang, jadi semua benda terlihat',
          benar: false,
          miskonsepsi: 'mis.terang-keadaan-ruang',
          umpanBalik:
            '"Malam yang terang" memang ungkapan sehari-hari. Tapi udara bukan sumber. Kalau Bulan tertutup awan tebal, udara yang sama menjadi gelap.',
        },
        {
          id: 'mata-ke-rumput',
          teks: 'Mata yang sudah terbiasa gelap bisa menangkap rumput',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik:
            'Mata yang terbiasa gelap memang lebih peka, tapi ia tetap harus menerima cahaya. Lesson tentang penglihatan nanti membahas ini.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-pohon',
      judul: 'Di Bawah Pohon Mangga',
      prompt: 'Siang hari kamu duduk di bawah pohon mangga yang rindang. Matahari tidak terlihat, tapi daun-daun di atasmu tetap jelas. Kenapa?',
      opsi: [
        {
          id: 'di-mana-mana',
          teks: 'Siang hari cahaya memang ada di mana-mana dengan sendirinya',
          benar: false,
          miskonsepsi: 'mis.terang-keadaan-ruang',
          umpanBalik:
            'Rasanya memang begitu, karena siang hari kita jarang menemukan tempat yang benar-benar gelap. Tapi cahaya itu selalu punya asal. Malam hari, di tempat yang sama, daun tidak terlihat.',
        },
        { id: 'pantul-berkali', teks: 'Cahaya Matahari dipantulkan langit, tanah, dan dinding, sebagian sampai ke daun lalu ke matamu', benar: true },
        {
          id: 'daun-bersinar',
          teks: 'Daun hijau memancarkan cahaya sendiri',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik: 'Kalau daun bersinar sendiri, pohon akan terlihat di malam gelap. Ternyata tidak.',
        },
        {
          id: 'langit-lampu',
          teks: 'Langit biru adalah lampu raksasa yang menyala sendiri',
          benar: false,
          miskonsepsi: 'mis.benda-terang-sumber',
          umpanBalik: 'Langit siang memang terang, tapi terangnya cahaya Matahari yang dihamburkan udara. Malam hari, langit yang sama gelap.',
        },
      ],
    },
  ],
  explanation:
    'Sumber cahaya membuat cahayanya sendiri: Matahari, bara, kunang-kunang, layar HP yang menyala. Benda lain hanya terlihat kalau cahaya dari sebuah sumber mengenainya lalu sebagian diteruskan ke mata kita. Bulan, awan, dan marka mata kucing termasuk golongan ini. Cara mengujinya selalu sama: padamkan semua sumber. Yang masih terlihat adalah sumber.',
  eksperimenRumah: {
    langkah:
      'Malam hari, matikan semua lampu kamar. Sebelum mencoba, tebak: benda mana yang masih terlihat? Lalu nyalakan senter HP dan arahkan ke dinding, bukan ke benda. Benda apa saja yang ikut terlihat? Catat dua daftar: "terlihat dalam gelap" dan "terlihat setelah senter". Kalau ada benda yang terlihat dalam gelap padahal tidak membuat cahaya sendiri, cari asal cahayanya: celah pintu, lampu tetangga, lampu indikator TV?',
    keselamatan: 'Jangan arahkan senter terang ke mata orang atau hewan. Bergeraklah pelan di kamar gelap.',
  },
} as const satisfies KontenLesson
