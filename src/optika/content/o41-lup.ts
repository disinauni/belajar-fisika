import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O41 (lesson #31, Unit 5): kaca pembesar & perbesaran, JALUR A saja
 * (mata santai, benda di F, M = titik dekat / f). Rezim HM. Radian
 * (T02/T03) dihindari: "ukuran tampak" = tinggi ÷ jarak (F21).
 */
/** #31 L4: lup f = 8 cm, huruf 6 cm → x′ = −24 cm, m = +4 (maya, tegak, diperbesar). */
export const spekO41Lup = {
  elemen: 'lensa-cembung',
  f: 8,
  jarakBenda: 6,
  tinggiBenda: 2,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah', 'sifat'],
  pilihanWilayah: ['sisi-benda-maya', 'di-luar-2F', 'di-2F', 'antara-F-2F', 'tak-hingga'],
} as const satisfies SpekDiagram

export const lessonO41 = {
  node: 'opt.O41',
  title: 'Kaca Pembesar',
  judulLatihan: 'Latihan: Berapa Kali Lebih Besar?',
  pengait: 'Nenek dan cucunya bergantian memakai kaca pembesar yang sama untuk membaca tulisan kecil di bungkus obat.',
  peraga: {
    label: 'Peraga: Satu Lup, Tiga Pasang Mata',
    pemicu: 'Dengan lup yang sama, siapa yang merasa huruf paling diperbesar, dibandingkan cara terbaiknya melihat tanpa lup?',
    opsiTebakan: [
      { id: 'sama', teks: 'sama saja; perbesaran adalah sifat lup' },
      { id: 'adik', teks: 'adik, karena matanya paling tajam' },
      { id: 'nenek', teks: 'nenek' },
      { id: 'tidak-seorang', teks: 'tidak seorang pun; lup hanya membuat huruf tampak lebih dekat' },
    ],
    umpanBalikTebakan: {
      sama: 'Angka di gagang lup memang satu. Tetapi perbesaran adalah perbandingan dengan cara terbaik tanpa lup, dan itu berbeda untuk tiap mata.',
      adik: 'Adik memang sudah bisa mendekatkan huruf sampai 10 cm tanpa lup. Justru karena itu lup tidak banyak menambah untuknya.',
      nenek: 'Ya. Tanpa lup, nenek harus memegang huruf sejauh 50 cm. Lup membuat semua orang melihat huruf sama besar, jadi yang paling jauh tertinggal paling banyak terbantu.',
      'tidak-seorang': 'Huruf memang tampak di tempat lain, tetapi juga mengisi pandangan lebih banyak. Ukur ukuran tampaknya di batang.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata nenek yang paling terbantu',
    labelPengamat: 'Siapa yang melihat? (tanpa lup, huruf di titik dekatnya)',
    pengamat: {
      adik: 'adik (titik dekat 10 cm)',
      dewasa: 'dewasa (titik dekat 25 cm)',
      nenek: 'nenek (titik dekat 50 cm)',
    },
    namaPendek: { adik: 'adik', dewasa: 'dewasa', nenek: 'nenek' },
    labelGambarTanpa: 'Mata dan huruf 2 mm di titik dekat: kerucut ukuran tampak',
    labelGambarLup: 'Lup +20 D (f = 5 cm), huruf, dan mata santai di belakang lup',
    labelTampak: 'Yang terlihat',
    labelHuruf: 'huruf 2 mm',
    labelF: 'F',
    labelPosisi: 'Huruf di depan lup',
    tahap2: 'Lup +20 D (f = 5 cm) dipasang. Mata santai: otot tidak bekerja.',
    tantangan: 'Geser huruf sampai tajam bagi mata yang santai.',
    sejajar: 'Sinar keluar sejajar: mata santai melihatnya tajam, bayangan maya "di tak hingga".',
    belumSejajar: 'Sinar keluar belum sejajar: mata santai melihatnya kabur.',
    judulUkuran: 'Ukuran tampak (tinggi ÷ jarak)',
    tanpaLup: 'tanpa lup',
    denganLup: 'dengan lup',
    perbesaran: 'perbesaran',
    dicobaSemua: 'Bandingkan ketiganya dulu.',
    ringkasan: {
      ukuran: 'Ukuran tampak',
      tajam: 'Tajam.',
      kabur: 'Kabur.',
    },
    khusus: {
      'diag-lup': {
        prompt: 'Lup f = 8 cm. Huruf 6 cm di kiri lup. Pasang dua sinar istimewa, tandai perpanjangan bila perlu, lalu pilih letak dan sifat bayangan.',
        umpanBalik: {
          'perpanjangan-hilang': 'Sinar-sinar di kanan lensa menyebar dan tidak pernah bertemu. Telusuri baliknya dengan garis putus-putus; titik temu perpanjangannya adalah bayangan maya.',
          'sifat-salah.jenis': 'Tidak ada layar yang bisa menangkap bayangan ini; sinar menyebar keluar dari lup. Mata melihatnya dengan menatap lewat lup.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Lup tidak membuat huruf lebih besar; huruf tetap 2 mm. Yang membesar adalah ukuran tampak: seberapa banyak huruf mengisi pandanganmu, yaitu tinggi dibagi jarak ke mata. Tanpa lup, cara terbaik adalah mendekatkan huruf sampai titik dekatmu. Dengan lup, huruf boleh jauh lebih dekat, tepat di titik fokus, dan mata yang santai tetap melihatnya tajam karena sinarnya keluar sejajar. Ukuran tampaknya menjadi tinggi dibagi f.',
    'Perbesarannya: titik dekat dibagi f. Buku memakai titik dekat 25 cm, jadi M = 25 cm / f. Angka 25 cm hanya kesepakatan untuk mata dewasa rata-rata, bukan konstanta alam. Dengan lup yang sama, nenek mendapat 10 kali, adik hanya 2 kali. Buku lain menulis M = 25/f + 1, untuk mata yang berakomodasi penuh. Keduanya benar untuk keadaan mata yang berbeda; di sini kita memakai yang pertama.',
  ],
  description: 'Tebak dulu, bandingkan tiga pasang mata tanpa lup, lalu pasang lup dan geser hurufnya sampai tajam bagi mata santai.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-lup-dioptri',
      judul: 'Perbesaran dari Dioptri',
      prompt: 'Sebuah lup tertulis +10 D. Berapa perbesarannya untuk mata santai, memakai titik dekat baku 25 cm?',
      soal: {
        nilai: 2.5,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 250, toleransiRelatif: 0.001, miskonsepsi: 'mis.satuan-campur', pesan: 'Kamu membagi 25 (cm) dengan 0,1 (m). Samakan satuannya dulu: 25 cm ÷ 10 cm.' },
          { nilai: 0.4, toleransiRelatif: 0.001, miskonsepsi: 'mis.rasio-terbalik', pesan: 'Terbalik. Lup yang lebih kuat (f kecil) memperbesar lebih banyak, jadi f ada di penyebut.' },
          { nilai: 3.5, toleransiRelatif: 0.001, miskonsepsi: 'mis.dua-rumus-ditebak', pesan: 'Itu rumus untuk mata yang berakomodasi penuh. Soal ini meminta mata santai: 25 cm / f.' },
          { nilai: 10, toleransiRelatif: 0.001, miskonsepsi: 'mis.dioptri-bukan-perbesaran', pesan: 'Itu kekuatannya dalam dioptri, belum perbesaran.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-lup-pribadi',
      judul: 'Perbesaran Pribadi',
      prompt: 'Titik dekat seseorang 40 cm. Ia memakai lup f = 4 cm dengan mata santai. Berapa kali huruf tampak lebih besar baginya, dibandingkan cara terbaiknya tanpa lup?',
      soal: {
        nilai: 10,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 6.25, toleransiRelatif: 0.001, miskonsepsi: 'mis.25-konstanta-universal', pesan: '25 cm adalah titik dekat rata-rata, bukan milik orang ini. Pakai titik dekatnya sendiri, 40 cm.' },
          { nilai: 0.1, toleransiRelatif: 0.001, miskonsepsi: 'mis.rasio-terbalik', pesan: 'Terbalik. Lup yang lebih kuat (f kecil) memperbesar lebih banyak, jadi f ada di penyebut.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-dua-rumus',
      judul: 'Dua Rumus di Dua Buku',
      prompt: 'Buku A menulis M = 25/f, buku B menulis M = 25/f + 1 (f dalam cm). Mana yang benar?',
      opsi: [
        { id: 'keduanya', teks: 'keduanya, untuk keadaan mata berbeda: A untuk mata santai (bayangan sangat jauh), B untuk mata yang berakomodasi penuh (bayangan di 25 cm)', benar: true },
        {
          id: 'a-saja',
          teks: 'A benar, B salah cetak',
          benar: false,
          miskonsepsi: 'mis.satu-rumus-benar',
          umpanBalik: 'Keduanya muncul dari keadaan mata yang berbeda. Yang perlu ditanya selalu: matanya santai atau sedang menajamkan sekuat-kuatnya?',
        },
        {
          id: 'b-saja',
          teks: 'B benar, A versi lama',
          benar: false,
          miskonsepsi: 'mis.satu-rumus-benar',
          umpanBalik: 'Keduanya muncul dari keadaan mata yang berbeda. Yang perlu ditanya selalu: matanya santai atau sedang menajamkan sekuat-kuatnya?',
        },
        {
          id: 'lebih-besar',
          teks: 'pakai yang hasilnya lebih besar',
          benar: false,
          miskonsepsi: 'mis.dua-rumus-ditebak',
          umpanBalik: 'Rumus tidak dipilih dari hasilnya, tetapi dari keadaannya.',
        },
      ],
    },
    { kind: 'khusus', id: 'diag-lup', judul: 'Lup dari Samping' },
  ],
  explanation:
    'Ukuran tampak adalah tinggi dibagi jarak ke mata. Tanpa lup, yang terbaik adalah h/titik dekat. Dengan huruf di titik fokus lup, mata santai melihat h/f. Perbandingannya (h/f) ÷ (h/titik dekat) = titik dekat ÷ f; h tercoret. Untuk titik dekat baku 25 cm: M = 25 cm / f.',
  eksperimenRumah: {
    langkah:
      'Lup tetes air: letakkan plastik bening (mika atau kantong plastik) di atas layar HP yang menampilkan warna putih atau di atas koran, teteskan sedikit air di plastik, lalu lihat dari dekat. Titik-titik kecil merah, hijau, dan biru penyusun layar akan tampak. Kalau punya lup dan dua penggaris: lihat satu penggaris lewat lup (huruf di titik fokus, mata santai) dan penggaris kedua dengan mata yang lain di titik dekatmu. Hitung berapa mm penggaris telanjang yang "tertutup" oleh 1 mm penggaris yang diperbesar. Bandingkan dengan titik dekatmu (#29) dibagi f lup; selisih sampai ±30 % wajar.',
    keselamatan: 'Jangan arahkan lup ke matahari dan jangan meninggalkannya di bawah sinar matahari (bisa membakar). Air sedikit saja di atas plastik, bukan langsung di HP, lalu keringkan.',
  },
} as const satisfies KontenLesson
