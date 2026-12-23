import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O14: bayangan maya vs nyata (kontras), rezim HM, node terpenting
 * rantai. Lesson #13 v1. Instrumen: PRED (layar disingkirkan), COCOK,
 * PG ×3 (BEBAS korpus diganti PG tertutup, 01 §3.3). Peraga: dua dunia
 * (kaca pembesar kotak hitam f = 10 cm vs cermin datar) dengan layar
 * masuk/keluar dan mode berasap. Nol edge matematika (sengaja).
 */
export const lessonO14 = {
  node: 'opt.O14',
  title: 'Bayangan Maya dan Bayangan Nyata',
  judulLatihan: 'Latihan: Nyata atau Maya?',
  pengait:
    'Gambar wajahmu di cermin tidak bisa dipindahkan ke selembar kertas, sedekat apa pun kertasnya. Gambar jendela bisa jatuh tajam di kertas, cukup dengan sebuah kaca pembesar. Apa bedanya?',
  peraga: {
    label: 'Peraga: Dua Dunia, Satu Layar',
    pemicu: 'Panah terbalik terlihat tajam di layar. Layarnya disingkirkan. Apa yang terjadi dengan bayangan itu?',
    opsiTebakan: [
      { id: 'hilang', teks: 'Hilang, karena tidak ada lagi yang menangkapnya' },
      { id: 'pindah-dinding', teks: 'Pindah ke dinding di belakangnya, tetap tajam' },
      { id: 'tetap-ada', teks: 'Tetap ada di tempat yang sama, melayang di udara' },
      { id: 'jadi-maya', teks: 'Berubah menjadi bayangan maya' },
    ],
    umpanBalikTebakan: {
      hilang:
        'Wajar, karena kita biasanya hanya melihat bayangan seperti ini di layar atau di dinding. Tapi lihat asapnya: sinar dari ujung panah tetap bertemu di titik yang sama, dengan atau tanpa layar. Layar hanya menyebarkan cahaya itu ke matamu.',
      'pindah-dinding':
        'Cahaya memang sampai ke dinding, tapi lihat: di sana ia sudah menyebar lagi menjadi bercak kabur selebar sekitar 13 cm. Titik temunya tetap 30 cm dari lensa.',
      'tetap-ada': 'Tepat. Sinar tetap bertemu di udara, dan mata di jalur sinar melihat panah terbalik melayang di sana.',
      'jadi-maya':
        'Bayangan tidak berganti jenis hanya karena layarnya pergi. Jenisnya ditentukan oleh sinarnya, dan sinarnya tidak berubah. Kamu akan melihat bayangan maya sungguhan di Dunia 2.',
    },
    tombolUngkap: 'Singkirkan layar',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata bayangannya tetap ada, melayang',
    labelModel: 'Model: mata harus berada di jalur sinar yang menyebar dari titik temu itu.',
    tantangan:
      '(1) Di Dunia 2, coba tangkap bayangan panah di cermin dengan layar, di kedua posisi. (2) Kembali ke Dunia 1, geser panah sampai 5 cm dari kaca pembesar. Bisakah layar menangkap bayangannya sekarang? Apa yang dilihat mata lewat kaca pembesar?',
    dunia1: 'Dunia 1 · Kaca pembesar',
    dunia2: 'Dunia 2 · Cermin datar',
    labelKotakHitam: 'kaca pembesar (alat ini dibahas di Unit 4)',
    labelSkala: 'tinggi digambar 3× lebih besar',
    layar: 'Layar',
    layarMasuk: 'Pasang layar',
    asap: 'Asap',
    mata: 'Lihat dengan mata',
    jarakPanah: 'Jarak panah ke kaca pembesar',
    posisiLayar: 'Layar',
    layarTidak: 'tidak dipasang',
    layarBalik: 'di balik cermin, tepat di tempat bayangan',
    layarDepan: 'di depan cermin, di jalur pantulan',
    dinding: 'dinding',
    lensa: 'kaca pembesar',
    cermin: 'cermin',
    judulMata: 'Yang dilihat mata',
    lihat: {
      terhalang: 'Mata terhalang layar: yang terlihat hanya punggung layar.',
      terbalikMelayang: 'Panah terbalik melayang di udara, 30 cm dari lensa, tepat di tempat layar tadi.',
      tegakBesar: 'Panah tegak, 2 kali lebih tinggi, seolah berada 10 cm di kiri lensa.',
      tegakCermin: 'Panah tegak, sama besar, seolah 15 cm di balik cermin.',
    },
    layarTerima: {
      tajam: 'Layar: panah terbalik tajam, 2 cm.',
      kabur: 'Layar: hanya bercak terang yang kabur, tanpa gambar.',
      gelap: 'Layar: gelap total, padahal mata melihat panah tepat di situ.',
      rata: 'Layar: terang rata, tanpa gambar.',
    },
    bercakDinding: 'bercak kabur ≈ {w} cm',
    sudahDicoba: 'Sudah dicoba:',
    syarat: { balik: 'layar di balik cermin', depan: 'layar di depan cermin', lima: 'panah 5 cm + mata' },
    ringkasan: '{dunia}. {layar} {mata}',
  },
  sesudahPeraga: [
    'Saat layar disingkirkan, bayangan di Dunia 1 tidak hilang. Sinar dari ujung panah benar-benar bertemu di satu titik di udara, lalu menyebar lagi. Layar hanya menghamburkan cahaya itu supaya terlihat dari mana saja. Tanpa layar, mata di jalur sinar tetap melihat panah terbalik melayang. Inilah bayangan nyata: cahaya benar-benar melewati tempat itu. Gambar di kamera lubang jarum (lesson #7) juga nyata.',
    'Bayangan di cermin datar lain. Di balik cermin tidak ada cahaya sama sekali; sinar hanya seolah-olah berasal dari sana. Inilah bayangan maya. Layar tidak bisa menangkapnya, tapi mata melihatnya dengan jelas. Kaca pembesar yang didekatkan juga memberi bayangan maya.',
    'Jadi maya di sini bukan "tidak ada" seperti dalam "dunia maya". Bayangan maya terlihat jelas. Yang tidak ada hanyalah cahaya di tempat itu. Ujinya sederhana: bisakah layar menangkapnya?',
  ],
  description: 'Tebak dulu, singkirkan layarnya, lalu coba tangkap bayangan di dua dunia.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-nyata-maya',
      judul: 'Nyata atau Maya?',
      prompt:
        'Pasangkan setiap bayangan dengan jenisnya. Nyata: bisa ditangkap layar. Maya: terlihat, tapi tidak bisa ditangkap layar. Petunjuk: bayangkan kamu memegang selembar kertas di tempat bayangan itu.',
      golongan: [
        { id: 'nyata', teks: 'Nyata' },
        { id: 'maya', teks: 'Maya' },
      ],
      butir: [
        {
          id: 'cermin-mandi',
          teks: 'Wajahmu di cermin kamar mandi',
          kunci: 'maya',
          umpanBalik: { nyata: 'Mata melihatnya dengan jelas, tapi kertas di tempat itu tetap kosong. Terlihat belum berarti nyata.' },
        },
        {
          id: 'lubang-jarum',
          teks: 'Gambar lampu di kertas kamera lubang jarum',
          kunci: 'nyata',
          umpanBalik: { maya: 'Gambar ini sudah jatuh di layar atau kertas, jadi sinarnya benar-benar sampai ke sana. Itulah tanda bayangan nyata.' },
        },
        {
          id: 'bioskop',
          teks: 'Film di layar bioskop',
          kunci: 'nyata',
          umpanBalik: { maya: 'Gambar ini sudah jatuh di layar atau kertas, jadi sinarnya benar-benar sampai ke sana. Itulah tanda bayangan nyata.' },
        },
        {
          id: 'kolam',
          teks: 'Pohon terbalik di permukaan kolam yang tenang',
          kunci: 'maya',
          umpanBalik: {
            nyata:
              'Pohonnya memang terbalik, tapi cobalah menaruh kertas di "dalam" kolam: tidak ada gambar. Permukaan air adalah cermin datar, dan bayangannya ada di bawah permukaan, tempat cahaya pohon tidak pernah lewat.',
          },
        },
        {
          id: 'lup-dekat',
          teks: 'Huruf koran yang membesar saat dilihat lewat kaca pembesar dekat',
          kunci: 'maya',
          umpanBalik: { nyata: 'Mata melihatnya dengan jelas, tapi kertas di tempat itu tetap kosong. Terlihat belum berarti nyata.' },
        },
        {
          id: 'lup-jendela',
          teks: 'Gambar jendela di kertas, lewat kaca pembesar',
          kunci: 'nyata',
          umpanBalik: { maya: 'Gambar ini sudah jatuh di layar atau kertas, jadi sinarnya benar-benar sampai ke sana. Itulah tanda bayangan nyata.' },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-arti-maya',
      judul: 'Arti Kata "Maya"',
      prompt: 'Bayangan di cermin disebut "maya". Artinya…',
      opsi: [
        {
          id: 'ilusi',
          teks: 'Bayangannya tidak benar-benar ada, hanya tipuan otak',
          benar: false,
          miskonsepsi: 'mis.maya-berarti-tak-ada',
          umpanBalik:
            'Sehari-hari "maya" memang berarti tidak nyata, seperti "dunia maya". Di optika artinya lebih sempit: bayangan itu terlihat dan bisa difoto, hanya saja tidak ada cahaya yang lewat di tempatnya.',
        },
        { id: 'seolah', teks: 'Cahaya tidak benar-benar sampai ke titik itu; sinar hanya seolah-olah berasal dari sana', benar: true },
        {
          id: 'tegak',
          teks: 'Bayangannya tegak',
          benar: false,
          miskonsepsi: 'mis.maya-sama-tegak',
          umpanBalik: 'Bayangan cermin datar memang tegak, tapi tegak adalah sifat lain. "Maya" hanya menjawab satu hal: apakah sinarnya benar-benar bertemu di sana.',
        },
        {
          id: 'kecil',
          teks: 'Bayangannya lebih kecil dari bendanya',
          benar: false,
          umpanBalik: 'Bayangan cermin datar justru sama besar dengan bendanya. Ukuran tidak menentukan maya atau nyata.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-proyektor',
      judul: 'Film di Layar',
      prompt:
        'Di dalam proyektor, gambar kecil filmnya dipasang terbalik. Lensa proyektor membaliknya lagi, sehingga film di layar terlihat tegak. Film di layar itu bayangan…',
      opsi: [
        {
          id: 'maya-tegak',
          teks: 'Maya, karena tegak',
          benar: false,
          miskonsepsi: 'mis.maya-sama-tegak',
          umpanBalik:
            'Pada satu cermin atau satu lensa, bayangan maya memang biasanya tegak. Tapi tegak bukan ujinya. Film di layar bisa ditangkap layar, dan memang sedang ditangkap. Itu nyata.',
        },
        { id: 'nyata-layar', teks: 'Nyata, karena jatuh di layar', benar: true },
        {
          id: 'bukan-bayangan',
          teks: 'Bukan bayangan, hanya cahaya di layar',
          benar: false,
          umpanBalik:
            'Cahaya di layar itu tersusun menjadi gambar tajam karena sinar dari setiap titik film bertemu lagi di satu titik layar. Itu definisi bayangan nyata.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-bayangan-bayang',
      judul: 'Bayangan atau Bayang-bayang?',
      prompt: 'Kalimat mana yang memakai kedua kata dengan benar?',
      opsi: [
        {
          id: 'tertukar-1',
          teks: '"Bayang-bayang wajahku di cermin tersenyum, dan bayangan tubuhku memanjang di tanah sore hari."',
          benar: false,
          miskonsepsi: 'mis.bayangan-bayang-bayang',
          umpanBalik:
            'Sehari-hari keduanya memang sering dipertukarkan. Di fisika, bayang-bayang adalah daerah yang tidak kena cahaya (lesson #4), sedangkan bayangan dibentuk oleh cahaya yang dipantulkan atau dibelokkan (lesson #12, #13). Bayang-bayang tidak pernah tersenyum balik.',
        },
        { id: 'benar', teks: '"Bayangan wajahku di cermin tersenyum, dan bayang-bayang tubuhku memanjang di tanah sore hari."', benar: true },
        {
          id: 'sama',
          teks: 'Keduanya sama saja; kedua kata boleh dipertukarkan',
          benar: false,
          miskonsepsi: 'mis.bayangan-bayang-bayang',
          umpanBalik:
            'Sehari-hari keduanya memang sering dipertukarkan. Di fisika, bayang-bayang adalah daerah yang tidak kena cahaya (lesson #4), sedangkan bayangan dibentuk oleh cahaya yang dipantulkan atau dibelokkan (lesson #12, #13). Bayang-bayang tidak pernah tersenyum balik.',
        },
      ],
    },
  ],
  explanation:
    'Bayangan nyata terbentuk di tempat sinar benar-benar bertemu; layar yang dipasang di situ menangkap gambar tajam, dan tanpa layar pun mata di jalur sinar melihatnya melayang. Bayangan maya terbentuk di tempat sinar hanya seolah-olah berasal; tidak ada cahaya di sana, jadi layar tidak menangkap apa pun, walaupun mata melihatnya dengan jelas. Bayangan cermin datar selalu maya. Ujinya: bisakah layar menangkapnya?',
  eksperimenRumah: {
    langkah:
      '(1) Pegang selembar kertas putih di depan cermin, lalu di samping cermin. Bisakah wajahmu muncul di kertas? Kalau yang muncul hanya terang rata, itu cahaya pantulan, bukan bayangan wajahmu. (2) Siang hari, berdirilah di ujung kamar yang jauh dari jendela (minimal 3 m). Pegang kaca pembesar di antara jendela dan kertas, lalu majukan dan mundurkan sampai gambar jendela jatuh tajam di kertas. Kalau tidak punya kaca pembesar, kacamata baca (lensa plus) juga bisa; jaraknya ke kertas lebih jauh. Sebelum mencoba, tebak untuk masing-masing: akan muncul gambar atau tidak? Lalu perhatikan gambar jendelanya: tegak atau terbalik? Lihat pohon atau atap di gambar itu.',
    keselamatan:
      'Jangan pernah mengarahkan kaca pembesar ke Matahari, dan jangan pernah melihat Matahari lewat kaca pembesar: titik cahayanya bisa membakar kertas, kulit, dan mata. Pakai jendela atau lampu, bukan Matahari langsung.',
  },
} as const satisfies KontenLesson
