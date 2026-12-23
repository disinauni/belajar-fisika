import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O05: penglihatan = cahaya dari benda masuk ke mata (rezim FN,
 * kontras). Lesson #5 v1. Instrumen: PG ×2, PG bergambar (slot `khusus`,
 * diagram kecil dengan panah arah). Peraga: kamar tanpa celah + adaptasi
 * gelap 10 menit (tombol langkah, tanpa animasi otomatis).
 */
export const lessonO05 = {
  node: 'opt.O05',
  title: 'Bagaimana Kita Bisa Melihat?',
  judulLatihan: 'Latihan: Jalur Cahaya sampai ke Mata',
  pengait: 'Listrik padam tengah malam. Awalnya gelap gulita, tapi lama-lama kamu mulai bisa melihat lemari dan pintu kamar.',
  peraga: {
    label: 'Peraga: Kamar Tanpa Celah',
    pemicu: 'Kamar ditutup rapat sampai tidak ada setitik pun cahaya masuk. Kamu menunggu 10 menit dengan mata terbuka. Apa yang kamu lihat?',
    opsiTebakan: [
      { id: 'lama-lama', teks: 'Lama-lama bentuk benda terlihat samar' },
      { id: 'tidak-ada', teks: 'Tidak ada yang terlihat, berapa lama pun' },
      { id: 'benda-putih', teks: 'Hanya benda putih atau mengilap' },
      { id: 'ditatap', teks: 'Benda terlihat kalau ditatap cukup lama' },
    ],
    umpanBalikTebakan: {
      'lama-lama':
        'Pengalamanmu benar: saat listrik padam, lama-lama memang terlihat. Tapi kamar sungguhan hampir tidak pernah gelap total. Selalu ada celah pintu, bulan, atau lampu tetangga. Di kamar ini, celahnya nol.',
      'tidak-ada': 'Tepat. Mata makin peka, tapi tidak ada cahaya yang masuk, jadi tidak ada yang terlihat.',
      'benda-putih':
        'Benda putih paling mudah terlihat saat ada sedikit cahaya, karena ia meneruskan paling banyak. Tanpa cahaya sama sekali, tidak ada yang bisa ia teruskan.',
      ditatap:
        'Rasanya memang seperti mata "mencari" benda. Tapi menatap tidak mengirim apa pun. Kalau mata bisa memancarkan sesuatu untuk melihat, kamar gelap tidak akan jadi masalah.',
    },
    tombolTunggu: 'Tunggu 2 menit',
    labelWaktu: 'Dalam gelap',
    menit: 'menit',
    labelPupil: 'Pupil',
    labelKepekaan: 'Kepekaan mata',
    tingkat: {
      rendah: 'rendah',
      sedang: 'sedang',
      tinggi: 'tinggi',
      sangatTinggi: 'sangat tinggi',
    },
    labelCahayaMasuk: 'cahaya masuk mata',
    nol: 'nol',
    sedikit: 'sedikit',
    kepekaanLipat: 'kali lebih peka daripada di awal',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata tidak ada yang terlihat',
    labelModel: 'Model: kurva adaptasi mata disederhanakan; benda terlihat kalau cahaya yang masuk mata dikali kepekaan melewati ambang.',
    tantangan: 'Buka tirai sesempit mungkin tapi gelas tetap terlihat oleh mata yang sudah terbiasa gelap.',
    labelCelah: 'Celah tirai',
    labelPanah: 'Panah arah',
    judulPandang: 'Yang kamu lihat',
    gelapTotal: 'gelap total',
    gelasTerlihat: 'Gelas terlihat.',
    nyalakanPanah: 'Nyalakan panah arah untuk melihat jalur cahayanya.',
    nama: {
      gelas: 'gelas',
      lantai: 'lantai yang kena cahaya',
      lemari: 'lemari',
      tirai: 'tirai',
      mata: 'mata',
    },
    pgGambar: {
      prompt: 'Kamu membaca buku di bawah lampu belajar. Diagram mana yang menggambarkan jalur cahaya dengan benar?',
      opsi: [
        {
          id: 'mata-buku',
          alt: 'lampu ke buku; mata ke buku',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik:
            'Diagram ini sering dipilih, karena kita merasa "mengarahkan" mata ke buku. Tapi tidak ada yang keluar dari mata. Yang perlu ada adalah panah dari buku ke mata.',
        },
        { id: 'lampu-buku-mata', alt: 'lampu ke buku, buku ke mata', benar: true, miskonsepsi: '', umpanBalik: '' },
        {
          id: 'lampu-buku',
          alt: 'lampu ke buku, tidak ada panah ke mata',
          benar: false,
          miskonsepsi: 'mis.melihat-tanpa-cahaya',
          umpanBalik: 'Buku memang terang, tapi kalau cahayanya tidak sampai ke matamu, kamu tidak melihatnya. Coba tutup matamu: bukunya tetap terang, tapi tak terlihat.',
        },
        {
          id: 'lampu-mata-buku',
          alt: 'lampu ke mata, mata ke buku',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik:
            'Cahaya lampu yang langsung masuk mata membuatmu silau, bukan membuatmu melihat buku. Supaya buku terlihat, cahaya harus datang dari buku.',
        },
      ],
      pesanBenar: 'Tepat! Cahaya dari lampu mengenai buku, lalu sebagian dari buku masuk ke matamu.',
      lampu: 'lampu',
      buku: 'buku',
      mata: 'mata',
      diagram: 'Diagram',
    },
  },
  sesudahPeraga: [
    'Setelah 10 menit, matamu memang berubah. Pupil melebar, dan mata menjadi ribuan kali lebih peka. Tapi peka terhadap nol tetap nol. Tanpa cahaya yang masuk ke mata, tidak ada yang terlihat, berapa lama pun kamu menunggu.',
    'Begitu tirai dibuka sedikit, jalurnya terlihat lengkap: cahaya masuk dari luar, mengenai gelas, lalu sebagian berbelok ke matamu. Itulah artinya melihat: cahaya dari benda masuk ke mata. Bukan mata yang mengirim sesuatu ke benda. Pandangan bahwa mata memancarkan sesuatu sangat tua dan sangat bertahan. Orang Yunani kuno pun memegangnya, dan ungkapan "melempar pandangan" masih membawanya.',
    'Jadi saat listrik padam dan lemari lama-lama terlihat, itu bukti ada cahaya yang bocor dari suatu tempat. Matamu yang makin peka akhirnya cukup peka untuk menangkapnya.',
  ],
  description: 'Tebak dulu, tunggu 10 menit dalam gelap total, lalu buka tirai sesempit mungkin sampai gelas terlihat.',
  latihan: [
    {
      kind: 'pg',
      id: 'pg-kucing',
      judul: 'Kucing Berburu Malam',
      prompt: 'Kucing bisa berburu tikus di malam hari. Bagaimana caranya?',
      opsi: [
        {
          id: 'senter',
          teks: 'Mata kucing memancarkan cahaya seperti senter',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik:
            'Mata kucing memang berkilau di malam hari, dan itu membuat tebakan ini wajar. Tapi kilaunya adalah cahaya yang dipantulkan balik, persis seperti "mata kucing" di jalan pada lesson #1. Tanpa cahaya yang masuk, tidak ada kilau.',
        },
        { id: 'peka', teks: 'Mata kucing sangat peka, jadi cahaya bulan, bintang, atau lampu jauh sudah cukup; di gelap total pun kucing tidak bisa melihat', benar: true },
        {
          id: 'tanpa-cahaya',
          teks: 'Kucing tidak butuh cahaya untuk melihat',
          benar: false,
          miskonsepsi: 'mis.melihat-tanpa-cahaya',
          umpanBalik: 'Kucing butuh jauh lebih sedikit cahaya dari kita, tapi tetap butuh. Di gudang yang gelap total, kucing pun menabrak benda.',
        },
        {
          id: 'panas',
          teks: 'Kucing melihat panas tubuh tikus',
          benar: false,
          umpanBalik: 'Beberapa ular memang punya indra panas. Kucing tidak; ia mengandalkan mata yang sangat peka, telinga, dan kumis.',
        },
      ],
    },
    { kind: 'khusus', id: 'pg-gambar-jalur', judul: 'Membaca di Bawah Lampu' },
    {
      kind: 'pg',
      id: 'pg-senter-dinding',
      judul: 'Bulatan di Dinding',
      prompt: 'Di ruangan gelap, temanmu menyorotkan senter ke dinding. Kamu berdiri di belakangnya dan melihat bulatan terang di dinding. Bagaimana cahaya sampai ke matamu?',
      opsi: [
        { id: 'dinding-mata', teks: 'Senter → dinding → matamu: dinding memantulkan cahaya ke banyak arah, termasuk ke arahmu', benar: true },
        {
          id: 'senter-mata',
          teks: 'Senter → matamu langsung',
          benar: false,
          umpanBalik: 'Senter menghadap ke dinding, menjauhimu. Kalau ia menghadapmu, kamu akan silau. Cahaya yang kamu terima datang dari arah dinding.',
        },
        {
          id: 'mata-dinding',
          teks: 'Matamu → dinding',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik: 'Kalau mata mengirim sesuatu ke dinding, bulatan itu akan terlihat juga tanpa senter. Ternyata tidak.',
        },
        {
          id: 'tidak-perlu',
          teks: 'Tidak perlu ada cahaya yang sampai ke matamu; cukup dindingnya terang',
          benar: false,
          miskonsepsi: 'mis.melihat-tanpa-cahaya',
          umpanBalik: '"Dinding terang" berarti dinding sedang mengirim cahaya ke mana-mana. Kamu melihatnya karena sebagian kiriman itu masuk ke matamu.',
        },
      ],
    },
  ],
  explanation:
    'Melihat berarti cahaya dari benda masuk ke mata. Benda yang bukan sumber harus lebih dulu disinari, lalu sebagian cahayanya diteruskan ke mata kita. Mata tidak mengirim apa pun. Mata yang terbiasa gelap bisa ribuan kali lebih peka, tetapi tetap membutuhkan cahaya: di gelap total, manusia maupun kucing tidak bisa melihat. Kalau di "gelap" kamu masih melihat sesuatu, pasti ada cahaya yang bocor dari suatu tempat.',
  eksperimenRumah: {
    langkah:
      'Malam hari, masuk ke kamar mandi tanpa jendela. Matikan lampu dan tutup celah bawah pintu dengan handuk. Sebelum mencoba, tebak: setelah 10 menit, apa yang akan terlihat? Duduk diam dan tunggu. Kalau kamu melihat sesuatu, cari dari mana cahayanya bocor: lampu indikator pemanas air, layar jam, atau lubang ventilasi. Hampir selalu ada.',
    keselamatan:
      'Duduk, jangan berjalan dalam gelap. Beritahu orang serumah. Bawa HP di saku untuk penerangan. Anak kecil atau siapa pun yang tidak nyaman dalam gelap sebaiknya ditemani, atau melewati percobaan ini.',
  },
} as const satisfies KontenLesson
