import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Lesson #17 v1: node O26 jalur B (naskah 07 §2 #17). Indeks bias sebagai
 * bilangan tetap a/b pada lingkaran Snell, tanpa kata "sinus" dan tanpa
 * n = c/v. Peraga: lingkaran di titik datang, bahan Q (air, 1,33).
 */
export const lessonO26 = {
  node: 'opt.O26',
  title: 'Bilangan yang Tidak Berubah: Lingkaran Snell',
  judulLatihan: 'Latihan: Membaca Indeks Bias',
  pengait: 'Ubah sudut datang laser, dan sudut biasnya ikut berubah. Adakah sesuatu yang tetap sama?',
  peraga: {
    label: 'Peraga: Lingkaran di Titik Datang',
    pemicu: 'Saat sudut datang diperbesar dari 20° ke 70°, sudut bias juga membesar. Bagaimana dengan perbandingan a : b (panjang a dibagi panjang b)?',
    opsiTebakan: [
      { id: 'membesar', teks: 'Ikut membesar' },
      { id: 'mengecil', teks: 'Mengecil' },
      { id: 'tetap', teks: 'Tetap sama' },
      { id: 'jari-jari', teks: 'Tergantung jari-jari lingkaran' },
    ],
    umpanBalikTebakan: {
      membesar: 'Wajar menduga begitu: kedua sudut jelas berubah, jadi semua tampaknya ikut berubah. Tapi lihat a : b di tabel: ia bertahan di 1,33.',
      mengecil: 'a dan b memang berubah dengan laju yang berbeda-beda di sepanjang lingkaran, tapi perbandingannya tidak bergeser. Catat beberapa sudut dan lihat sendiri.',
      tetap: 'Tepat. a : b bertahan di sekitar 1,33, berapa pun sudutnya.',
      'jari-jari': 'Coba ganti jari-jari lingkaran: a dan b ikut membesar atau mengecil bersama, tapi a : b tidak berubah.',
    },
    labelSudut: 'Sudut datang',
    belumTebak: 'Tebak dulu, baru putar laser.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'a : b tidak berubah',
    labelModel: 'Model: panjang a dan b dalam cm skala layar; bahan Q dirahasiakan dulu.',
    labelAtas: 'udara',
    labelBawah: 'bahan Q',
    labelNormal: 'normal',
    tombolCatat: 'Catat',
    judulTabel: 'Catatanmu',
    kolomSudut: 'sudut datang',
    labelJari: 'Jari-jari lingkaran',
    tantangan: 'Tantangan: catat 4 sudut datang yang berjauhan (selisih minimal 15°).',
    kemajuan: 'Sudut berjauhan tercatat:',
    dari: 'dari',
    judulPlot: 'a terhadap b',
    labelKemiringan: 'kemiringan garis',
    belumAdaCatatan: 'Belum ada catatan.',
  },
  sesudahPeraga: [
    'Sudutnya berubah, panjang ruasnya berubah, tetapi a dibagi b bertahan di sekitar 1,33. Bilangan yang bertahan inilah yang dicari fisikawan: ia milik pasangan udara dan bahan Q, bukan milik laser dan bukan milik sudut. Namanya indeks bias bahan Q (terhadap udara), ditulis n. Bahan Q ternyata air: n air = 1,33. Kaca sekitar 1,50, berlian 2,42. Karena n adalah satu panjang dibagi panjang lain, satuannya saling meniadakan: n tidak bersatuan.',
    'Ingat juga: n bukan kerapatan. Minyak goreng mengapung di atas air karena lebih ringan, tetapi n-nya 1,47, lebih besar dari air. Bahan yang lebih ringan bisa saja membelokkan cahaya lebih kuat. Garis lurus di grafik tadi sama dengan cara lain mengatakan hal yang sama: kemiringannya adalah n.',
  ],
  description: 'Tebak dulu, putar laser, catat a dan b untuk beberapa sudut, lalu ganti jari-jari lingkaran.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-baca-n',
      judul: 'Membaca n dari Lingkaran',
      prompt: 'Pada lingkaran Snell berjari-jari 10 cm, laser dari udara ke bahan X menghasilkan a = 6,0 cm dan b = 4,0 cm. Berapa indeks bias bahan X?',
      placeholder: 'mis. 1,2',
      soal: {
        nilai: 1.5,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 0.6667,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.rasio-terbalik',
            pesan: 'Kamu membagi b dengan a. n diukur sebagai jarak di udara dibagi jarak di bahan, sehingga bahan yang membelokkan mendekati normal punya n lebih dari 1.',
          },
          { nilai: 2, toleransiRelatif: 0.01, miskonsepsi: 'mis.rasio-selisih', pesan: 'n adalah perbandingan (dibagi), bukan selisih.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-kemiringan',
      judul: 'n dari Data',
      prompt: 'Seorang pelajar mengukur tiga pasang (a, b) untuk bahan Y: (3,0; 2,04), (5,0; 3,40), (7,0; 4,76), semuanya dalam cm. Berapa indeks bias Y? Tulis dua angka di belakang koma.',
      placeholder: 'mis. 1,25',
      soal: {
        nilai: 1.47,
        satuan: '',
        toleransiRelatif: 0.015,
        angkaPentingMin: 3,
        jebakan: [
          {
            nilai: 0.68,
            toleransiRelatif: 0.015,
            miskonsepsi: 'mis.rasio-terbalik',
            pesan: 'Kamu membagi b dengan a. n diukur sebagai jarak di udara dibagi jarak di bahan, sehingga bahan yang membelokkan mendekati normal punya n lebih dari 1.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-minyak',
      judul: 'Minyak dan Air',
      prompt: 'Minyak goreng mengapung di atas air. Apa yang bisa kamu simpulkan tentang indeks biasnya?',
      opsi: [
        {
          id: 'lebih-kecil',
          teks: 'n minyak pasti lebih kecil dari air, karena minyak lebih ringan',
          benar: false,
          miskonsepsi: 'mis.n-adalah-kerapatan',
          umpanBalik: 'Dugaan yang masuk akal, tapi keliru: n minyak 1,47, lebih besar dari air 1,33. Mengapung soal berat per volume; n soal belokan cahaya. Dua sifat berbeda.',
        },
        {
          id: 'lebih-besar',
          teks: 'n minyak pasti lebih besar',
          benar: false,
          umpanBalik: 'Untuk minyak memang kebetulan begitu, tapi kamu tidak bisa tahu dari mengapungnya. Ada bahan ringan ber-n kecil dan ada yang ber-n besar.',
        },
        { id: 'harus-diukur', teks: 'Mengapung tidak memberi tahu apa-apa tentang n; harus diukur', benar: true },
        {
          id: 'kg-m3',
          teks: 'n minyak dalam satuan kg/m³',
          benar: false,
          miskonsepsi: 'mis.n-bersatuan',
          umpanBalik: 'n adalah panjang dibagi panjang, jadi tidak bersatuan.',
        },
      ],
    },
  ],
  explanation:
    'Pada lingkaran yang berpusat di titik datang, jarak titik potong sinar ke garis normal di udara (a) dibagi jaraknya di bahan (b) selalu sama, berapa pun sudut datangnya dan berapa pun jari-jari lingkarannya. Bilangan tetap itu adalah indeks bias bahan terhadap udara, n = a/b. Air 1,33, minyak goreng 1,47, kaca 1,50, berlian 2,42. n tidak bersatuan dan bukan kerapatan. Dari banyak pasangan (a, b), n adalah kemiringan garis lurus a terhadap b yang lewat titik nol.',
  eksperimenRumah: {
    langkah:
      'Bahan: laser mainan, wadah plastik bening berdinding datar berisi air (atau minyak goreng), kertas busur derajat yang dicetak atau digambar, penggaris, jangka atau tutup gelas. Taruh wadah di atas kertas busur, sorotkan laser dari udara ke dinding wadah, lalu tandai jalur masuk dan jalur di dalam. Gambar lingkaran berpusat di titik masuk, ukur a dan b. Ulangi untuk 3 sudut. Periksa: a/b untuk air sekitar 1,25–1,40, untuk minyak 1,40–1,55, dan ketiga rasiomu berbeda tidak lebih dari 10 % satu sama lain.',
    keselamatan:
      'Jangan pernah mengarahkan laser ke mata siapa pun, termasuk lewat pantulan dari dinding wadah. Pakai hanya laser mainan kelas 1–2. Minyak licin: alasi meja dengan kertas koran.',
  },
} as const satisfies KontenLesson
