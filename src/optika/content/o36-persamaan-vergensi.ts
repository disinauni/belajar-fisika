import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O36 ⊕ O19 (lesson #27): persamaan lensa dalam bentuk VERGENSI
 * (V′ = V + P, x′ = 1/V′, m = V/V′), konvensi kiri negatif dari
 * vergensi.ts. Menyimpang dari korpus (1/s + 1/s′ = 1/f): wajib divalidasi
 * pada pelajar. Naskah: 07-naskah-unit-3-5.md §3 #27.
 */
export const lessonO36 = {
  node: 'opt.O36',
  title: 'Menjumlahkan Dioptri: Di Mana Bayangan Jatuh?',
  judulLatihan: 'Latihan: Persamaan Lensa sebagai Penjumlahan',
  pengait: 'Kamu ingin bayangan lilin jatuh tajam di layar yang terpasang tetap. Lensanya juga tidak boleh dipindah, hanya lilinnya.',
  peraga: {
    label: 'Peraga: Layar yang Tidak Boleh Dipindah',
    pemicu: 'Lilin digeser dari jauh mendekati lensa. Titik tempat sinar bertemu (bayangan tajam) bergerak…',
    opsiTebakan: [
      { id: 'mendekat', teks: 'mendekati lensa' },
      { id: 'menjauh', teks: 'menjauhi lensa' },
      { id: 'diam-F', teks: 'diam di titik fokus F′, karena bayangan selalu di titik fokus' },
      { id: 'ke-kiri', teks: 'bergerak ke kiri melewati lensa' },
    ],
    umpanBalikTebakan: {
      mendekat: 'Wajar mengira bayangan ikut mendekat bersama lilinnya. Tapi berkas dari lilin yang dekat lebih menyebar, jadi lensa butuh jarak lebih panjang untuk mengumpulkannya: titik temu lari menjauh.',
      menjauh: 'Tepat. Makin dekat lilin, makin menyebar berkasnya, makin jauh titik temunya, sampai lari ke tak hingga saat lilin tepat di F.',
      'diam-F': 'F′ hanya tempat bertemunya berkas SEJAJAR (lilin sangat jauh). Untuk lilin yang lebih dekat, titik temu bergeser menjauhi F′.',
      'ke-kiri': 'Selama lilin di luar F, titik temu tetap di kanan dan justru menjauh. Baru saat lilin masuk ke dalam F, titik temu nyata lenyap dan perpanjangan bertemu di kiri.',
    },
    labelLilin: 'Posisi lilin',
    geserKiri: 'Geser lilin menjauhi lensa',
    geserKanan: 'Geser lilin mendekati lensa',
    ajakanGeser: 'Geser lilin mendekati lensa dan ikuti titik temunya.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata titik temunya menjauh',
    tantangan: 'Tantangan: geser lilin sampai bayangan tajam tepat di layar. Coba juga bawa lilin ke dalam F.',
    tajam: 'Tajam di layar!',
    sudahDicoba: 'Sudah dicoba:',
    syaratTajam: 'tajam di layar',
    syaratDalamF: 'lilin di dalam F (V′ negatif)',
    labelLayar: 'layar',
    labelTitikTemu: 'titik temu',
    labelSemu: 'perpanjangan bertemu di sini',
    keJauh: 'jauh',
    judulGambar: 'Lilin, lensa cembung +10 D, dan layar tetap di +25 cm',
    meter: {
      judul: 'Pengukur vergensi',
      V: 'V',
      P: 'P',
      VAksen: 'V′',
      menyebar: 'menyebar',
      mengumpul: 'mengumpul',
      xAksen: 'x′',
      takHingga: 'tak hingga (sejajar)',
    },
    ringkasan: {
      lilin: 'Lilin di',
      nyata: 'Titik temu nyata di',
      maya: 'Tidak ada titik temu di kanan; perpanjangan bertemu di',
      sejajar: 'Sinar keluar sejajar; titik temu di tak hingga.',
    },
    struk: {
      judul: 'Dari mana V′ = V + P? (opsional, tidak dinilai)',
      langkah: [
        'Sinar dari lilin yang mengenai lensa di ketinggian h naik dengan kemiringan −h·V (berkas menyebar, V < 0, jadi kemiringannya positif).',
        'Lensa tipis menurunkan kemiringan sebesar h·P; itulah arti "kekuatan".',
        'Kemiringan sesudah lensa −h·V − h·P = −h·(V + P), jadi V′ = V + P, untuk setiap h sekaligus.',
      ],
    },
  },
  sesudahPeraga: [
    'Batang-batang tadi adalah persamaan lensa, dalam bentuk penjumlahan. Berkas dari lilin menyebar; seberapa kuat menyebarnya ditulis sebagai vergensi V = 1 dibagi jarak bertanda ke lilin, dalam meter. Lilin di kiri, jaraknya negatif, jadi V negatif. Lensa menambahkan kekuatannya: V′ = V + P. Kalau V′ positif, berkas mengumpul ke titik x′ = 1/V′ di kanan: bayangan nyata. Kalau V′ negatif, berkas masih menyebar, seolah dari titik di kiri: bayangan maya.',
    'Untuk layar tadi: −6 + 10 = +4, dan 1/4 = 0,25 m. Perbesaran juga terbaca dari batang: m = V/V′ = −6/4 = −1,5. Tanda minus berarti terbalik, bukan "diperkecil"; 1,5 berarti satu setengah kali lebih besar. Tanda negatif di sini bukan "jarak yang mustahil", hanya "di sisi kiri lensa". Buku lain kadang memakai kesepakatan tanda berbeda; diagramnya selalu sama.',
  ],
  description: 'Tebak dulu, geser lilinnya, lalu baca persamaan lensa dari tiga batang.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-bayangan-nyata',
      judul: 'Letak Bayangan Nyata',
      prompt: 'Lensa +5,0 D (f = 20 cm). Lilin 50 cm di kiri lensa. Di mana bayangannya? Beri jawaban sebagai jarak bertanda dari lensa (positif = kanan).',
      soal: {
        nilai: 0.3333,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 0.1429, miskonsepsi: 'mis.tanda-V', pesan: 'Berkas dari lilin menyebar, jadi V-nya negatif: −2 D, bukan +2 D.' },
          { nilai: 0.03, miskonsepsi: 'mis.lupa-membalik', pesan: '+3 adalah V′ dalam dioptri. Letak bayangan adalah kebalikannya, 1/3 m.' },
          { nilai: 0.3, miskonsepsi: 'mis.f=s+s′', pesan: 'Jarak tidak dijumlahkan atau dikurangkan begitu saja. Yang dijumlahkan dioptrinya.' },
          { nilai: 0.7, miskonsepsi: 'mis.f=s+s′', pesan: 'Jarak tidak dijumlahkan atau dikurangkan begitu saja. Yang dijumlahkan dioptrinya.' },
        ],
        pesanKode: { 'satuan-hilang': 'Kalau 3 yang kamu maksud: +3 adalah V′ dalam dioptri. Letak bayangan adalah kebalikannya, 1/3 m. Tulis juga satuannya.' },
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-perbesaran',
      judul: 'Perbesaran',
      prompt: 'Untuk lilin dan lensa di soal sebelumnya, berapa perbesarannya, m = V/V′?',
      placeholder: 'mis. −1,5',
      soal: {
        nilai: -0.6667,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 0.6667, miskonsepsi: 'mis.tanda-m', pesan: 'Bayangan nyata dari lensa cembung selalu terbalik, jadi m negatif.' },
          { nilai: -1.5, miskonsepsi: 'mis.m-terbalik', pesan: 'Kebalikannya. m = V dibagi V′.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-bayangan-maya',
      judul: 'Bayangan Maya',
      prompt: 'Lensa +4,0 D (f = 25 cm). Sebuah prangko diletakkan 20 cm di kiri lensa. Di mana bayangannya (jarak bertanda)?',
      soal: {
        nilai: -1,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: 1,
            miskonsepsi: 'mis.tanda-V-aksen',
            pesan: 'V′ negatif berarti berkas masih menyebar setelah lensa: tidak ada titik temu di kanan. Bayangannya maya, di kiri.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-tanda-m',
      judul: 'Membaca Tanda m',
      prompt: 'Sebuah perhitungan menghasilkan m = −0,4. Bayangan itu…',
      opsi: [
        { id: 'terbalik-04', teks: 'terbalik dan 0,4 kali ukuran benda', benar: true },
        { id: 'tegak-04', teks: 'tegak dan 0,4 kali', benar: false, miskonsepsi: 'mis.m-negatif-diperkecil', umpanBalik: 'Tanda minus di m selalu berarti terbalik.' },
        {
          id: 'cm',
          teks: 'diperkecil sebanyak 0,4 cm',
          benar: false,
          miskonsepsi: 'mis.m-bersatuan',
          umpanBalik: 'm adalah perbandingan dua ukuran, jadi tidak bersatuan: 0,4 kali, bukan 0,4 cm.',
        },
        {
          id: 'tidak-ada',
          teks: 'negatif berarti bayangan tidak ada',
          benar: false,
          miskonsepsi: 'mis.m-negatif-mustahil',
          umpanBalik: 'Tanda negatif di sini hanya arah: bayangannya terbalik. Bayangannya ada, seperti lilin terbalik di layar peraga.',
        },
      ],
    },
  ],
  explanation:
    'Vergensi V = 1/(jarak bertanda ke benda, dalam meter); benda nyata di kiri memberi V negatif. Lensa menambahkan kekuatannya: V′ = V + P. Letak bayangan x′ = 1/V′: positif berarti nyata di kanan, negatif berarti maya di kiri. Perbesaran m = V/V′: negatif berarti terbalik, |m| > 1 berarti diperbesar. Contoh: +5 D, lilin 50 cm: V = −2, V′ = +3, x′ = +0,333 m, m = −0,67.',
  eksperimenRumah: {
    langkah:
      'Bahan: lup (f sudah diukur di lesson titik fokus), layar HP yang menampilkan panah terang, kertas, penggaris. Taruh HP di 3 jarak berbeda (mis. 2f, 3f, 5f), cari bayangan tajam di kertas, catat jarak bayangannya. Untuk setiap baris, hitung P = 1/x′ − V dari datamu sendiri; ketiga P semestinya berbeda tidak lebih dari 15%. Kalau lebih, apakah bayangan benar-benar paling tajam, dan apakah jarak diukur dari tengah lup? Jangan memakai kamera HP untuk mengukur jarak bayangan.',
    keselamatan: 'Lup tidak diarahkan ke matahari. Kecerahan layar HP maksimum boleh, tidak berbahaya.',
  },
} as const satisfies KontenLesson
