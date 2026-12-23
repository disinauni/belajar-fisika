import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O42 (lesson #35, Unit 5): kamera & kamera HP sebagai alat optik.
 * Rezim HM+KE. Kamera HP adalah subjek (EKSP-hp/alat), BUKAN alat untuk
 * memverifikasi persamaan lensa (jebakan sensor korpus §4.4).
 */
export const lessonO42 = {
  node: 'opt.O42',
  title: 'Kamera dan Kamera HP',
  judulLatihan: 'Latihan: Kamera, Mata, dan Kamera HP',
  pengait: 'Sebuah kamera memotret bunga di depan lensanya, lalu gunung di kejauhan, dan keduanya tajam. Lensanya kaca keras yang tidak bisa melengkung.',
  peraga: {
    label: 'Peraga: Kotak Gelap dengan Lensa',
    pemicu: 'Kamera sudah tajam untuk gunung. Sekarang yang dipotret bunga 50 cm di depannya. Untuk menajamkannya, kamera…',
    opsiTebakan: [
      { id: 'lengkung', teks: 'melengkungkan lensanya, seperti mata' },
      { id: 'menjauh', teks: 'menggeser lensa sedikit menjauhi sensor' },
      { id: 'mendekat', teks: 'menggeser lensa sedikit mendekati sensor' },
      { id: 'tidak-perlu', teks: 'tidak perlu apa-apa; lensa kamera selalu tajam' },
    ],
    umpanBalikTebakan: {
      lengkung: 'Itulah cara mata (#29). Kaca kamera keras; ia harus memakai cara lain.',
      menjauh: 'Ya. Putar cincinnya dan cari seberapa jauh.',
      mendekat: 'Arahnya terbalik. Ingat #27: benda yang mendekat membuat bayangan lari menjauhi lensa.',
      'tidak-perlu': 'Kamera HP memang terasa begitu, karena ia memfokus sendiri. Lihat foto bunga sebelum cincin diputar.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata lensanya digeser menjauhi sensor',
    tabKamera: 'Kamera f = 50 mm',
    tabHp: 'Kamera HP f = 4 mm',
    labelCincin: 'Cincin fokus (lensa–sensor)',
    labelCincinHp: 'Lensa HP digeser',
    labelDiafragma: 'Diafragma (diameter bukaan)',
    labelGambar: 'Kamera tampak samping: lensa, kotak gelap, dan sensor',
    labelFoto: 'Foto di sensor',
    labelSensor: 'sensor',
    labelLensa: 'lensa',
    bunga: 'bunga 50 cm',
    gunung: 'gunung jauh',
    tantangan: 'Tajamkan bunga.',
    tercapai: 'Bunga tajam.',
    perbandingan: 'Mata: jarak tetap, P berubah. Kamera: P tetap, jarak berubah. Persamaannya sama.',
    langkahDiafragma: 'Sekarang kecilkan diafragma. Perhatikan terang foto dan ukuran bunga di foto.',
    diafragmaCatatan: 'Foto lebih gelap, ukuran bunga di foto tidak berubah, dan gunung di latar ikut lebih tajam. Diafragma mengatur cahaya, seperti karton di #25, bukan ukuran bayangan.',
    langkahHp: 'Terakhir, buka tab kamera HP.',
    kartuJebakan: 'Bagi kamera HP, hampir semua benda "jauh" (bayangan selalu ≈ f). Autofokus menyembunyikan jaraknya, dan HP menggabungkan beberapa kamera serta mengolah foto (latar kabur buatan). Jangan memakai kamera HP untuk memeriksa persamaan lensa.',
    hpCatatan: 'Gunung tajam di 4,000 mm. Untuk bunga 50 cm, lensa hanya perlu bergeser sekitar 32 μm, lebih tipis dari sehelai rambut (±70 μm).',
    labelUkuranBunga: 'tinggi bunga di foto',
    ringkasan: {
      jarak: 'Lensa–sensor',
      bungaTajam: 'Bunga tajam.',
      bungaKabur: 'Bunga kabur.',
    },
  },
  sesudahPeraga: [
    'Kamera adalah kotak lubang jarum (#7) yang lubangnya diganti lensa: lubang besar yang tetap tajam. Lensa membentuk bayangan nyata dan terbalik di sensor. Kaca lensa tidak bisa melengkung seperti lensa mata, jadi kamera memfokus dengan cara lain: menggeser lensa. Persamaannya sama, V′ = V + P. Untuk benda jauh, V hampir nol dan bayangan jatuh di f. Untuk bunga yang dekat, V negatif, V′ lebih kecil, dan bayangan jatuh lebih jauh, jadi lensa harus maju. Mata mengubah P; kamera mengubah jarak.',
    'Diafragma mengatur banyaknya cahaya, bukan ukuran bayangan, seperti karton di #25. Kamera HP berlensa sangat kuat (f sekitar 4 mm). Hampir semua benda "jauh" baginya, dan lensanya hanya bergeser puluhan mikrometer. HP juga menggabungkan beberapa kamera dan mengolah fotonya, jadi ia bukan alat yang jujur untuk menguji persamaan lensa.',
  ],
  description: 'Tebak dulu, putar cincin fokus sampai bunga tajam, kecilkan diafragma, lalu bandingkan dengan kamera HP.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-lensa-sensor',
      judul: 'Jarak Lensa–Sensor',
      prompt: 'Kamera berlensa f = 50 mm (+20 D) memotret seseorang 1,0 m jauhnya. Berapa jarak lensa ke sensor saat fotonya tajam?',
      soal: {
        nilai: 52.63,
        satuan: 'mm',
        toleransiRelatif: 0.02,
        jebakan: [
          { nilai: 50, toleransiRelatif: 0.001, miskonsepsi: 'mis.bayangan-selalu-di-F', pesan: 'Itu untuk benda sangat jauh. Orang 1 m membuat berkas datang menyebar, jadi bayangan jatuh sedikit di belakang f.' },
          { nilai: 47.62, toleransiRelatif: 0.005, miskonsepsi: 'mis.tanda-V', pesan: 'Tanda V terbalik. Berkas dari orang itu menyebar, jadi V = −1,0 D dan V′ = −1 + 20 = 19 D.' },
          { nilai: 19, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: '19 D adalah V′. Jaraknya kebalikannya: 1/19 m.' },
          { nilai: 0.019, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: '19 D adalah V′. Jaraknya kebalikannya: 1/19 m.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-diafragma',
      judul: 'Diafragma',
      prompt: 'Fotografer memperkecil bukaan diafragma tanpa memindahkan apa pun. Bayangan orang di sensor…',
      opsi: [
        {
          id: 'mengecil',
          teks: 'mengecil',
          benar: false,
          miskonsepsi: 'mis.bukaan-mengubah-ukuran',
          umpanBalik: 'Ukuran bayangan ditentukan oleh di mana sinar bertemu, dan itu tidak berubah. Diafragma hanya membuang sebagian sinar dari setiap titik, seperti karton di #25.',
        },
        { id: 'sama-gelap', teks: 'tetap sama besar, hanya lebih gelap', benar: true },
        {
          id: 'membesar',
          teks: 'membesar',
          benar: false,
          miskonsepsi: 'mis.bukaan-mengubah-ukuran',
          umpanBalik: 'Ukuran bayangan ditentukan oleh di mana sinar bertemu, dan itu tidak berubah. Diafragma hanya membuang sebagian sinar dari setiap titik, seperti karton di #25.',
        },
        {
          id: 'separuh',
          teks: 'hilang separuh',
          benar: false,
          miskonsepsi: 'mis.tutup-lensa-hilang-separuh',
          umpanBalik: 'Ingat #25: menutup sebagian lensa tidak menghapus sebagian bayangan.',
        },
      ],
    },
    {
      kind: 'num-satuan',
      id: 'num-geser-hp',
      judul: 'Seberapa Jauh Lensa HP Bergeser',
      prompt: 'Lensa kamera HP f = 4,0 mm (+250 D). Untuk benda sangat jauh, jarak lensa–sensor 4,000 mm. Berapa mikrometer lensa harus bergeser untuk memotret tulisan 40 cm jauhnya?',
      soal: {
        nilai: 40.4,
        satuan: 'μm',
        toleransiRelatif: 0.03,
        pesanBenar: 'Kamera 50 mm untuk tulisan yang sama harus bergeser 7,1 mm, hampir 180 kali lebih jauh.',
        jebakan: [
          { nilai: 4040, toleransiRelatif: 0.01, miskonsepsi: 'mis.jarak-bukan-geseran', pesan: 'Itu jarak lensa–sensor seluruhnya. Soal menanyakan pergeserannya dari 4,000 mm.' },
          { nilai: 0, miskonsepsi: 'mis.terlalu-dibulatkan', pesan: 'Kalau 4,04 dibulatkan ke 4,0, pergeserannya hilang. Simpan empat angka.' },
        ],
      },
    },
    {
      kind: 'cocok',
      id: 'cocok-mata-kamera',
      judul: 'Mata dan Kamera',
      prompt: 'Cocokkan bagian mata dengan padanannya di kamera.',
      golongan: [
        { id: 'sensor', teks: 'sensor' },
        { id: 'diafragma', teks: 'diafragma' },
        { id: 'cincin', teks: 'cincin fokus (lensa digeser)' },
        { id: 'lensa', teks: 'lensa kamera' },
        { id: 'zoom', teks: 'zoom' },
      ],
      butir: [
        { id: 'retina', teks: 'retina', kunci: 'sensor' },
        { id: 'pupil', teks: 'pupil (diatur iris)', kunci: 'diafragma' },
        {
          id: 'akomodasi',
          teks: 'lensa berubah kekuatan (akomodasi)',
          kunci: 'cincin',
          umpanBalik: {
            zoom: 'Zoom mengubah seberapa besar pemandangan di foto. Akomodasi hanya menajamkan, seperti cincin fokus.',
            lensa: 'Lensa kamera tidak berubah kekuatan saat memfokus; yang berubah jaraknya. Padanan akomodasi adalah cincin fokus, meski caranya berbeda.',
          },
        },
        { id: 'kornea-lensa', teks: 'kornea + lensa', kunci: 'lensa' },
      ],
    },
  ],
  explanation:
    'Kamera dan mata memakai persamaan yang sama, x′ = 1/(V + P), dengan cara memfokus yang berbeda: mata mengubah P, kamera mengubah jarak lensa–sensor. Untuk kamera 50 mm, tulisan 40 cm butuh 57,1 mm, jadi lensa bergeser 7,1 mm; kamera HP untuk tulisan yang sama hanya 40,4 μm, hampir 180 kali lebih sedikit. Diafragma hanya mengatur cahaya.',
  eksperimenRumah: {
    langkah:
      'Buka detail atau info sebuah foto dari kamera utama HP dan cari "panjang fokus". Biasanya 4–7 mm. Bila tertulis "setara 26 mm", itu angka setara film 35 mm, bukan f sebenarnya. Lalu kunci zoom di 1×, matikan mode potret, pakai kamera utama, dan potret sebuah pintu dari 2 m dan dari 4 m. Ukur tinggi pintu di layar pada kedua foto: rasionya wajar sekitar 1,6–2,4, karena ukuran bayangan sebanding dengan 1/jarak saat f tetap. Hati-hati: HP bisa diam-diam berpindah kamera.',
    keselamatan: 'Jangan memotret atau membidik matahari langsung: itu merusak sensor, dan menatapnya lewat layar atau jendela bidik membahayakan mata.',
  },
} as const satisfies KontenLesson
