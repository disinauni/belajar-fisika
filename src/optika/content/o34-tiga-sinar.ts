import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O34 (lesson #24): tiga sinar istimewa lensa, palet tertutup.
 * miskonsepsi_yang_ditanam: mis.hanya-tiga-sinar; penawar: #25 PRED
 * "tutup separuh lensa" (fis.O35.pred-tutup-separuh).
 * Naskah: 07-naskah-unit-3-5.md §3 #24.
 */
export const spekO34Palet = {
  elemen: 'lensa-cembung',
  f: 10,
  jarakBenda: 25,
  tinggiBenda: 4,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis'],
  miskonsepsiYangDitanam: ['mis.hanya-tiga-sinar'],
  penawar: 'fis.O35.pred-tutup-separuh',
} as const satisfies SpekDiagram

export const lessonO34 = {
  node: 'opt.O34',
  title: 'Dari Ribuan Sinar, Tiga yang Bisa Ditebak',
  judulLatihan: 'Latihan: Tiga Sinar Istimewa',
  pengait: 'Ujung nyala lilin memancarkan cahaya ke segala arah. Sebagian mengenai lensa dan berkumpul lagi di belakangnya.',
  peraga: {
    label: 'Peraga: Kipas Sinar',
    pemicu: 'Berapa banyak sinar dari ujung nyala yang mengenai lensa dan ikut membentuk bayangan ujung nyala?',
    opsiTebakan: [
      { id: 'satu', teks: '1' },
      { id: 'tiga', teks: '3' },
      { id: 'tak-terhitung', teks: 'tak terhitung banyaknya' },
      { id: 'hanya-pusat', teks: 'tidak ada yang tepat; bayangan dibentuk sinar yang lewat tengah lensa saja' },
    ],
    umpanBalikTebakan: {
      satu: 'Satu sinar memang cukup untuk menunjukkan arah, tapi ujung nyala memancar ke segala arah. Setiap sinar yang mengenai lensa ikut berkumpul.',
      tiga: 'Wajar, karena buku teks hampir selalu menggambar tiga sinar. Tapi lihat kipasnya: semua sinar yang mengenai lensa bertemu di titik yang sama. Tiga itu hanya yang mudah digambar.',
      'tak-terhitung': 'Tepat. Semua sinar yang mengenai lensa, berapa pun banyaknya, bertemu di satu titik.',
      'hanya-pusat': 'Sinar lewat tengah memang paling sederhana, tapi bukan satu-satunya. Sinar yang lewat tepi lensa pun berbelok tepat ke titik yang sama.',
    },
    labelJumlah: 'Jumlah sinar',
    ajakanGeser: 'Naikkan jumlah sinar sampai 200.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata semuanya ikut',
    tantangan: 'Dari 200 sinar ini, sentuh sinar-sinar yang arah keluarnya bisa kamu ramalkan tanpa menghitung apa pun.',
    sebelumnya: 'Sinar sebelumnya',
    berikutnya: 'Sinar berikutnya',
    bukanIstimewa: 'Arahnya bisa dihitung dengan Snell dua kali, tapi tidak bisa ditebak.',
    istimewa: {
      sejajar: 'sejajar sumbu → lewat F′',
      fokus: 'lewat F → sejajar sumbu',
      pusat: 'lewat pusat lensa → lurus',
    },
    ditemukan: 'Sudah ditemukan:',
    labelLilin: 'lilin',
    judulGambar: 'Lilin, lensa cembung, dan kipas sinar dari ujung nyala',
    ringkasan: {
      jumlah: 'Jumlah sinar:',
      bertemu: 'Semua sinar yang mengenai lensa bertemu di satu titik di kanan.',
      dipilih: 'Sinar dipilih:',
    },
    khusus: {
      'diag-palet': {
        prompt: 'Lensa cembung f = 10 cm. Benda (panah) 25 cm di kiri lensa. Pasang dua sinar istimewa dari ujung panah.',
        umpanBalik: {
          'sinar-kembar': 'Dua sinar sejajar sumbu dari titik yang sama adalah sinar yang sama. Pilih dua aturan yang berbeda.',
          'perpanjangan-tak-perlu': 'Sinar di sini benar-benar bertemu di kanan lensa, jadi garisnya penuh, bukan putus-putus.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Semua sinar dari ujung nyala yang mengenai lensa bertemu di satu titik. Itulah bayangan ujung nyala. Dari ribuan sinar itu, hanya tiga yang arahnya bisa ditebak tanpa hitungan: yang datang sejajar sumbu keluar lewat titik fokus F′; yang datang lewat F keluar sejajar sumbu; yang lewat pusat lensa jalan terus tanpa berbelok, karena di tengah lensa tipis kedua permukaannya hampir sejajar.',
    'Dua dari tiga sinar ini sudah cukup untuk menemukan titik temunya. Itulah alasan buku-buku hanya menggambar tiga sinar. Tapi jangan lupa yang barusan kamu lihat: tiga sinar itu dipilih karena mudah, bukan karena hanya mereka yang ada. Lesson berikutnya akan menguji apakah kamu benar-benar percaya itu.',
  ],
  description: 'Tebak dulu, perbanyak sinarnya, lalu temukan tiga sinar yang arahnya bisa diramal.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-masuk-keluar',
      judul: 'Masuk dan Keluar',
      prompt: 'Cocokkan sinar yang datang ke lensa cembung dengan arah keluarnya.',
      golongan: [
        { id: 'lewat-F-belakang', teks: 'keluar lewat F′' },
        { id: 'sejajar', teks: 'keluar sejajar sumbu' },
        { id: 'lurus', teks: 'lurus tanpa belok' },
        { id: 'balik', teks: 'balik pada dirinya sendiri' },
      ],
      butir: [
        {
          id: 'datang-sejajar',
          teks: 'Datang sejajar sumbu',
          kunci: 'lewat-F-belakang',
          umpanBalik: {
            balik: 'Lensa meneruskan cahaya, tidak memantulkannya. Sinar sejajar dibelokkan menuju F′ di belakang lensa.',
            sejajar: 'Kalau keluar tetap sejajar, lensanya tidak membelokkan apa-apa. Lensa cembung membelokkan sinar sejajar menuju F′.',
          },
        },
        {
          id: 'datang-F',
          teks: 'Datang lewat F',
          kunci: 'sejajar',
          umpanBalik: {
            balik: 'Lensa meneruskan cahaya, tidak memantulkannya.',
            'lewat-F-belakang': 'Itu aturan untuk sinar yang datang sejajar. Sinar lewat F adalah kebalikannya: keluar sejajar sumbu.',
          },
        },
        {
          id: 'datang-pusat',
          teks: 'Datang menuju pusat lensa',
          kunci: 'lurus',
          umpanBalik: {
            balik: 'Lensa meneruskan cahaya, tidak memantulkannya.',
            'lewat-F-belakang': 'Di pusat lensa tipis kedua permukaan hampir sejajar, seperti kaca jendela. Sinar jalan terus.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-pusat',
      judul: 'Sinar Lewat Pusat',
      prompt: 'Sinar dari ujung benda menuju tepat ke pusat lensa cembung tipis. Sinar itu keluar…',
      opsi: [
        { id: 'lurus', teks: 'lurus tanpa berbelok', benar: true },
        {
          id: 'belok-F',
          teks: 'berbelok sedikit menuju F′',
          benar: false,
          miskonsepsi: 'mis.pusat-optik-membiaskan',
          umpanBalik: 'Di pusat lensa tipis, permukaan depan dan belakang hampir sejajar, seperti kaca jendela. Sinar bergeser sedikit sekali dan arahnya tetap.',
        },
        {
          id: 'sejajar',
          teks: 'sejajar sumbu',
          benar: false,
          miskonsepsi: 'mis.palet-tertukar',
          umpanBalik: 'Yang keluar sejajar sumbu adalah sinar yang datang lewat F. Sinar ke pusat tidak dibelokkan.',
        },
        {
          id: 'berhenti',
          teks: 'berhenti, karena di pusat lensa paling tebal',
          benar: false,
          miskonsepsi: 'mis.kaca-tebal-menghalangi',
          umpanBalik: 'Kaca bening meneruskan cahaya, setebal apa pun bagian tengahnya. Lilin di peraga tetap membentuk bayangan lewat pusat lensa.',
        },
      ],
    },
    { kind: 'khusus', id: 'diag-palet', judul: 'Diagram Dua Sinar' },
  ],
  explanation:
    'Setiap titik benda mengirim sinar ke seluruh lensa, dan semuanya bertemu di satu titik bayangan. Untuk menggambar, cukup dua dari tiga sinar istimewa: sejajar sumbu → lewat F′; lewat F → sejajar sumbu; menuju pusat → lurus. Tiga sinar itu dipilih karena mudah diramal, bukan karena hanya mereka yang ada.',
} as const satisfies KontenLesson
