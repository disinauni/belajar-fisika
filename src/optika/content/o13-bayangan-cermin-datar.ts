import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekTitikPantul } from '../lib/diag-cermin.js'

/**
 * Node O13: letak bayangan cermin datar, rezim HM. Lesson #12 v1.
 * Instrumen: DIAG titik-pantul + jenis-garis (M12-06), NUM+sat dua kali,
 * PG cek dunia (fokus kamera HP). Peraga: dua orang, satu kelereng;
 * tantangan paralaks dengan bendera di balik cermin; lipatan di garis
 * cermin (M11-27, jembatan geo.G08 refleksi sebagai transformasi rigid).
 */
export const lessonO13 = {
  node: 'opt.O13',
  title: 'Bayangan pada Cermin Datar',
  judulLatihan: 'Latihan: Menemukan Bayangan dengan Dua Sinar',
  pengait:
    'Kamu dan temanmu berdiri berjauhan di depan cermin lemari. Kalian sama-sama menunjuk bayangan sebuah botol di cermin itu. Apakah jari kalian menunjuk ke tempat yang sama?',
  peraga: {
    label: 'Peraga: Dua Orang, Satu Kelereng',
    pemicu: 'Kelereng 30 cm di depan cermin. Ani dan Budi sama-sama melihat bayangannya. Di mana bayangan kelereng itu berada?',
    opsiTebakan: [
      { id: 'permukaan', teks: 'Di permukaan kaca cermin' },
      { id: 'belakang-30', teks: '30 cm di belakang cermin, satu tempat untuk keduanya' },
      { id: 'belakang-15', teks: '15 cm di belakang cermin' },
      { id: 'beda-tempat', teks: 'Di tempat yang berbeda untuk Ani dan untuk Budi' },
    ],
    umpanBalikTebakan: {
      permukaan:
        'Wajar, karena yang kita sentuh memang kaca yang datar. Tapi lihat perpanjangan putus-putusnya: sinar yang masuk ke mata Ani dan Budi seolah datang dari satu titik di balik kaca, bukan dari kacanya.',
      'belakang-30': 'Tepat. Kedua perpanjangan bertemu di satu titik, 30 cm di belakang cermin.',
      'belakang-15':
        'Arahnya benar, bayangan memang di balik cermin. Ukur dengan penggaris: perpanjangan bertemu 30 cm di belakang, sama jauh dengan kelereng di depan.',
      'beda-tempat':
        'Benar bahwa Ani dan Budi melihat ke titik yang berbeda di kaca (y = −20 cm dan y = +6,7 cm). Tapi kalau sinar mereka ditelusuri lurus ke belakang, keduanya bertemu di titik yang sama.',
    },
    tombolUngkap: 'Telusuri sinar ke mata Ani dan Budi',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata satu tempat, 30 cm di belakang cermin',
    tantangan:
      'Tancapkan bendera di balik cermin tepat di tempat bayangan kelereng. Ujinya: geser matamu ke kiri dan ke kanan. Kalau bendera dan bayangan kelereng saling menjauh di jendela pandang, benderamu belum di tempatnya.',
    nama: { ani: 'Ani', budi: 'Budi', kelereng: 'kelereng', bendera: 'bendera', cermin: 'cermin', balik: 'ruang di balik dinding' },
    lompatAni: 'Lompat ke tempat Ani',
    lompatBudi: 'Lompat ke tempat Budi',
    labelMata: 'Matamu',
    mataKiri: 'Geser mata 5 cm ke arah Ani',
    mataKanan: 'Geser mata 5 cm ke arah Budi',
    labelBendera: 'Bendera',
    benderaKiri: 'Geser bendera menjauhi cermin',
    benderaKanan: 'Geser bendera mendekati cermin',
    benderaAtas: 'Geser bendera ke arah Budi',
    benderaBawah: 'Geser bendera ke arah Ani',
    petunjukKeyboard: 'Panah papan ketik menggeser bendera 1 cm; tahan Shift untuk 5 cm.',
    tampilkanPerpanjangan: 'Tampilkan perpanjangan',
    judulPandang: 'Yang kamu lihat',
    bayanganKelereng: 'bayangan kelereng',
    puncakBendera: 'puncak bendera',
    tidakTerlihat: 'bayangan kelereng tidak terlihat dari sini',
    berimpit: 'berimpit',
    terpisah: 'terpisah',
    posisiDiuji: 'Posisi mata yang sudah diuji dengan bendera di tempatnya:',
    lipat: 'Lipat di garis cermin',
    buka: 'Buka lipatan',
    labelSiku: 'siku dengan garis cermin',
    labelSamaJauh: 'sama jauh',
    ringkasan: 'Mata di y = {m} cm. Bendera di x = {bx} cm, y = {by} cm.',
  },
  sesudahPeraga: [
    'Bayangan kelereng tidak berada di kaca. Ia berada di belakang cermin, sejauh kelereng di depannya, dan tempatnya tidak berubah saat matamu bergeser. Ani dan Budi menunjuk titik yang sama.',
    'Kenapa di belakang? Mata tidak tahu bahwa cahaya sudah memantul. Ia menelusuri setiap sinar yang masuk lurus ke belakang, seperti di lesson #5. Telusuri dua sinar pantul ke balik cermin, dan keduanya bertemu di satu titik. Satu sinar hanya memberi arah, tidak memberi jarak. Dua sinar memberi titik.',
    'Garis di balik cermin digambar putus-putus, karena di sana tidak ada cahaya. Itu hanya perpanjangan sinar. Hasilnya selalu sama: garis dari benda ke bayangannya tegak lurus cermin, dan keduanya sama jauh dari cermin, seperti kertas yang dilipat di garis cermin.',
    'Satu lagi: bayangan di cermin bukan bayang-bayang di lesson #4.',
  ],
  description: 'Tebak dulu, telusuri sinar ke dua pengamat, lalu tancapkan bendera tepat di bayangan kelereng.',
  latihan: [
    { kind: 'khusus', id: 'diag-titik-pantul', judul: 'Dua Sinar dari Ujung Pensil' },
    {
      kind: 'num-satuan',
      id: 'num-jarak-bayangan',
      judul: 'Kamu dan Bayanganmu',
      prompt: 'Kamu berdiri 1,5 m di depan cermin lemari. Berapa jarak antara kamu dan bayanganmu?',
      placeholder: 'mis. 2,5 m',
      soal: {
        nilai: 3,
        satuan: 'm',
        jebakan: [
          {
            nilai: 1.5,
            miskonsepsi: 'mis.bayangan-di-permukaan',
            pesan: 'Itu jarakmu ke cermin. Bayanganmu tidak di kaca; ia sejauh itu lagi di belakangnya.',
          },
          { nilai: 0.75, miskonsepsi: 'mis.bayangan-di-tengah', pesan: 'Bayangan tidak berada di tengah antara kamu dan cermin. Ia di balik cermin.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-melangkah',
      judul: 'Melangkah Mendekat',
      prompt: 'Dari tempat tadi (1,5 m dari cermin), kamu melangkah 0,5 m mendekati cermin. Berapa jarakmu ke bayanganmu sekarang?',
      placeholder: 'mis. 2,5 m',
      soal: {
        nilai: 2,
        satuan: 'm',
        jebakan: [
          {
            nilai: 2.5,
            miskonsepsi: 'mis.bayangan-diam',
            pesan: 'Kamu mengurangi 0,5 m dari 3,0 m. Tapi bayanganmu juga ikut mendekat 0,5 m ke cermin. Jaraknya berkurang dua kali langkahmu.',
          },
          { nilai: 1, miskonsepsi: 'mis.bayangan-di-permukaan', pesan: 'Itu jarakmu ke cermin sekarang. Tambahkan jarak bayangan di balik cermin.' },
          {
            nilai: 3,
            miskonsepsi: 'mis.bayangan-diam',
            pesan: 'Bayangan tidak diam di tempat saat kamu bergerak; ia selalu sama jauh di belakang cermin seperti kamu di depannya.',
          },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-fokus-kamera',
      judul: 'Memotret Jam Lewat Cermin',
      prompt:
        'Kamu berdiri 1,5 m di depan cermin dan memotret bayangan jam dinding. Jam itu tergantung kira-kira setinggi kepalamu di dinding belakangmu, 2,5 m dari cermin. Kamera HP harus memfokuskan lensanya pada jarak kira-kira…',
      opsi: [
        {
          id: 'satu-lima',
          teks: '1,5 m, karena gambarnya ada di cermin',
          benar: false,
          miskonsepsi: 'mis.bayangan-di-permukaan',
          umpanBalik:
            'Coba sendiri: kalau kamera difokuskan ke debu di kaca cermin, jamnya kabur. Cahaya dari jam menempuh 2,5 m ke cermin lalu 1,5 m ke kamera, dan seolah datang dari bayangan 4,0 m jauhnya.',
        },
        {
          id: 'satu',
          teks: '1,0 m, jarakmu ke jam',
          benar: false,
          umpanBalik: 'Itu jarak kalau kamu berbalik dan memotret jamnya langsung. Lewat cermin, cahayanya menempuh jalan yang lebih panjang.',
        },
        {
          id: 'dua-lima',
          teks: '2,5 m, jarak jam ke cermin',
          benar: false,
          umpanBalik: 'Itu jarak bayangan jam ke cermin. Kameramu masih 1,5 m lagi di depan cermin.',
        },
        { id: 'empat', teks: '4,0 m', benar: true },
      ],
    },
  ],
  explanation:
    'Bayangan sebuah titik di cermin datar berada di balik cermin, pada garis yang tegak lurus cermin, sejauh titik itu di depan cermin. Letaknya sama bagi semua pengamat. Untuk menemukannya, telusuri dua sinar pantul ke belakang dengan garis putus-putus; titik temunya adalah bayangan. Di balik cermin tidak ada cahaya, jadi garisnya putus-putus, bukan penuh.',
  eksperimenRumah: {
    langkah:
      'Sandarkan cermin kecil (cermin bedak) tegak pada kotak di atas meja, di atas selembar kertas. Tancapkan jarum pentul A di potongan kardus, atau tegakkan pensil di gumpalan lilin mainan, 10 cm di depan cermin. Di belakang cermin, tegakkan pensil B yang lebih tinggi dari cermin, sehingga ujungnya menyembul di atas cermin. Sebelum mencoba, tebak: B akan berhenti menempel di cermin, sekitar 5 cm di belakang, sekitar 10 cm di belakang, atau tergantung posisi kepala? Gerakkan kepalamu ke kiri dan ke kanan, lalu geser B sampai ujung B dan bayangan A tidak lagi saling menjauh. Ukur jarak A ke cermin dan B ke cermin; selisih 1 cm atau kurang berarti cocok. Selisih lebih besar? Pastikan B tidak bergeser terhadap bayangan A saat kepalamu bergerak jauh ke samping. Ingat juga: cermin kaca memantul di lapisan perak di belakang kacanya, beberapa milimeter dari permukaan depan.',
    keselamatan:
      'Ujung jarum pentul tajam: tancapkan dengan ditekan pelan ke kardus, simpan kembali sesudahnya. Jangan memakai cermin yang retak atau tepinya tajam.',
  },
} as const satisfies KontenLesson

export const diagO13 = {
  prompt:
    'Ujung pensil P berada 20 cm di depan cermin. Pilih dua titik di cermin tempat sinar dari P memantul (mesin menggambar pantulannya). Lalu tentukan jenis garis untuk perpanjangan di balik cermin, dan pilih letak bayangan P.',
  judulSvg: 'Cermin tampak atas, ujung pensil P 20 cm di depannya, lima penanda titik kena, dan empat calon letak bayangan',
  sinar: 'Sinar',
  titikKena: 'Titik kena',
  jenisGaris: 'Perpanjangan',
  garis: { penuh: 'penuh', putus: 'putus-putus', tanpa: 'tidak digambar' },
  wilayah: 'Letak bayangan P',
  namaWilayah: { permukaan: 'di kaca', 'belakang-10': '10 cm di belakang', 'belakang-20': '20 cm di belakang', 'belakang-40': '40 cm di belakang' },
  periksa: 'Periksa',
  tepat: 'Tepat! Kedua perpanjangan putus-putus bertemu 20 cm di belakang cermin.',
  spek: {
    kind: 'titik-pantul',
    kosakataTertutup: ['sinar-benda→cermin', 'sinar-pantul', 'perpanjangan-maya'],
    dimensiDinilai: ['jumlah', 'jenis-garis', 'perpotongan'],
    benda: { x: 20, y: 0 },
    cermin: { bawah: -25, atas: 25 },
    penanda: [-20, -10, 0, 10, 20],
    wilayah: [
      { id: 'permukaan', x: 0, y: 0 },
      { id: 'belakang-10', x: -10, y: 0 },
      { id: 'belakang-20', x: -20, y: 0 },
      { id: 'belakang-40', x: -40, y: 0 },
    ],
    kunci: 'belakang-20',
    pesan: {
      'kurang-sinar':
        'Satu sinar memberi arah ke bayangan, tapi tidak memberi jaraknya. Bayangan bisa di mana saja sepanjang garis itu. Tambahkan sinar kedua.',
      'sinar-kembar': 'Dua sinar lewat titik kena yang sama berimpit, jadi tidak membentuk titik potong. Pilih titik kena lain.',
      'garis-belum': 'Tentukan dulu jenis garis untuk kedua perpanjangan.',
      'garis-penuh':
        'Garis penuh berarti cahaya benar-benar lewat di sana. Di balik cermin tidak ada cahaya; itu hanya arah yang ditelusuri mata. Pakai putus-putus.',
      'perpanjangan-hilang': 'Sinar pantul menyebar dan tidak pernah bertemu di depan cermin. Telusuri baliknya dengan garis putus-putus.',
      'wilayah-belum': 'Pilih letak bayangan P.',
    },
    miskonsepsi: { 'kurang-sinar': 'mis.satu-sinar-cukup', 'garis-penuh': 'mis.cahaya-di-belakang-cermin' },
    pesanWilayah: {
      permukaan: 'Perpanjanganmu tidak berhenti di kaca. Lihat di mana keduanya benar-benar bertemu.',
      'belakang-10': 'Bayangan sama jauh di belakang cermin seperti P di depannya. P berjarak 20 cm.',
      'belakang-40': 'Bayangan sama jauh di belakang cermin seperti P di depannya. P berjarak 20 cm.',
    },
    miskonsepsiWilayah: { permukaan: 'mis.bayangan-di-permukaan' },
  },
} as const satisfies { readonly spek: SpekTitikPantul } & Readonly<Record<string, unknown>>
