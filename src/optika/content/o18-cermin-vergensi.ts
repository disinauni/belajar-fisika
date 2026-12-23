import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O18 ⊕ O20 ⊕ O21 ⊕ O22 (lesson #33, Unit 5): cermin cekung dan
 * cembung dalam bentuk vergensi yang sama (P = 2/R), spion. Turunan
 * persamaan cermin lewat segitiga sebangun dibuang (naskah).
 */
export const spekO18Cembung = {
  elemen: 'cermin-cembung',
  f: -15,
  jarakBenda: 30,
  tinggiBenda: 6,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah', 'sifat'],
  pilihanWilayah: ['di-balik-cermin-dalam-f', 'di-balik-cermin', 'antara-F-dan-C', 'di-luar-C'],
} as const satisfies SpekDiagram

export const lessonO18 = {
  node: 'opt.O18',
  title: 'Cermin Cekung dan Cembung',
  judulLatihan: 'Latihan: Persamaan Vergensi untuk Cermin',
  pengait: 'Spion motor memperlihatkan hampir seluruh jalan di belakangmu dalam cermin selebar telapak tangan.',
  peraga: {
    label: 'Peraga: Spion dan Lampu Motor',
    pemicu: 'Di spion cembung, mobil 6 m di belakangmu tampak kecil. Bayangan mobil itu sebenarnya berada…',
    opsiTebakan: [
      { id: 'jauh', teks: 'jauh di balik cermin, lebih jauh dari 6 m, karena tampak kecil' },
      { id: 'permukaan', teks: 'tepat di permukaan cermin' },
      { id: 'dekat', teks: 'di balik cermin, dekat sekali: kurang dari satu lengan dari cermin' },
      { id: 'depan', teks: 'di depan cermin, di antara cermin dan matamu' },
    ],
    umpanBalikTebakan: {
      jauh: 'Otak memang membaca "kecil" sebagai "jauh". Tapi coba telusuri perpanjangan sinar pantulnya: di mana mereka bertemu?',
      permukaan: 'Seperti di cermin datar (#12), bayangan ada di balik permukaan, bukan di permukaannya. Lihat titik temu perpanjangannya.',
      dekat: 'Ya. Bayangannya jauh lebih dekat daripada di cermin datar, dan juga jauh lebih kecil.',
      depan: 'Untuk itu sinar pantul harus benar-benar bertemu di depan cermin. Sinar dari cermin cembung selalu menyebar.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata bayangannya dekat sekali di balik cermin',
    labelGambar: 'Cermin, benda di depannya, sinar pantul, dan bayangan',
    labelJarakMobil: 'Jarak mobil dari spion',
    labelPosisiBenda: 'Jarak benda dari cermin',
    labelBalik: 'Balik cermin: sisi cekung (R = 40 cm)',
    skalaDepan: 'depan cermin (skala log)',
    skalaBelakang: 'balik cermin (cm)',
    mobil: 'mobil',
    bayangan: 'bayangan',
    benda: 'benda',
    labelF: 'F',
    labelC: 'C',
    judulVergensi: 'Pengukur vergensi (P = 2/R)',
    barisCermin: 'cermin',
    insetJudul: 'Yang terlihat oleh mata (0,5 m dari cermin)',
    insetSpion: 'spion',
    insetDatar: 'cermin datar',
    tampakSeperti: 'Di spion, mobil tampak seperti berada ±{d} m jauhnya.',
    bayanganDi: 'Bayangan {x} cm di balik cermin, tingginya {m} kali mobil.',
    tidakLewatF: 'Seret mobil sejauh apa pun: bayangannya tak pernah melewati F (60 cm) dan V′ selalu negatif.',
    langkahBalik: 'Sekarang balik cermin ke sisi cekungnya.',
    tantangan: 'Lampu motor: taruh bohlam supaya berkasnya keluar sejajar, lurus jauh ke jalan.',
    tercapai: 'Berkas sejajar: V′ = 0, batang V′ lenyap.',
    langkahBebas: 'Coba juga benda di dalam F (cermin rias), di antara F dan C, dan di luar C.',
    sifat: {
      sejajar: 'tidak ada bayangan: berkas keluar sejajar',
      nyata: 'nyata, terbalik, di depan cermin',
      maya: 'maya, tegak, di balik cermin',
    },
    ringkasan: {
      mobil: 'Mobil',
      benda: 'Benda',
    },
    khusus: {
      'diag-cembung': {
        prompt: 'Cermin cembung f = −15 cm. Benda 30 cm di depannya. Pasang dua sinar, tandai perpanjangan, pilih letak dan sifat bayangan.',
        umpanBalik: {
          'aturan-tak-sah': 'Cocokkan lagi: cermin cembung menyebarkan sinar sejajar seolah dari F di balik cermin, dan sinar menuju C dipantulkan balik pada dirinya.',
          'perpanjangan-hilang': 'Sinar-sinar pantul menyebar dan tidak pernah bertemu di depan cermin. Telusuri baliknya dengan garis putus-putus; titik temu perpanjangannya adalah bayangan maya.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Cermin lengkung memakai persamaan yang sama dengan lensa: V′ = V + P, dengan kekuatan cermin P = 2/R, karena fokusnya di R/2. Cekung: P positif. Cembung: P negatif. Bedanya hanya satu: cahaya berbalik arah. Jadi x′ positif berarti berkas mengumpul di depan cermin: bayangan nyata. x′ negatif berarti berkas seolah datang dari balik cermin: maya.',
    'Pada spion cembung, V negatif ditambah P negatif selalu negatif, jadi bayangannya selalu maya, tegak, diperkecil, dan selalu kurang dari f di balik cermin. Spion memperlihatkan jalan yang lebar dalam cermin kecil. Harganya: mobil tampak kecil, dan otak membaca kecil sebagai jauh. Mobil di spion lebih dekat daripada kelihatannya. Cermin cekung bisa melakukan semuanya: bohlam di F memberi berkas sejajar (lampu motor), benda di dalam F memberi bayangan tegak yang besar (cermin rias).',
  ],
  description: 'Tebak dulu, seret mobil di depan spion, lalu balik cerminnya dan taruh bohlam lampu motor.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-cekung-nyata',
      judul: 'Cermin Cekung, Bayangan Nyata',
      prompt: 'Cermin cekung dengan jari-jari kelengkungan 60 cm. Sebuah benda 50 cm di depannya. Di mana bayangannya? Beri jarak bertanda dari cermin (positif = di depan cermin).',
      soal: {
        nilai: 75,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: -300, toleransiRelatif: 0.01, miskonsepsi: 'mis.f-sama-dengan-R', pesan: 'Kekuatan cermin adalah 2/R, karena fokusnya di tengah, R/2 = 30 cm.' },
          { nilai: -75, toleransiRelatif: 0.02, miskonsepsi: 'mis.tanda-x-cermin', pesan: 'V′ positif: berkas benar-benar mengumpul. Untuk cermin, itu terjadi di depan cermin, dan x′ ditulis positif.' },
          { nilai: 18.75, toleransiRelatif: 0.01, miskonsepsi: 'mis.tanda-V', pesan: 'Tanda V terbalik. Berkas dari benda menyebar, jadi V = 1/(−0,50 m) = −2,0 D.' },
          { nilai: 30, toleransiRelatif: 0.001, miskonsepsi: 'mis.bayangan-selalu-di-F', pesan: 'Itu f. Bayangan jatuh di f hanya untuk benda yang sangat jauh.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-perbesaran-cermin',
      judul: 'Perbesaran',
      prompt: 'Untuk cermin dan benda di soal sebelumnya, berapa perbesarannya, m = V/V′? Apa artinya?',
      soal: {
        nilai: -1.5,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 1.5, toleransiRelatif: 0.02, miskonsepsi: 'mis.tanda-m', pesan: 'Bayangan nyata dari cermin cekung terbalik, jadi m negatif.' },
          { nilai: -0.667, toleransiRelatif: 0.02, miskonsepsi: 'mis.m-terbalik', pesan: 'Itu V′/V. Perbesaran adalah V/V′: −2,0 dibagi +1,33.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-spion',
      judul: 'Spion',
      prompt: 'Spion cembung dengan jari-jari kelengkungan 80 cm. Sebuah motor 5,0 m di belakang (di depan cermin). Di mana bayangannya (jarak bertanda; positif = di depan cermin)?',
      soal: {
        nilai: -37.0,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 43.5, toleransiRelatif: 0.02, miskonsepsi: 'mis.cembung-P-positif', pesan: 'Cermin cembung menyebarkan, jadi P-nya negatif: −2,5 D.' },
          { nilai: 37.0, toleransiRelatif: 0.02, miskonsepsi: 'mis.tanda-x-cermin', pesan: 'V′ negatif: berkas menyebar, seolah dari balik cermin. Maya, x′ negatif.' },
          { nilai: -40, toleransiRelatif: 0.001, miskonsepsi: 'mis.bayangan-selalu-di-F', pesan: 'Itu f. Untuk motor 5 m, bayangannya sedikit lebih dekat ke cermin daripada f.' },
        ],
      },
    },
    { kind: 'khusus', id: 'diag-cembung', judul: 'Diagram Sinar Cermin Cembung' },
  ],
  explanation:
    'Untuk cermin: P = 2/R (cekung positif, cembung negatif), lalu V′ = V + P dan x′ = 1/V′ seperti lensa. x′ positif = nyata di depan cermin; x′ negatif = maya di balik cermin. Cermin cekung R = 60 cm, benda 50 cm: V′ = −2,0 + 3,33 = +1,33 D, x′ = +75 cm, m = −1,5. Spion R = 80 cm, motor 5,0 m: V′ = −0,20 − 2,5 = −2,70 D, x′ = −37,0 cm.',
  eksperimenRumah: {
    langkah:
      'Pakai spion motor atau mobil yang sedang diparkir, atau sisi luar sendok besar, dan sebuah cermin datar. Minta seseorang berdiri lima langkah di belakang. Tebak dulu: di spion ia tampak lebih jauh, sama, atau lebih dekat? Lihat dia di spion, lalu di cermin datar dari tempat yang sama. Bandingkan juga berapa banyak pemandangan di belakang yang terlihat di masing-masing cermin.',
    keselamatan: 'Lakukan hanya saat kendaraan diparkir dan mesin mati, bukan di jalan dan bukan sambil berkendara.',
  },
} as const satisfies KontenLesson
