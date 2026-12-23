import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O38′ (lesson #26, dimajukan sebelum persamaan lensa): kekuatan
 * lensa P = 1/f, dioptri, resep kacamata. Jembatan resiprokal lewat tabel
 * (mat.N16). Naskah: 07-naskah-unit-3-5.md §3 #26.
 */
export const lessonO38 = {
  node: 'opt.O38',
  title: 'Angka di Resep Kacamata',
  judulLatihan: 'Latihan: Dioptri',
  pengait: 'Resep kacamata menulis angka seperti −1,75 atau +2,50, bukan sentimeter. Angka itu sebenarnya mengukur apa?',
  peraga: {
    label: 'Peraga: Tumpukan Lensa',
    pemicu: 'Dua lensa A ditempelkan. Berkas sejajar sekarang mengumpul di…',
    opsiTebakan: [
      { id: '100', teks: '100 cm, panjang fokusnya dijumlahkan' },
      { id: '50', teks: '50 cm, sama saja' },
      { id: '25', teks: '25 cm' },
      { id: '12.5', teks: '12,5 cm, empat kali lebih kuat' },
    ],
    umpanBalikTebakan: {
      '100': 'Menjumlahkan panjang fokus terdengar wajar, tapi dua lensa mengumpul lebih kuat dari satu, jadi titik kumpulnya justru mendekat: 25 cm.',
      '50': 'Lensa kedua ikut membelokkan sinar yang sudah dibelokkan lensa pertama. Hasilnya lebih kuat, dan titik kumpul mendekat ke 25 cm.',
      '25': 'Tepat. Dua kali lebih kuat, titik kumpul dua kali lebih dekat.',
      '12.5': 'Dua lensa memang lebih kuat, tapi dua kali, bukan empat kali. Titik kumpul pindah ke 25 cm.',
    },
    labelRak: 'Rak lensa',
    labelDudukan: 'Dudukan',
    kosong: 'kosong',
    tambah: 'Pasang lensa',
    lepas: 'Lepas lensa',
    ajakanDua: 'Pasang dua lensa A di dudukan.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata titik kumpulnya mendekat ke 25 cm',
    tantangan: 'Tantangan: buat berkas keluar tetap sejajar seolah tidak ada lensa, padahal dudukannya berisi lensa.',
    tantanganTercapai: 'Berhasil: berkas keluar sejajar, seperti lewat kaca jendela.',
    kolomSusunan: 'Susunan',
    kolomF: 'f (m)',
    kolomP: '1/f (per meter)',
    sejajar: 'sejajar',
    takHingga: '∞',
    labelKumpul: 'titik kumpul',
    labelSemu: 'seolah dari sini',
    judulGambar: 'Berkas sejajar melewati lensa-lensa di dudukan',
    susunanBerbeda: 'Susunan berbeda dicoba:',
    ringkasan: {
      isi: 'Dudukan berisi',
      kumpul: 'Berkas mengumpul di',
      sebar: 'Berkas keluar menyebar.',
      lurus: 'Berkas keluar sejajar.',
    },
  },
  sesudahPeraga: [
    'Panjang fokus tidak dijumlahkan. Yang dijumlahkan adalah kebalikannya: 1 dibagi f, dengan f dalam meter. Satu lensa A: 1/0,5 m = 2. Dua lensa A: 2 + 2 = 4, dan 1/4 = 0,25 m. Inilah yang ditulis di resep: kekuatan lensa, P = 1/f, dengan satuan dioptri (D), yaitu "per meter". Lensa A berkekuatan +2 D. Lensa makin kuat, fokusnya makin dekat; fokus dua kali lebih dekat berarti dua kali lebih kuat. Itulah "berbanding terbalik".',
    'Lensa cekung punya P negatif: lensa B = −2 D, sehingga A + B = 0 D, seperti kaca jendela. Hati-hati: "plus" dan "minus" di resep bukan "memperbesar" dan "memperkecil". Plus berarti mengumpulkan, minus berarti menyebarkan. Satu jebakan lagi: f wajib dalam meter. Lensa ber-f 50 cm bukan 1/50 D, melainkan 1/0,5 = 2 D.',
  ],
  description: 'Tebak dulu, tumpuk lensa di dudukan, lalu baca tabel f dan 1/f.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-f-ke-p',
      judul: 'Dari f ke P',
      prompt: 'Sebuah lup memfokuskan berkas sejajar 40 cm di belakangnya. Berapa kekuatannya, dalam dioptri?',
      placeholder: 'mis. 1,5 D',
      soal: {
        nilai: 2.5,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 0.025, miskonsepsi: 'mis.P-dengan-cm', pesan: 'Kamu memakai f dalam cm. Dioptri berarti per meter: 40 cm = 0,40 m.' },
          { nilai: 40, miskonsepsi: 'mis.P-sama-dengan-f', pesan: 'Itu panjang fokusnya. Kekuatan adalah kebalikannya: 1 dibagi f.' },
          { nilai: 0.4, miskonsepsi: 'mis.P-sama-dengan-f', pesan: 'Itu panjang fokusnya. Kekuatan adalah kebalikannya: 1 dibagi f.' },
        ],
        pesanKode: { 'beda-besaran': 'Satuanmu panjang. Kekuatan lensa diukur dalam per-meter (D).' },
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-resep-ke-f',
      judul: 'Dari Resep ke f',
      prompt: 'Resep kacamata: −2,50 D. Berapa panjang fokus lensanya? Sertakan tandanya.',
      soal: {
        nilai: -0.4,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 0.4, miskonsepsi: 'mis.tanda-f-cekung', pesan: 'Besarnya benar. Minus berarti lensa menyebarkan, dan f-nya juga negatif.' },
          { nilai: -2.5, miskonsepsi: 'mis.P-sama-dengan-f', pesan: '−2,50 adalah P, bukan f. Balik dulu.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-gabungan',
      judul: 'Lensa Bersentuhan',
      prompt: 'Lensa +3,00 D ditempelkan dengan lensa −1,00 D. Berapa kekuatan gabungannya?',
      placeholder: 'mis. 1,5 D',
      soal: {
        nilai: 2,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: -3, miskonsepsi: 'mis.P-dikalikan', pesan: 'Kekuatan lensa yang bersentuhan dijumlahkan, seperti A + A di peraga.' },
          { nilai: 4, miskonsepsi: 'mis.tanda-diabaikan', pesan: 'Lensa minus mengurangi kekuatan. Jumlahkan dengan tandanya.' },
        ],
        pesanKode: { 'beda-besaran': 'Itu panjang fokus gabungannya (benar!). Soal menanyakan kekuatannya dalam D.' },
      },
    },
    {
      kind: 'pg',
      id: 'pg-satuan-d',
      judul: 'Satuan D',
      prompt: 'Resep menulis −1,75 D. Satuan D itu sama dengan…',
      opsi: [
        {
          id: 'meter',
          teks: 'meter',
          benar: false,
          miskonsepsi: 'mis.dioptri-satuan-panjang',
          umpanBalik: 'D = 1/f, jadi satuannya 1 dibagi meter. Makin besar angka D, makin pendek f.',
        },
        {
          id: 'sentimeter',
          teks: 'sentimeter',
          benar: false,
          miskonsepsi: 'mis.dioptri-satuan-panjang',
          umpanBalik: 'D = 1/f, jadi satuannya 1 dibagi meter. Makin besar angka D, makin pendek f.',
        },
        { id: 'per-meter', teks: 'per meter (1/m)', benar: true },
        {
          id: 'derajat',
          teks: 'derajat',
          benar: false,
          miskonsepsi: 'mis.dioptri-sudut',
          umpanBalik: 'Derajat untuk sudut. D mengukur seberapa kuat lensa membelokkan, dengan cara 1/f.',
        },
      ],
    },
  ],
  explanation:
    'Kekuatan lensa P = 1/f dengan f dalam meter, satuannya dioptri (D = 1/m). Lensa cembung positif, lensa cekung negatif. Lensa yang bersentuhan dijumlahkan kekuatannya, bukan panjang fokusnya: +3 D dan −1 D menjadi +2 D, yaitu f = 0,5 m. Fokus dua kali lebih dekat berarti dua kali lebih kuat.',
  eksperimenRumah: {
    langkah:
      'Cari kacamata atau resep kacamata siapa pun di rumah (atau kacamata baca +1,5 / +2,0 / +2,5 dari warung). Baca angka resepnya. Untuk kacamata plus (baca), ukur f-nya seperti di lesson titik fokus: fokuskan bayangan jendela yang jauh ke kertas. Bandingkan 1/f (dalam meter) dengan angka resep; wajarnya berselisih tidak lebih dari 25%. Untuk kacamata minus: apakah bayangan jendela bisa difokuskan? (Seharusnya tidak, karena lensanya menyebarkan.)',
    keselamatan:
      'Jangan arahkan kacamata ke matahari. Jangan mencoba kacamata orang lain lebih dari beberapa detik (bisa pusing). Pegang di tepinya supaya lensa tidak tergores.',
  },
} as const satisfies KontenLesson
