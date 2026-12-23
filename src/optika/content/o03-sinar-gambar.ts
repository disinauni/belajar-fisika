import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O03: sinar sebagai idealisasi (lapisan `sin`, pendefinisi rantai).
 * Lesson #3 v1. Instrumen: PG ×3 ("kapan model sinar sah").
 * Peraga: slider jumlah garis 3 -> 3000 dengan terang dinding tetap.
 */
const umpanBerhingga =
  'Pertanyaannya memang menjebak, karena "berapa" mengandaikan sinar bisa dihitung seperti kelereng. Sinar adalah garis gambar. Di antara dua garis mana pun selalu ada garis lain yang juga bisa digambar.'
const umpanSinarCukup =
  'Yang ini justru contoh terbaik model sinar: cukup tarik garis lurus dari sumber melewati tepi benda atau celah. Kasus yang gagal adalah yang menyangkut lapisan atau celah yang sangat tipis.'

export const lessonO03 = {
  node: 'opt.O03',
  title: 'Sinar Itu Gambar, Bukan Benda',
  judulLatihan: 'Latihan: Kapan Garis Cukup?',
  pengait: 'Di buku pelajaran, lampu sering digambar dengan tiga atau empat garis lurus yang keluar darinya, seperti duri landak.',
  peraga: {
    label: 'Peraga: Berapa Garis untuk Sebuah Lampu?',
    pemicu: 'Lampu ini digambar dengan 3 garis, dan semut berdiri di antara dua garis. Apakah semut itu kena cahaya lampu?',
    opsiTebakan: [
      { id: 'tidak', teks: 'Tidak, cahayanya hanya lewat di garis-garis itu' },
      { id: 'ya', teks: 'Ya, garis itu hanya contoh; cahaya keluar ke semua arah' },
      { id: 'sebagian', teks: 'Sedikit, karena cahaya merembes dari garis terdekat' },
    ],
    umpanBalikTebakan: {
      tidak:
        'Kalau gambarnya dibaca persis, jawabanmu masuk akal. Tapi lihat dindingnya: sejak awal ia terang merata, bukan hanya tiga titik. Gambar tiga garis itu yang tidak lengkap, bukan cahayanya.',
      ya: 'Tepat. Semut berkilau: cahaya lampu sampai kepadanya lewat garis-garis yang tidak digambar.',
      sebagian: 'Garis di gambar tidak bocor. Cahaya di antara dua garis datang langsung dari lampu, di garis-garis lain yang tidak digambar.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata semut kena cahaya penuh',
    labelModel: 'Model: lampu dianggap titik. Terang dinding dihitung dari geometri, bukan dari banyaknya garis yang digambar.',
    labelSlider: 'Garis yang digambar',
    garisDigambar: 'garis yang digambar',
    cahayaDinding: 'cahaya di dinding: sama',
    tantangan: 'Cari satu tempat di dinding yang tidak kena cahaya lampu, lalu pindahkan semut ke sana.',
    labelSemut: 'Semut',
    naik: 'Pindahkan semut naik 1 cm',
    turun: 'Pindahkan semut turun 1 cm',
    semutDi: 'Semut di ketinggian',
    kenaCahaya: 'kena cahaya lampu',
    tidakKena: 'tidak kena cahaya lampu',
    sudahGelap: 'Semut sudah di tempat yang tidak kebagian cahaya lampu.',
    cobaSlider: 'Geser juga jumlah garisnya, lalu lihat dindingnya.',
    labelLampu: 'lampu',
    labelBalok: 'balok',
    labelDinding: 'dinding',
  },
  sesudahPeraga: [
    'Dinding tadi terang merata, entah lampu digambar dengan 3 garis atau 3000. Jadi garis-garis itu tidak pernah menjadi cahayanya. Ia hanya cara kita menggambar cahaya. Garis lurus berarah seperti itu disebut sinar. Dari satu lampu, cahaya keluar ke semua arah, tak terhingga banyaknya. Kita memilih beberapa saja untuk digambar, yaitu yang menjawab pertanyaan kita. Untuk menemukan batas bayang-bayang balok, sinar yang berguna adalah yang menyerempet tepi balok.',
    'Sinar juga bukan benda yang bisa dilihat dari samping. Berkas laser di udara bersih hampir tidak terlihat. Di asap atau debu, butir-butir kecil memantulkan sebagian cahaya ke matamu, dan baru saat itulah jalannya kelihatan.',
    'Ingat semut ini. Nanti, di lensa, kita sering hanya menggambar dua atau tiga sinar. Cahaya yang tidak digambar tetap ada.',
  ],
  description: 'Tebak dulu, tambah jumlah garisnya sampai ribuan, lalu cari tempat di dinding yang tidak kebagian cahaya.',
  latihan: [
    {
      kind: 'pg',
      id: 'pg-model-gagal',
      judul: 'Kapan Model Sinar Gagal?',
      prompt: 'Mana yang TIDAK bisa dijelaskan dengan baik oleh gambar sinar (garis lurus tanpa lebar)?',
      opsi: [
        { id: 'tiang', teks: 'Bayang-bayang tiang bendera di lapangan', benar: false, umpanBalik: umpanSinarCukup },
        { id: 'genteng', teks: 'Bercak terang di lantai dari celah genteng', benar: false, umpanBalik: umpanSinarCukup },
        { id: 'senter', teks: 'Bulatan terang senter di dinding', benar: false, umpanBalik: umpanSinarCukup },
        { id: 'gelembung', teks: 'Warna-warni tipis di permukaan gelembung sabun', benar: true },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-asap',
      judul: 'Berkas di Asap',
      prompt: 'Di ruangan yang ada asap obat nyamuk, berkas senter terlihat sebagai garis terang. Di udara bersih tidak. Kenapa?',
      opsi: [
        {
          id: 'kuat',
          teks: 'Asap membuat cahayanya lebih kuat',
          benar: false,
          miskonsepsi: 'mis.medium-menambah-cahaya',
          umpanBalik: 'Kalau asap menambah cahaya, titik di dinding akan makin terang. Kenyataannya sedikit lebih redup, karena sebagian cahaya terpantul ke samping.',
        },
        { id: 'hambur', teks: 'Butir asap memantulkan sebagian cahaya ke matamu; di udara bersih hampir tidak ada yang memantulkannya ke arahmu', benar: true },
        {
          id: 'benda',
          teks: 'Sinar memang benda yang terlihat dari samping; asap hanya memperjelasnya',
          benar: false,
          miskonsepsi: 'mis.sinar-benda',
          umpanBalik: 'Kalau sinar terlihat dari samping dengan sendirinya, berkas di udara bersih juga akan terlihat. Untuk melihat apa pun, cahaya harus masuk ke matamu.',
        },
        {
          id: 'lambat',
          teks: 'Asap memperlambat cahaya sehingga sempat terlihat',
          benar: false,
          miskonsepsi: 'mis.cahaya-terlalu-cepat',
          umpanBalik: 'Asap tidak cukup memperlambat cahaya untuk bisa dilihat. Yang berubah adalah arah sebagian cahaya.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-berapa-sinar',
      judul: 'Berapa Banyak Sinar?',
      prompt: 'Berapa banyak sinar yang keluar dari satu bola lampu?',
      opsi: [
        { id: 'tiga', teks: '3 atau 4, seperti di buku', benar: false, miskonsepsi: 'mis.sinar-berhingga', umpanBalik: umpanBerhingga },
        { id: 'seribu', teks: 'Sekitar seribu', benar: false, miskonsepsi: 'mis.sinar-berhingga', umpanBalik: umpanBerhingga },
        { id: 'sejuta', teks: 'Sekitar satu juta', benar: false, miskonsepsi: 'mis.sinar-berhingga', umpanBalik: umpanBerhingga },
        { id: 'tak-terhingga', teks: 'Tak terhingga: sinar adalah garis yang kita pilih untuk digambar, bukan potongan cahaya', benar: true },
      ],
    },
  ],
  explanation:
    'Sinar adalah garis lurus berarah yang kita gambar untuk mewakili jalan cahaya. Cahaya dari satu lampu keluar ke semua arah, jadi sinar yang mungkin digambar tak terhingga banyaknya; kita hanya memilih yang menjawab pertanyaan, misalnya sinar yang menyerempet tepi benda. Model ini sangat berguna untuk bayang-bayang, celah, dan cermin, tetapi gagal untuk hal yang sangat tipis seperti warna gelembung sabun. Berkas baru terlihat dari samping kalau ada butir asap atau debu yang memantulkan sebagian cahayanya ke mata.',
  eksperimenRumah: {
    langkah:
      'Di kamar yang gelap, nyalakan senter HP yang diarahkan ke dinding. Lihat dari samping: berkasnya terlihat? Lalu tepuk bantal di dekat berkas, atau semprotkan air dengan semprotan setrika ke arah berkas. Apa yang terjadi?',
    keselamatan: 'Jangan membakar apa pun untuk membuat asap. Jangan memakai laser pointer; senter HP sudah cukup.',
  },
} as const satisfies KontenLesson
