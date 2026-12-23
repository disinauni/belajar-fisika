import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O35 (lesson #25): diagram sinar lensa cembung & "tutup separuh
 * lensa". Penawar wajib mis.hanya-tiga-sinar yang ditanam #24: tebakan
 * peraga ini adalah PRED `fis.O35.pred-tutup-separuh`.
 * Naskah: 07-naskah-unit-3-5.md §3 #25.
 */
const WILAYAH_CEMBUNG = ['antara-F-2F', 'di-2F', 'di-luar-2F', 'tak-hingga', 'sisi-benda-maya'] as const

export const spekO35AntaraF2F = {
  elemen: 'lensa-cembung',
  f: 10,
  jarakBenda: 15,
  tinggiBenda: 3,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah', 'sifat'],
  pilihanWilayah: WILAYAH_CEMBUNG,
} as const satisfies SpekDiagram

export const spekO35DalamF = {
  elemen: 'lensa-cembung',
  f: 10,
  jarakBenda: 6,
  tinggiBenda: 3,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah', 'sifat'],
  pilihanWilayah: WILAYAH_CEMBUNG,
} as const satisfies SpekDiagram

export const lessonO35 = {
  node: 'opt.O35',
  title: 'Tutup Separuh Lensanya',
  judulLatihan: 'Latihan: Diagram Sinar Lensa Cembung',
  pengait: 'Kaca pembesar memproyeksikan nyala lilin ke dinding, kecil dan terbalik. Kamu menutup separuh atas kaca dengan karton.',
  peraga: {
    idPred: 'pred-tutup-separuh',
    label: 'Peraga: Karton di Depan Lensa',
    pemicu: 'Karton menutup separuh atas lensa. Apa yang terjadi pada bayangan lilin di layar?',
    opsiTebakan: [
      { id: 'atas-hilang', teks: 'separuh atas bayangan hilang' },
      { id: 'bawah-hilang', teks: 'separuh bawah bayangan hilang (karena bayangannya terbalik)' },
      { id: 'utuh-redup', teks: 'bayangan tetap utuh, hanya lebih redup' },
      { id: 'hilang-semua', teks: 'seluruh bayangan hilang' },
    ],
    umpanBalikTebakan: {
      'atas-hilang':
        'Masuk akal kalau kamu berpikir dengan diagram tiga sinar: sinar sejajar lewat bagian atas lensa, jadi tertutup. Tapi lihat layarnya: lilin tetap utuh, hanya meredup. Setiap titik nyala mengirim sinar ke seluruh lensa.',
      'bawah-hilang':
        'Pintar: kamu ingat bayangannya terbalik. Tapi yang tertutup bukan "bagian atas gambar", melainkan separuh sinar dari SETIAP titik lilin. Separuh sisanya masih membentuk lilin utuh.',
      'utuh-redup': 'Tepat. Setiap titik nyala masih mengirim cukup sinar lewat separuh bawah lensa, jadi bayangan tetap utuh, hanya kebagian cahaya lebih sedikit.',
      'hilang-semua': 'Separuh lensa masih terbuka, dan cahaya dari setiap titik lilin masih lewat situ. Bayangannya tetap ada, hanya lebih redup.',
    },
    labelKarton: 'Karton penutup',
    ajakanKarton: 'Turunkan kartonnya sampai separuh lensa tertutup.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata bayangannya tetap utuh',
    saklarSemua: 'Tampilkan semua sinar',
    tertutup: 'tertutup, tapi masih banyak sinar lain',
    tahapKedua: 'Sekarang cabut layarnya. Apakah bayangannya ikut hilang?',
    tombolCabut: 'Cabut layar',
    sesudahCabut: 'Sinar-sinar tetap bertemu di udara, di tempat yang sama. Mata di belakang titik itu masih melihat lilin terbalik. Bayangan tidak butuh layar.',
    judulInsetLayar: 'Di layar',
    judulInsetMata: 'Yang dilihat mata',
    kecerahan: 'kecerahan',
    sudahDicoba: 'Sudah dicoba:',
    syaratKarton: 'karton ≥ 50%',
    syaratLayar: 'layar dicabut',
    labelLilin: 'lilin',
    labelLayar: 'layar',
    labelMata: 'mata',
    judulGambar: 'Lilin, lensa cembung dengan karton penutup, dan layar',
    ringkasan: {
      karton: 'Karton menutup',
      persen: 'persen lensa. Bayangan di layar tetap utuh, kecerahannya',
      dicabut: 'Layar dicabut; sinar tetap bertemu di udara.',
    },
    khusus: {
      'diag-antara-f-2f': {
        prompt: 'Lensa cembung f = 10 cm, benda 15 cm di kiri lensa. Pasang dua sinar istimewa, lalu pilih letak bayangan dan sifatnya.',
        umpanBalik: {
          'sifat-salah.ukuran':
            'Benda di antara F dan 2F: sinar bertemu jauh di belakang lensa, dan bayangan lebih besar dari bendanya. Lihat panjang panah yang terbentuk.',
        },
      },
      'diag-dalam-f': {
        prompt: 'Lensa yang sama, benda 6 cm di kiri lensa (di dalam F). Pasang dua sinar, tandai perpanjangan bila perlu, lalu pilih letak dan sifat bayangan.',
        umpanBalik: {
          'perpanjangan-hilang':
            'Sinar-sinar di kanan lensa menyebar dan tidak pernah bertemu. Telusuri baliknya dengan garis putus-putus; titik temu perpanjangannya adalah bayangan maya.',
          'wilayah-salah.tak-hingga': 'Ada, tetapi maya: kamu melihatnya bila menatap lewat lensa. Begitulah kaca pembesar bekerja.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Setiap titik nyala lilin mengirim cahaya ke seluruh permukaan lensa, bukan hanya ke tiga tempat yang digambar di buku. Menutup separuh lensa hanya membuang separuh sinar dari setiap titik. Separuh sisanya masih bertemu di tempat yang sama, jadi seluruh bayangan tetap ada, hanya kebagian cahaya lebih sedikit. Tiga sinar istimewa itu alat menggambar, bukan peta cahaya yang sebenarnya.',
    'Kedua: bayangan nyata tidak membutuhkan layar. Sinar-sinar benar-benar bertemu di udara, entah ada layar atau tidak. Layar hanya menangkapnya supaya kelihatan dari mana saja. Menggeser layar tidak menggeser bayangan; layar yang tidak di tempatnya hanya menangkap bercak kabur. Kalau kamu tadi memilih "separuh bayangan hilang", kamu sedang berpikir dengan diagram, dan diagram itu memang menggoda. Sekarang kamu tahu batasnya.',
  ],
  description: 'Tebak dulu, turunkan karton di depan lensa, lalu cabut layarnya.',
  latihan: [
    { kind: 'khusus', id: 'diag-antara-f-2f', judul: 'Benda di Antara F dan 2F' },
    { kind: 'khusus', id: 'diag-dalam-f', judul: 'Benda di Dalam F' },
    {
      kind: 'cocok',
      id: 'cocok-posisi-sifat',
      judul: 'Posisi Benda dan Sifat Bayangan',
      prompt: 'Cocokkan letak benda dengan bayangan yang terbentuk (lensa cembung). Kalau ragu, gambar dua sinar. Jangan menghafal tabel ini; kamu bisa menurunkannya kapan saja.',
      golongan: [
        { id: 'kecil', teks: 'nyata, terbalik, diperkecil' },
        { id: 'sama', teks: 'nyata, terbalik, sama besar' },
        { id: 'besar', teks: 'nyata, terbalik, diperbesar' },
        { id: 'maya', teks: 'maya, tegak, diperbesar' },
      ],
      butir: [
        { id: 'luar-2f', teks: 'Lebih jauh dari 2F', kunci: 'kecil' },
        { id: 'di-2f', teks: 'Tepat di 2F', kunci: 'sama' },
        { id: 'f-2f', teks: 'Antara F dan 2F', kunci: 'besar' },
        { id: 'dalam-f', teks: 'Lebih dekat dari F', kunci: 'maya' },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-layar-digeser',
      judul: 'Layar Digeser',
      prompt: 'Bayangan lilin sudah tajam di layar. Layar lalu digeser 5 cm menjauhi lensa. Apa yang terjadi?',
      opsi: [
        {
          id: 'ikut-pindah',
          teks: 'bayangan ikut pindah dan tetap tajam',
          benar: false,
          miskonsepsi: 'mis.layar-menggeser-bayangan',
          umpanBalik:
            'Bayangan adalah tempat sinar bertemu, dan itu ditentukan lensa dan lilin, bukan layar. Di peraga, mencabut layar tidak menghapus titik temu.',
        },
        { id: 'tetap-kabur', teks: 'bayangan tetap di tempatnya; layar sekarang menangkap bercak kabur', benar: true },
        {
          id: 'hilang',
          teks: 'bayangan hilang sama sekali',
          benar: false,
          miskonsepsi: 'mis.bayangan-butuh-layar',
          umpanBalik: 'Titik temu sinar tetap ada di udara. Layar yang bergeser hanya memotong berkas di tempat yang salah, jadi yang tertangkap bercak kabur, bukan kosong.',
        },
        {
          id: 'maya',
          teks: 'bayangan menjadi maya',
          benar: false,
          miskonsepsi: 'mis.maya-tak-di-layar-saja',
          umpanBalik: 'Maya atau nyata ditentukan oleh apakah sinar benar-benar bertemu, bukan oleh letak layar. Sinar di sini masih bertemu di tempat yang sama.',
        },
      ],
    },
  ],
  explanation:
    'Setiap titik benda mengirim sinar ke seluruh lensa, jadi menutup sebagian lensa hanya meredupkan bayangan, tidak memotongnya. Bayangan nyata adalah tempat sinar benar-benar bertemu, dengan atau tanpa layar. Dua sinar istimewa cukup untuk menemukan letak dan sifat bayangan: benda di antara F dan 2F menghasilkan bayangan nyata, terbalik, diperbesar di luar 2F′; benda di dalam F menghasilkan bayangan maya, tegak, diperbesar di sisi benda, ditemukan dari perpanjangan putus-putus.',
  eksperimenRumah: {
    langkah:
      'Bahan: lup, layar HP yang menampilkan panah terang (lebih aman dari lilin), dinding atau kertas putih, karton, ruangan agak gelap. Proyeksikan panah ke kertas sampai tajam. Tebak dulu dan tuliskan tebakanmu, lalu tutup separuh atas lup dengan karton atau telapak tangan. Catat: bayangan utuh tapi redup, separuh hilang, atau hilang semua?',
    keselamatan:
      'Lebih disarankan memakai layar HP (tanpa api). Bila memakai lilin: orang dewasa yang menyalakan, jauhkan dari kertas dan tirai, siapkan segelas air, dan jangan ditinggal. Jangan arahkan lup ke matahari.',
  },
} as const satisfies KontenLesson
