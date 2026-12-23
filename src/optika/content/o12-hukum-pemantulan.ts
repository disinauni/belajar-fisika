import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekPasangGaris } from '../lib/diag-cermin.js'

/**
 * Node O12: hukum pemantulan i = r, rezim KE→HM ZO-2. Lesson #11 v1.
 * Instrumen: DIAG pasang-garis snap 5° (arah sinar pantul sebagai
 * relasi, eksak), NUM+sat (°), PG. Peraga: cermin yang bisa diputar;
 * tebakan TebakAngka "cermin 10° → berkas 20°".
 */
export const lessonO12 = {
  node: 'opt.O12',
  title: 'Hukum Pemantulan',
  judulLatihan: 'Latihan: Hukum Pemantulan',
  pengait: 'Pantulan matahari dari kaca jam tangan bisa kamu jalankan di dinding hanya dengan memutar pergelangan tangan sedikit.',
  peraga: {
    label: 'Peraga: Cermin yang Bisa Diputar',
    pemicu: 'Cermin diputar 10°. Berkas pantul di dinding berpindah berapa derajat?',
    opsiTebakan: [5, 10, 20, 40],
    kunciTebakan: 20,
    umpanBalikTebakan: {
      '5': 'Berkasnya bergerak lebih cepat dari cermin, tapi tidak sebanyak itu. Perhatikan sudut datang dan sudut pantul saat cermin berputar.',
      '10': 'Masuk akal kalau pantulan berputar bersama cermin. Tapi lihat busurnya: memutar cermin 10° memutar normal 10°, sehingga sudut datang berubah 10° dan sudut pantul berubah 10°. Dua perubahan bertumpuk.',
      '20': 'Tepat. Memutar cermin 10° menggeser berkas pantul 20°.',
      '40': 'Berkasnya bergerak lebih cepat dari cermin, tapi tidak sebanyak itu. Perhatikan sudut datang dan sudut pantul saat cermin berputar.',
    },
    tombolUngkap: 'Putar cermin 10°',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata berkasnya pindah 20°',
    tantangan: 'Putar cermin supaya pantulannya mengenai stiker A, lalu stiker B. Perhatikan dua angka di busur setiap kali.',
    pertanyaanAkhir: 'Apa yang sama pada kedua angka di busur, apa pun posisi cerminnya?',
    labelCermin: 'Cermin',
    putarKiri: 'Putar cermin berlawanan arah jarum jam',
    putarKanan: 'Putar cermin searah jarum jam',
    stiker: 'stiker',
    sudahKena: 'Sudah dikenai:',
    jejakLama: 'tadi',
    labelDatang: 'datang',
    labelPantul: 'pantul',
    labelDinding: 'dinding',
    ringkasan: 'Cermin diputar {d}° dari mendatar. Sudut datang {i}°, sudut pantul {r}°. Berkas di dinding pada {b}°.',
  },
  sesudahPeraga: [
    'Di setiap posisi cermin, dua angka di busur selalu sama. Inilah hukum pemantulan: sudut pantul sama dengan sudut datang, keduanya diukur dari normal, dan sinar pantul berada di sisi lain normal. Satu hal lagi yang mudah terlewat: sinar datang, normal, dan sinar pantul selalu terletak pada satu bidang datar yang sama. Pantulan tidak pernah "melenceng" keluar dari bidang itu.',
    'Hukum ini menjelaskan kejutan tadi. Memutar cermin 10° memutar normalnya 10°. Sudut datang berubah 10°, sudut pantul ikut berubah 10°, jadi berkas pantul berpindah 20°. Itulah kenapa pantulan jam tangan berlari secepat itu di dinding.',
    'Hukum yang sama berlaku di tembok bercat dan foil kusut dari lesson #6. Setiap potongan kecilnya mematuhi i = r terhadap normalnya sendiri. Normalnya saja yang menghadap ke mana-mana.',
  ],
  description: 'Tebak dulu, lalu putar cermin dan arahkan pantulannya ke dua stiker.',
  latihan: [
    { kind: 'khusus', id: 'diag-sinar-pantul', judul: 'Putar Sinar Pantul' },
    {
      kind: 'num-satuan',
      id: 'num-antar-sinar',
      judul: 'Sudut di Antara Dua Sinar',
      prompt: 'Sinar datang membentuk sudut 28° dengan permukaan cermin. Berapa sudut antara sinar datang dan sinar pantul?',
      placeholder: 'mis. 90°',
      soal: {
        nilai: 124,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0.5,
        modeSatuan: 'ketat',
        satuanDiterima: ['°', 'derajat', 'deg'],
        jebakan: [
          {
            nilai: 56,
            miskonsepsi: 'mis.sudut-ke-permukaan',
            pesan: 'Kamu menggandakan 28°, tapi 28° diukur dari permukaan. Ubah dulu ke sudut datang dari normal.',
          },
          { nilai: 62, miskonsepsi: 'mis.sudut-datang-antar-sinar', pesan: '62° adalah sudut datang. Sudut di antara kedua sinar adalah sudut datang ditambah sudut pantul.' },
          { nilai: 152, miskonsepsi: 'mis.sudut-tumpul', pesan: 'Itu 180° dikurangi 28°. Coba gambar normalnya dulu.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-tembok',
      judul: 'Tembok Bercat',
      prompt: 'Apakah hukum "sudut pantul = sudut datang" berlaku untuk tembok bercat?',
      opsi: [
        {
          id: 'hanya-cermin',
          teks: 'Tidak, hanya untuk cermin',
          benar: false,
          miskonsepsi: 'mis.hukum-hanya-cermin',
          umpanBalik:
            'Tembok memang tidak terlihat seperti cermin, jadi wajar kalau dikira tidak mematuhi hukumnya. Ingat foil kusut di lesson #6: setiap potongannya cermin kecil.',
        },
        { id: 'per-titik', teks: 'Berlaku di setiap titik kecil, tapi normal di tiap titik menghadap arah berbeda karena permukaannya kasar', benar: true },
        {
          id: 'seperti-cermin',
          teks: 'Berlaku, jadi tembok seharusnya memantulkan seperti cermin',
          benar: false,
          miskonsepsi: 'mis.hukum-berarti-teratur',
          umpanBalik: 'Hukumnya berlaku, tapi pada normal setiap titik. Kalau normalnya menghadap ke mana-mana, pantulannya juga.',
        },
      ],
    },
  ],
  explanation:
    'Hukum pemantulan: sudut pantul sama dengan sudut datang, keduanya diukur dari normal; sinar pantul berada di sisi lain normal; dan sinar datang, normal, serta sinar pantul terletak pada satu bidang. Karena memutar cermin memutar normalnya, berkas pantul berputar dua kali sudut putaran cermin. Hukum ini berlaku di setiap titik permukaan apa pun, terhadap normal titik itu sendiri.',
  eksperimenRumah: {
    langkah:
      'Ulangi susunan busur kertas dan senter bercelah. Kali ini, bandingkan sudut datang dan sudut pantul untuk tiga arah senter; selisih tiap pasangan 5° atau kurang berarti cocok dengan hukum. Kalau selisihnya lebih besar, periksa apakah cermin berdiri tegak lurus kertas dan garis nol busur tepat di normal. Lalu putar cermin sedikit (tandai posisi lama dengan pensil) dan lihat berapa jauh berkas pantulnya berpindah.',
    keselamatan: 'Jangan memantulkan cahaya matahari dengan cermin atau jam tangan ke wajah orang, ke jalan, atau ke pengendara.',
  },
} as const satisfies KontenLesson

export const diagO12 = {
  prompt: 'Cermin miring 30° dari lantai, normal sudah terpasang. Sinar datang membentuk sudut 40° dengan normal. Putar sinar pantul ke arah yang benar.',
  judulSvg: 'Cermin miring 30° dengan normal dan sinar datang 40° dari normal',
  putarKiri: 'Putar sinar pantul berlawanan arah jarum jam',
  putarKanan: 'Putar sinar pantul searah jarum jam',
  periksa: 'Periksa',
  tepat: 'Tepat! Sudut pantul 40°, di sisi lain normal.',
  petunjuk: 'Busur: sinar pantulmu {x}° dari normal.',
  labelGaris: 'sinar pantul',
  labelCahaya: 'datang',
  spek: {
    kind: 'pasang-garis',
    langkah: 5,
    kunci: 80,
    kosakataTertutup: ['normal', 'sinar-datang', 'sinar-pantul'],
    dimensiDinilai: ['arah'],
    meleset: [
      {
        arah: 20,
        kode: 'simetri-vertikal',
        miskonsepsi: 'mis.normal-selalu-vertikal',
        pesan: 'Pantulanmu simetris terhadap garis tegak, bukan terhadap normal. Cerminnya miring, jadi cerminkan sinar terhadap normal yang miring itu.',
      },
      { arah: 340, kode: 'menembus', miskonsepsi: 'mis.cahaya-menembus-cermin', pesan: 'Cahaya tidak menembus cermin; ia berbalik di sisi yang sama dengan sinar datang.' },
      { arah: 260, kode: 'menembus', miskonsepsi: 'mis.cahaya-menembus-cermin', pesan: 'Cahaya tidak menembus cermin; ia berbalik di sisi yang sama dengan sinar datang.' },
      { arah: 160, kode: 'balik-asal', pesan: 'Sinar kembali ke asalnya hanya kalau sudut datangnya 0°. Di sini 40°, jadi sinar pantul ada di sisi lain normal.' },
    ],
    pesanLainnya: 'Ukur dari normal: sudut pantul harus sama dengan sudut datang, 40°, di sisi lain normal.',
  },
} as const satisfies { readonly spek: SpekPasangGaris } & Readonly<Record<string, unknown>>
