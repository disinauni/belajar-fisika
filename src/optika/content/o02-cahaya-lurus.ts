import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O02: cahaya merambat lurus (rezim FN, lapisan bu -> sin). Lesson #2 v1.
 * Instrumen: DIAG pilih-titik (M12-01, slot `khusus`), PG ×2.
 * Peraga: tiga kartu berlubang + mode berasap.
 */
export const lessonO02 = {
  node: 'opt.O02',
  title: 'Cahaya Merambat Lurus',
  judulLatihan: 'Latihan: Ke Mana Cahaya Pergi?',
  pengait: 'Pagi hari di kamar berdebu, cahaya matahari masuk lewat celah genteng dan tampak seperti tiang miring yang menembus udara.',
  peraga: {
    label: 'Peraga: Tiga Kartu Berlubang',
    pemicu: 'Kartu tengah digeser naik 1 cm. Apa yang terjadi pada titik terang di dinding?',
    opsiTebakan: [
      { id: 'ikut-naik', teks: 'Titiknya ikut naik sedikit' },
      { id: 'redup', teks: 'Titiknya tetap, hanya lebih redup' },
      { id: 'gelap', teks: 'Titiknya hilang, dinding gelap' },
    ],
    umpanBalikTebakan: {
      'ikut-naik':
        'Masuk akal kalau cahaya mengikuti lubang seperti air mengikuti selang. Nyalakan asapnya dan lihat: cahaya tidak berbelok mencari lubang kedua.',
      redup:
        'Di kamar sungguhan memang selalu ada cahaya pantulan yang samar. Tapi berkas dari bohlam ini tidak merembes; seluruhnya tertahan kartu tengah.',
      gelap: 'Tepat. Begitu kartu tengah bergeser, dinding gelap.',
    },
    tombolGeser: 'Geser kartu tengah naik 1 cm',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata dinding menjadi gelap',
    labelModel: 'Model: bohlam dianggap sangat kecil; tinggi digambar 5× lebih besar dari jarak supaya lubang 3 mm terlihat.',
    tantangan: 'Kembalikan titik terang ke dinding. Seret kartu tengah, atau pakai tombol ▲ ▼.',
    tantanganAsap: 'Matikan asapnya. Ke mana garis cahayanya?',
    nyalakanAsap: 'Nyalakan asapnya dulu untuk melihat jalan cahaya yang lolos ketiga lubang.',
    labelKartu: 'Kartu tengah',
    naik: 'Geser kartu tengah naik 1 mm',
    turun: 'Geser kartu tengah turun 1 mm',
    labelAsap: 'Asap dupa',
    labelBohlam: 'bohlam',
    labelDinding: 'dinding',
    posisi: {
      diGaris: 'tepat di garis',
      diAtas: 'mm di atas garis',
      diBawah: 'mm di bawah garis',
    },
    ringkasan: {
      kartu: 'Kartu tengah',
      dindingTerang: 'Dinding: ada titik terang.',
      dindingGelap: 'Dinding gelap; cahaya berhenti di kartu',
      asapNyala: 'Asap menyala: jalan cahaya terlihat.',
      asapMati: 'Tanpa asap: hanya titik di permukaan yang terlihat.',
    },
    sudahKembali: 'Titik terang kembali di dinding.',
    diag: {
      prompt:
        'Bohlam kecil berada 10 cm di atas meja. Sebuah kartu berdiri 30 cm darinya, dengan lubang 6 cm di atas meja. Dinding berada 60 cm dari bohlam. Di ketinggian berapa cahaya yang lolos lubang mengenai dinding? Pilih titiknya.',
      label: 'Diagram: bohlam, kartu berlubang, dan dinding (tampak samping)',
      kandidat: { t2: '2 cm', t6: '6 cm', t10: '10 cm', rata: 'seluruh dinding terang samar' },
      periksa: 'Periksa',
      pesanBenar: 'Tepat! Garis dari bohlam lewat lubang terus turun dengan kemiringan yang sama sampai 2 cm di dinding.',
      umpanBalik: {
        t6: 'Kamu membayangkan cahaya keluar lubang lalu berjalan mendatar. Tapi cahaya itu sedang turun sejak meninggalkan bohlam, dan lubang tidak mengubah arahnya. Ia terus turun dengan kemiringan yang sama.',
        t10: 'Itu ketinggian bohlam. Cahaya yang lolos lubang sudah turun 4 cm dalam 30 cm pertama; ia tidak naik kembali.',
        rata: 'Hanya cahaya yang segaris dengan bohlam dan lubang yang bisa lolos. Sisa dinding berada di balik kartu.',
      },
      labelMeja: 'meja',
      labelKartu: 'kartu',
    },
  },
  sesudahPeraga: [
    'Begitu kartu tengah bergeser, dinding gelap. Cahaya tidak berbelok mencari lubang berikutnya. Ia berjalan lurus dari bohlam, dan apa pun yang menghalangi garis itu akan menghentikannya. Satu-satunya cara mengembalikan titik terang adalah menaruh lubang tepat di garis lurus dari bohlam lewat lubang pertama. Kalimat fisikanya pendek: dalam udara atau kaca yang sama di mana-mana, cahaya merambat lurus.',
    'Asap tadi tidak mengubah jalan cahaya. Ia hanya membuat jalannya kelihatan. Tanpa asap, garis cahaya di udara tidak terlihat, padahal cahayanya tetap ada, buktinya titik di dinding tetap terang. Itu juga yang kamu lihat di kamar berdebu: tiang cahaya dari genteng adalah jalan lurus cahaya matahari, yang terlihat karena debu. Kenapa debu membuatnya terlihat? Itu bahan lesson berikutnya.',
  ],
  description: 'Tebak dulu, geser kartu tengah, lalu kembalikan titik terang ke dinding dengan bantuan asap.',
  latihan: [
    { kind: 'khusus', id: 'diag-titik', judul: 'Di Mana Cahaya Mendarat?' },
    {
      kind: 'pg',
      id: 'pg-lampu-teras',
      judul: 'Lampu Teras',
      prompt: 'Lampu teras dinyalakan malam hari. Seberapa jauh cahayanya pergi?',
      opsi: [
        {
          id: 'lingkaran',
          teks: 'Hanya sejauh lingkaran terang di lantai teras',
          benar: false,
          miskonsepsi: 'mis.cahaya-sejauh-terlihat',
          umpanBalik:
            'Lingkaran itu hanya tempat cahayanya cukup banyak untuk mencolok. Tetangga di seberang jalan masih bisa melihat lampumu, artinya cahayanya sampai ke matanya.',
        },
        { id: 'lurus-terus', teks: 'Terus berjalan lurus sampai mengenai sesuatu; makin jauh makin tersebar sehingga makin redup', benar: true },
        {
          id: 'habis',
          teks: 'Beberapa meter saja, lalu habis',
          benar: false,
          miskonsepsi: 'mis.cahaya-habis',
          umpanBalik:
            'Cahaya memang makin redup, tapi bukan karena habis di jalan. Ia menyebar ke daerah yang makin luas. Bintang yang jaraknya triliunan kilometer pun cahayanya masih sampai.',
        },
        {
          id: 'mengisi',
          teks: 'Mengisi halaman seperti air memenuhi kolam, lalu berhenti',
          benar: false,
          miskonsepsi: 'mis.cahaya-mengisi-ruang',
          umpanBalik:
            'Cahaya tidak menggenang. Kalau dihalangi tiang, ada bagian halaman yang tetap gelap di baliknya, padahal "air" akan mengalir mengitarinya.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-lubang-kunci',
      judul: 'Lubang Kunci',
      prompt: 'Kamu mengintip lewat lubang kunci untuk melihat lampu di ujung ruangan sebelah. Kapan lampu itu terlihat?',
      opsi: [
        { id: 'segaris', teks: 'Kalau mata, lubang kunci, dan lampu berada pada satu garis lurus', benar: true },
        {
          id: 'dekat',
          teks: 'Kalau matamu cukup dekat ke lubang, dari arah mana pun',
          benar: false,
          miskonsepsi: 'mis.cahaya-mengisi-ruang',
          umpanBalik: 'Mendekat memang memperlebar pandanganmu lewat lubang, tapi garis dari lampu ke matamu tetap harus melewati lubang itu.',
        },
        {
          id: 'terang',
          teks: 'Kalau lampunya cukup terang, dari posisi mana pun',
          benar: false,
          miskonsepsi: 'mis.cahaya-ikut-lubang',
          umpanBalik: 'Lampu yang lebih terang memang lebih mudah terlihat, tapi kalau lubangnya tidak segaris, cahaya itu menabrak pintu. Seterang apa pun.',
        },
      ],
    },
  ],
  explanation:
    'Dalam bahan yang sama di mana-mana, seperti udara atau kaca, cahaya merambat lurus. Cahaya hanya sampai ke suatu tempat kalau garis lurus dari sumbernya ke tempat itu tidak terhalang. Lubang tidak menuntun atau membelokkan cahaya; ia hanya meloloskan bagian yang kebetulan segaris. Asap atau debu tidak mengubah jalan cahaya, hanya membuatnya terlihat.',
  eksperimenRumah: {
    langkah:
      'Lubangi tiga potong kardus bekas dengan tusuk sate di titik yang sama (tumpuk dulu, lalu tusuk sekaligus). Berdirikan berjajar dengan jepitan baju. Taruh senter HP di belakangnya. Tebak dulu: kalau kardus tengah digeser seujung jari, apakah cahaya masih sampai ke dinding? Lalu coba. Bonus: rentangkan benang dari senter ke dinding lewat ketiga lubang.',
    keselamatan: 'Hati-hati dengan ujung tusuk sate; anak kecil sebaiknya didampingi. Jangan memakai laser pointer untuk percobaan ini.',
  },
} as const satisfies KontenLesson
