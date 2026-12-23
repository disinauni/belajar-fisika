import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O16 ⊕ O17 (lesson #32, Unit 5): cermin lengkung, titik fokus, dan
 * sinar istimewa yang dipantulkan, sebagai soal TRANSFER dari lensa.
 * Rezim HM. mis.hanya-tiga-sinar ditanam, penawar fis.O35.pred-tutup-
 * separuh (#25); kipas sinar selalu tampil sebelum palet.
 */
export const spekO16Cekung = {
  elemen: 'cermin-cekung',
  f: 10,
  jarakBenda: 30,
  tinggiBenda: 5,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis'],
  miskonsepsiYangDitanam: ['mis.hanya-tiga-sinar'],
  penawar: 'fis.O35.pred-tutup-separuh',
} as const satisfies SpekDiagram

export const lessonO16 = {
  node: 'opt.O16',
  title: 'Cermin Lengkung',
  judulLatihan: 'Latihan: Sinar Istimewa Cermin Cekung',
  pengait: 'Sendok makan punya dua sisi yang mengilap. Wajahmu di sisi dalam dan di sisi luar tidak tampak sama.',
  peraga: {
    label: 'Peraga: Berkas Sejajar ke Cermin Cekung',
    pemicu: 'Di #28, lensa cekung menyebarkan berkas sejajar. Berkas sejajar yang mengenai cermin cekung akan…',
    opsiTebakan: [
      { id: 'menyebar', teks: 'menyebar juga, seperti lensa cekung' },
      { id: 'kumpul-depan', teks: 'berkumpul di satu titik di depan cermin' },
      { id: 'kumpul-belakang', teks: 'berkumpul di satu titik di belakang cermin' },
      { id: 'sejajar', teks: 'memantul balik tetap sejajar, seperti cermin datar' },
    ],
    umpanBalikTebakan: {
      menyebar: 'Kata yang sama memang menggoda. Tapi cermin memantulkan, tidak membiaskan; lihat ke mana sinar-sinar pantul itu pergi.',
      'kumpul-depan': 'Ya. Kebalikan lensa cekung. Lihat di mana titik itu berada terhadap C.',
      'kumpul-belakang': 'Cahaya tidak menembus cermin; semuanya berbalik ke kiri. Titik kumpulnya pasti di sisi datangnya cahaya.',
      sejajar: 'Di setiap titik, cermin lengkung menghadap sedikit ke arah lain, jadi normalnya berbeda-beda. Sinar sejajar tidak lagi dipantulkan sejajar.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata berkasnya berkumpul di depan cermin',
    labelGambar: 'Cermin cekung, sumbu, titik C dan F, serta sinar',
    labelR: 'Jari-jari kelengkungan R',
    labelC: 'C',
    labelF: 'F',
    penggaris: 'R = {R} cm, f = {f} cm',
    normalKeC: 'Garis normal di titik mana pun menuju C: ia jari-jari lingkaran cermin.',
    tahap2: 'Sekarang taruh lilin di depan cermin. Geser lilin: apakah F ikut bergeser?',
    labelLilin: 'Posisi lilin',
    lilinDekat: 'dekat',
    lilinJauh: 'jauh',
    labelPilihSinar: 'Pilih satu sinar dari ujung nyala (titik kenanya di cermin)',
    tantangan: 'Cari sinar yang arah pantulnya bisa kamu ramalkan tanpa menghitung.',
    sinarBiasa: 'Sinar biasa: arah pantulnya mengikuti hukum pemantulan, tetapi perlu dihitung.',
    namaSinar: {
      sejajar: 'sejajar sumbu → dipantulkan lewat F',
      fokus: 'lewat F → dipantulkan sejajar',
      pusat: 'lewat C → dipantulkan balik pada dirinya',
      puncak: 'ke puncak cermin → dipantulkan simetris terhadap sumbu (bonus)',
    },
    ditemukan: 'Sinar istimewa ditemukan:',
    lilinDicoba: 'Posisi lilin yang sudah dicoba:',
    ringkasan: {
      R: 'R',
      terpilih: 'Sinar terpilih:',
    },
    khusus: {
      'diag-cekung': {
        prompt: 'Cermin cekung f = 10 cm. Benda (panah) 30 cm di depan cermin. Pasang dua sinar istimewa dari ujung panah.',
        umpanBalik: {
          'mis.sinar-C-tak-dipantulkan': 'Cermin tidak meneruskan cahaya. Sinar lewat C mengenai cermin tegak lurus, jadi ia dipantulkan kembali pada jalurnya sendiri.',
          'mis.cekung-cermin-seperti-lensa': 'Itu aturan cermin cembung. Cermin cekung memantulkan sinar sejajar lewat F di depannya.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Cermin cekung mengumpulkan berkas sejajar ke satu titik di depannya: titik fokus F. Lensa cekung (kaca di udara) justru menyebarkan. Kata yang sama, kerja yang berlawanan. Yang menentukan bukan kata "cekung", melainkan apa yang terjadi pada cahaya. F selalu di tengah antara cermin dan pusat kelengkungan C, yaitu pusat lingkaran yang potongannya menjadi cermin: f = R/2. Seperti pada lensa, F milik cermin; menggeser lilin tidak menggesernya.',
    'Sinar istimewanya juga mirip: sejajar sumbu dipantulkan lewat F, lewat F dipantulkan sejajar. Yang ketiga baru: sinar lewat C mengenai cermin tegak lurus, persis sepanjang garis normal, jadi ia dipantulkan balik pada jalurnya sendiri. Ia tidak menembus. Dan ingat #25: tiga sinar ini dipilih karena mudah, bukan karena hanya mereka yang ada.',
  ],
  description: 'Tebak dulu, ubah jari-jari cermin, lalu taruh lilin dan cari sinar-sinar yang pantulannya bisa diramalkan.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-pantul',
      judul: 'Masuk dan Keluar',
      prompt: 'Cocokkan sinar yang datang ke cermin cekung dengan arah pantulnya.',
      golongan: [
        { id: 'lewat-F', teks: 'dipantulkan lewat F' },
        { id: 'sejajar', teks: 'dipantulkan sejajar sumbu' },
        { id: 'balik', teks: 'dipantulkan balik pada dirinya' },
        { id: 'menembus', teks: 'menembus lurus' },
        { id: 'seolah-F', teks: 'menyebar seolah dari F di belakang cermin' },
      ],
      butir: [
        {
          id: 'datang-sejajar',
          teks: 'datang sejajar sumbu',
          kunci: 'lewat-F',
          umpanBalik: {
            'seolah-F': 'Itu kerja lensa cekung, dan juga cermin cembung (#33). Cermin cekung mengumpulkan.',
            menembus: 'Cermin tidak meneruskan cahaya; setiap sinar dipantulkan kembali ke sisi datangnya.',
          },
        },
        {
          id: 'datang-F',
          teks: 'datang lewat F',
          kunci: 'sejajar',
          umpanBalik: {
            'seolah-F': 'Itu kerja lensa cekung, dan juga cermin cembung (#33). Cermin cekung mengumpulkan.',
            menembus: 'Cermin tidak meneruskan cahaya; setiap sinar dipantulkan kembali ke sisi datangnya.',
          },
        },
        {
          id: 'datang-C',
          teks: 'datang lewat C',
          kunci: 'balik',
          umpanBalik: {
            menembus: 'Cermin tidak meneruskan cahaya. Sinar lewat C mengenai cermin tegak lurus, jadi ia dipantulkan kembali pada jalurnya sendiri.',
            'seolah-F': 'Itu kerja lensa cekung, dan juga cermin cembung (#33). Cermin cekung mengumpulkan.',
          },
        },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-f-dari-R',
      judul: 'Fokus Tutup Panci',
      prompt: 'Sisi dalam tutup panci yang mengilap adalah cermin cekung dengan jari-jari kelengkungan 40 cm. Seberapa jauh titik fokusnya dari cermin?',
      soal: {
        nilai: 20,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 40, toleransiRelatif: 0.001, miskonsepsi: 'mis.f-sama-dengan-R', pesan: 'Itu jarak ke C. Titik fokus ada di tengah antara cermin dan C.' },
          { nilai: 80, toleransiRelatif: 0.001, miskonsepsi: 'mis.f-dua-kali-R', pesan: 'Kebalikannya: F lebih dekat ke cermin daripada C, bukan lebih jauh.' },
        ],
      },
    },
    { kind: 'khusus', id: 'diag-cekung', judul: 'Diagram Sinar Cermin Cekung' },
    {
      kind: 'pg',
      id: 'pg-sisi-luar',
      judul: 'Sisi Luar Sendok',
      prompt: 'Berkas sejajar mengenai sisi luar sendok (cermin cembung). Berkas pantulnya…',
      opsi: [
        {
          id: 'kumpul',
          teks: 'berkumpul di satu titik di depan sendok',
          benar: false,
          miskonsepsi: 'mis.cembung-mengumpulkan',
          umpanBalik: 'Itu sisi dalam. Sisi luar melengkung ke arah sebaliknya, jadi normalnya menyebar dan berkas pantulnya ikut menyebar.',
        },
        { id: 'sebar', teks: 'menyebar, seolah berasal dari satu titik di balik sendok', benar: true },
        {
          id: 'sejajar',
          teks: 'dipantulkan tetap sejajar',
          benar: false,
          miskonsepsi: 'mis.cermin-lengkung-seperti-datar',
          umpanBalik: 'Di setiap titik, cermin lengkung menghadap sedikit ke arah lain, jadi normalnya berbeda-beda. Sinar sejajar tidak lagi dipantulkan sejajar.',
        },
        {
          id: 'tembus',
          teks: 'menembus sendok',
          benar: false,
          miskonsepsi: 'mis.cermin-meneruskan',
          umpanBalik: 'Sendok logam tidak meneruskan cahaya; semua yang tidak diserap dipantulkan kembali ke sisi datangnya.',
        },
      ],
    },
  ],
  explanation:
    'Cermin cekung mengumpulkan berkas sejajar di F, setengah jalan antara cermin dan C: f = R/2. Tiga sinar istimewanya: sejajar sumbu → lewat F; lewat F → sejajar; lewat C → balik pada dirinya, karena garis lewat C adalah normal cermin. Cermin cembung kebalikannya: berkas sejajar menyebar seolah dari F di balik cermin.',
  eksperimenRumah: {
    langkah:
      'Ambil sendok makan logam yang mengilap (sendok sayur lebih baik). Tebak dulu: wajahmu di sisi dalam sendok, sejauh lengan, tegak atau terbalik? Lihat. Ulangi untuk sisi luar. Lalu dekatkan sisi dalam pelan-pelan ke mata, sampai bayangan tiba-tiba menjadi kabur lalu tegak dan besar. Perkirakan jarak sendok saat bayangan berubah; untuk sendok biasa wajarnya 1–6 cm, karena jari-jari lengkungnya hanya beberapa cm.',
    keselamatan: 'Jangan mendekatkan ujung sendok ke bola mata. Jangan memakai sendok untuk memantulkan sinar matahari ke mata siapa pun.',
  },
} as const satisfies KontenLesson
