import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O23 (lesson #34, Unit 5): batas model paraksial & aberasi sferis.
 * Rezim HM+KE, kualitatif sepenuhnya (T02/T37 dihindari). DIAG korpus
 * gagal (palet tiga sinar tidak bisa menggambar aberasi) → PRED + PG.
 * Mesin: cermin bola sungguhan sinar.ts (`ideal: false`) vs paraksial.
 */
export const lessonO23 = {
  node: 'opt.O23',
  title: 'Aberasi Sferis',
  judulLatihan: 'Latihan: Di Mana Batas f = R/2?',
  pengait: 'Cahaya lampu jatuh miring ke secangkir susu atau kopi. Di permukaannya muncul garis terang melengkung dengan ujung yang runcing.',
  peraga: {
    label: 'Peraga: Cermin yang Diperlebar',
    pemicu: 'Cermin diperlebar dari sempit ke sangat lebar, sehingga lebih banyak cahaya tertangkap. Titik fokusnya…',
    opsiTebakan: [
      { id: 'tajam', teks: 'makin tajam dan makin terang' },
      { id: 'tetap', teks: 'tetap satu titik tajam di F, hanya lebih terang' },
      { id: 'kabur', teks: 'mulai kabur: sinar dari tepi memotong sumbu lebih dekat ke cermin' },
      { id: 'pindah', teks: 'pindah seluruhnya menjauhi cermin' },
    ],
    umpanBalikTebakan: {
      tajam: 'Lebih terang, ya: lebih banyak cahaya terkumpul. Tetapi perhatikan di mana sinar-sinar tepi memotong sumbu.',
      tetap: 'Itulah yang dijanjikan diagram sejak #32. Diagram itu memakai sinar dekat sumbu; sinar dari tepi cermin yang lebar belum pernah diuji.',
      kabur: 'Ya. Lihat bentuk yang dibuat sinar-sinar tepi itu bersama-sama.',
      pindah: 'Sinar dekat sumbu tetap bertemu di F. Yang berubah adalah sinar tepi, dan arahnya justru ke cermin.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata fokusnya mulai kabur',
    labelLebar: 'Lebar cermin',
    labelBukaan: 'Diafragma',
    bukaanPenuh: 'terbuka penuh',
    labelParaksial: 'Paraksial (hanya sinar dekat sumbu)',
    modelBola: 'model: bentuk bola sesungguhnya',
    modelParaksial: 'model: sinar dekat sumbu',
    labelGambar: 'Cermin cekung bola dengan berkas sejajar dari kiri',
    labelF: 'F',
    labelC: 'C',
    labelCangkir: 'cangkir dari atas',
    kaustik: 'Sinar-sinar tepi menumpuk menjadi garis terang melengkung yang ujung runcingnya di F: kaustik. Bentuk yang sama ada di cangkir.',
    langkahParaksial: 'Sekarang nyalakan sakelar paraksial, lalu matikan lagi.',
    tantangan: 'Kembalikan fokus yang tajam tanpa menyalakan sakelar paraksial.',
    tercapai: 'Bercak kembali kecil. Tapi cahaya yang terkumpul juga berkurang.',
    labelBercak: 'Lebar bercak di F',
    ringkasan: {
      lebar: 'Lebar cermin',
      bercak: 'lebar bercak di F',
    },
  },
  sesudahPeraga: [
    'Rumus f = R/2 dan semua diagram sejak #32 memakai sebuah model: hanya sinar yang dekat sumbu. Untuk sinar seperti itu, cermin bola memang mengumpulkan cahaya hampir tepat di F. Makin jauh sinar dari sumbu, makin dekat ke cermin ia memotong sumbu. Pada cermin yang lebar, sinar-sinar tepi tidak lagi bertemu di satu titik; mereka menumpuk menjadi garis terang melengkung yang ujungnya di F. Kekaburan ini disebut aberasi sferis.',
    'Ini bukan cacat pabrik: cermin bola yang sempurna pun begitu, karena bentuknya bola. Dinding cangkir adalah cermin cekung melingkar, dan garis terang di permukaan kopi adalah kaustik yang sama. Jadi "f = R/2" tidak salah. Ia makin tepat makin dekat ke sumbu, bukan "hampir benar di mana-mana". Reflektor senter dan cermin teleskop yang baik dibuat berbentuk parabola, yang mengumpulkan semua sinar sejajar tepat di satu titik.',
  ],
  description: 'Tebak dulu, perlebar cerminnya, bandingkan dengan model paraksial, lalu kembalikan fokus yang tajam.',
  latihan: [
    {
      kind: 'pg',
      id: 'pg-sinar-tepi',
      judul: 'Sinar Tepi',
      prompt: 'Sinar sejajar sumbu yang mengenai tepi cermin bola yang lebar memotong sumbu…',
      opsi: [
        {
          id: 'tepat-f',
          teks: 'tepat di F',
          benar: false,
          miskonsepsi: 'mis.cermin-cekung-fokus-eksak',
          umpanBalik: 'F = R/2 hanya tepat untuk sinar dekat sumbu. Di peraga, sinar tepi memotong sumbu makin dekat ke cermin.',
        },
        { id: 'lebih-dekat', teks: 'lebih dekat ke cermin daripada F', benar: true },
        {
          id: 'lebih-jauh',
          teks: 'lebih jauh dari cermin daripada F',
          benar: false,
          miskonsepsi: 'mis.arah-aberasi',
          umpanBalik: 'Arahnya terbalik: sinar tepi dibelokkan lebih tajam, jadi memotong sumbu lebih awal.',
        },
        {
          id: 'tidak-pernah',
          teks: 'tidak pernah memotong sumbu',
          benar: false,
          miskonsepsi: 'mis.arah-aberasi',
          umpanBalik: 'Lihat lagi peraganya: setiap sinar tepi berbalik ke arah sumbu dan memotongnya, hanya lebih dekat ke cermin daripada F.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-status-rumus',
      judul: 'Status Rumus f = R/2',
      prompt: 'Kalau cermin bola tidak memfokuskan semua sinar di satu titik, kenapa rumus f = R/2 tetap dipakai?',
      opsi: [
        { id: 'dekat-sumbu', teks: 'rumus itu tepat untuk sinar dekat sumbu, dan makin tepat makin dekat ke sumbu', benar: true },
        {
          id: 'asal-rapi',
          teks: 'rumus itu benar di mana-mana, asal cermin dibuat rapi',
          benar: false,
          miskonsepsi: 'mis.kabur-cacat-pembuatan',
          umpanBalik: 'Mesin di peraga memakai bola yang sempurna, dan tetap kabur. Kaburnya datang dari bentuk bola, bukan dari kerapian.',
        },
        {
          id: 'dibuang',
          teks: 'rumus itu salah dan seharusnya dibuang',
          benar: false,
          miskonsepsi: 'mis.model-salah-dibuang',
          umpanBalik: 'Untuk cermin yang sempit, rumus itu meleset kurang dari 1 %. Model yang punya batas jelas tetap berguna di dalam batasnya.',
        },
        {
          id: 'lensa',
          teks: 'rumus itu hanya berlaku untuk lensa',
          benar: false,
          miskonsepsi: 'mis.model-salah-dibuang',
          umpanBalik: 'f = R/2 justru rumus cermin (#32). Yang jadi soal bukan jenis alatnya, tetapi seberapa jauh sinar dari sumbu.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-cangkir',
      judul: 'Ujung Kaustik di Cangkir',
      prompt: 'Sebuah cangkir berjari-jari 4 cm disinari lampu yang jauh dari samping. Ujung runcing garis terang di permukaan kopi kira-kira berada…',
      opsi: [
        {
          id: 'dinding',
          teks: 'menempel di dinding cangkir',
          benar: false,
          miskonsepsi: 'mis.fokus-di-cermin',
          umpanBalik: 'Dinding adalah cerminnya. Sinar pantul berkumpul di depan cermin, di F, setengah jalan ke pusat cangkir.',
        },
        { id: 'dua-cm', teks: 'sekitar 2 cm dari dinding yang memantulkan, di tengah antara dinding dan pusat cangkir', benar: true },
        {
          id: 'pusat',
          teks: 'tepat di pusat cangkir',
          benar: false,
          miskonsepsi: 'mis.fokus-di-C',
          umpanBalik: 'Pusat cangkir adalah C. Ujung kaustik ada di F, setengah jalan ke C.',
        },
        {
          id: 'luar',
          teks: 'di luar cangkir',
          benar: false,
          miskonsepsi: 'mis.fokus-di-balik-cermin',
          umpanBalik: 'Cahaya dipantulkan ke dalam cangkir, ke sisi datangnya. Titik kumpulnya ada di dalam, di F.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-reflektor',
      judul: 'Reflektor Senter',
      prompt: 'Senter yang berkasnya rapi dan lurus memakai reflektor berbentuk…',
      opsi: [
        {
          id: 'bola',
          teks: 'bola, karena f = R/2',
          benar: false,
          miskonsepsi: 'mis.cermin-cekung-fokus-eksak',
          umpanBalik: 'Bola hanya rapi dekat sumbu. Reflektor senter lebar, jadi bagian tepinya akan menyebarkan berkas.',
        },
        { id: 'parabola', teks: 'parabola, karena semua sinar dari titik fokusnya dipantulkan sejajar, sedekat atau sejauh apa pun dari sumbu', benar: true },
        {
          id: 'datar',
          teks: 'bidang datar',
          benar: false,
          miskonsepsi: 'mis.cermin-lengkung-seperti-datar',
          umpanBalik: 'Cermin datar memantulkan cahaya bohlam tetap menyebar, seperti datang dari bayangan bohlam di balik cermin. Berkasnya tidak akan lurus.',
        },
        {
          id: 'apa-saja',
          teks: 'bentuk apa pun sama saja',
          benar: false,
          miskonsepsi: 'mis.bentuk-tak-penting',
          umpanBalik: 'Peraga tadi menunjukkan sebaliknya: bentuk bola saja sudah membuat sinar tepi meleset. Bentuk menentukan ke mana setiap sinar dipantulkan.',
        },
      ],
    },
  ],
  explanation:
    'Cermin bola memantulkan setiap sinar dengan hukum yang sama (normal = jari-jari), tetapi sinar sejajar setinggi h memotong sumbu sejauh R − R/(2 cos θ) dari puncak, dengan sin θ = h/R. Untuk h kecil itu hampir tepat R/2; untuk h = 0,6R hanya 0,375R. Model paraksial (f = R/2) tepat dalam batasnya; di luar batas itu muncul aberasi sferis. Cermin bisa dipersempit atau diberi diafragma, dengan harga cahaya yang lebih sedikit; atau dibuat parabola.',
  eksperimenRumah: {
    langkah:
      'Siapkan cangkir, mangkuk logam, atau gelas berisi susu atau kopi (dinding dalam yang mengilap lebih baik; cincin logam di atas kertas putih juga bisa) dan senter HP. Agak gelapkan ruangan. Pegang senter setinggi bibir cangkir, miring ke bawah sedikit, sejauh mungkin (paling tidak 1 m) dari samping. Lihat permukaan susu atau dasar cangkir: bentuknya garis lengkung berujung runcing, lingkaran, atau satu titik? Perkirakan jarak ujungnya dari dinding dibagi jari-jari cangkir (wajar 0,3–0,7). Lalu dekatkan senter perlahan: ujungnya menjauhi dinding, mendekati, atau diam? Sesuai #23, sumber yang dekat membuat titik temu menjauhi cermin.',
    keselamatan: 'Jangan memakai minuman panas di dekat anak kecil. Jangan arahkan senter HP ke mata. Pakai lampu atau senter, bukan pantulan matahari.',
  },
} as const satisfies KontenLesson
