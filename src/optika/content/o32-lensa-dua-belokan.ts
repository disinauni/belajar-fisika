import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O32 (lesson #22, Unit 4 Lensa): lensa sebagai dua permukaan bias.
 * Lapisan model `opt-tipis` dinyatakan di sini (sakelar dua permukaan ↔
 * satu bidang tipis). Naskah: 07-naskah-unit-3-5.md §3 #22.
 */
export const lessonO32 = {
  node: 'opt.O32',
  title: 'Lensa Adalah Dua Belokan',
  judulLatihan: 'Latihan: Dua Belokan, Satu Lensa',
  pengait:
    'Sepotong kaca yang tengahnya tebal mengumpulkan sinar matahari. Di dalam akuarium, ada gelembung udara dengan bentuk yang persis sama.',
  peraga: {
    label: 'Peraga: Bentuk yang Sama, Isi yang Berbeda',
    pemicu:
      'Isi bentuk itu diganti udara, jadi bentuknya sama persis tetapi sekarang berupa gelembung udara di dalam air. Berkas sejajar yang melewatinya akan…',
    opsiTebakan: [
      { id: 'lebih-kuat', teks: 'mengumpul lebih kuat, karena bentuknya cembung' },
      { id: 'sama', teks: 'mengumpul sama seperti kaca' },
      { id: 'menyebar', teks: 'menyebar' },
      { id: 'lurus', teks: 'lurus, karena udara tidak membelokkan' },
    ],
    umpanBalikTebakan: {
      'lebih-kuat':
        'Wajar, karena "cembung berarti mengumpulkan" sering dihafal. Tapi lihat setiap permukaan: dari air ke udara, sinar menjauhi normal. Kedua belokan berbalik arah, jadi berkas mekar.',
      sama: 'Bentuknya memang sama persis. Tapi arah belokan di setiap permukaan bergantung pada pasangan bahan, dan air-ke-udara berbelok ke arah sebaliknya dari air-ke-kaca.',
      menyebar: 'Tepat. Bentuk cembung yang sama, berisi udara di dalam air, menyebarkan cahaya.',
      lurus:
        'Udara memang "kosong" dibanding kaca, tapi yang membelokkan adalah batasnya: setiap kali cahaya pindah dari air ke udara atau sebaliknya, ia berbelok.',
    },
    labelIsi: 'Isi bentuk:',
    isi: { kaca: 'kaca', air: 'air', udara: 'udara' },
    ajakanUdara: 'Sekarang ganti isinya dengan udara.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata berkasnya menyebar',
    sesudahAir: 'Isi air di dalam air: tidak ada batas, tidak ada belokan. Bentuknya seolah menghilang.',
    labelModelDua: 'Model: dua permukaan, Snell dihitung eksak di setiap batas.',
    labelModelTipis: 'Model: satu bidang tipis, setiap sinar berbelok sekali di garis tengah.',
    tahapKedua: 'Kuras akuariumnya: lensa kaca sekarang dikelilingi udara. Lalu bandingkan dua cara menggambar lensa yang sama.',
    tombolKuras: 'Kuras akuarium',
    saklarTipis: 'Satu bidang tipis',
    sudahDicoba: 'Sudah dicoba:',
    sudahModel: 'model dibalik',
    namaAir: 'air',
    namaUdara: 'udara',
    ringkasan: {
      isiKaca: 'Isi kaca di dalam air: berkas mengumpul pelan jauh di kanan.',
      isiAir: 'Isi air di dalam air: berkas lurus, tidak berbelok.',
      isiUdara: 'Isi udara di dalam air: berkas menyebar.',
      kering: 'Akuarium dikuras: lensa kaca di udara mengumpulkan berkas dekat di kanan.',
    },
    khusus: {
      'diag-dua-permukaan': {
        prompt:
          'Satu sinar sejajar sumbu, di atas sumbu, masuk ke lensa kaca tebal-di-tengah yang dikelilingi udara. Pasang normal di kedua permukaan, lalu pilih arah belokan di permukaan masuk dan di permukaan keluar.',
        judulGambar: 'Penampang lensa kaca di udara dengan satu sinar dan normal yang kamu pasang',
        permukaan1: 'Permukaan masuk (udara → kaca)',
        permukaan2: 'Permukaan keluar (kaca → udara)',
        labelNormal: 'Normal',
        labelBelok: 'Belokan',
        normal: {
          'ke-pusat': 'miring, menuju pusat lengkungan',
          mendatar: 'mendatar, sejajar sumbu',
          tegak: 'tegak, sejajar garis tengah lensa',
        },
        belok: {
          'mendekati-normal': 'mendekati normal',
          'menjauhi-normal': 'menjauhi normal',
          lurus: 'lurus',
          'tidak-ada': 'tidak ada (dipantulkan semua)',
        },
        periksa: 'Periksa',
        tepat: 'Tepat! Masuk kaca mendekati normal, keluar ke udara menjauhi normal. Hasil akhirnya: sinar menuju sumbu.',
        bukanSumbu: 'Lihat ke mana sinarmu akhirnya pergi.',
        pesan: {
          'normal-kosong': 'Pasang dulu normal di kedua permukaan.',
          'normal-mendatar': 'Pada permukaan lengkung, normal tegak lurus pada permukaan di titik itu, jadi ia miring, mengarah ke pusat lengkungan.',
          'normal-tegak': 'Garis tegak itu sejajar garis tengah lensa, bukan tegak lurus pada permukaan lengkung. Normal mengarah ke pusat lengkungan.',
          'belok-kosong': 'Pilih belokan di kedua permukaan.',
          'belok1-menjauhi': 'Di permukaan pertama cahaya masuk dari udara ke kaca, seperti udara ke air di #16: mendekati normal.',
          'belok1-lurus': 'Sinar ini tidak datang tegak lurus pada permukaan (normalnya miring), jadi ia berbelok.',
          'belok1-tidak-ada': 'Dari udara ke kaca, cahaya selalu bisa masuk. Pemantulan sempurna hanya terjadi dari bahan rapat ke renggang.',
          'belok2-mendekati': 'Di permukaan kedua cahaya keluar dari kaca ke udara: menjauhi normal, seperti air ke udara di #16.',
          'belok2-lurus': 'Normal di permukaan kedua juga miring terhadap sinar, jadi sinar berbelok lagi saat keluar.',
          'belok2-tidak-ada': 'Sudutnya terhadap normal di sini masih kecil, jauh di bawah sudut kritis kaca, jadi cahaya keluar.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Lensa tidak punya "daya tarik" untuk cahaya. Yang terjadi hanyalah dua pembiasan berurutan: sekali saat masuk, sekali saat keluar. Di kaca yang dikelilingi udara, kedua belokan mendorong sinar ke arah sumbu, jadi berkas mengumpul. Di gelembung udara yang dikelilingi air, kedua belokan berbalik arah, jadi berkas menyebar, padahal bentuknya sama. Di bentuk berisi air yang dikelilingi air, tidak ada batas, tidak ada belokan.',
    'Jadi "cembung" dan "cekung" hanya bentuk; efeknya ditentukan oleh bentuk dan pasangan bahan. Mulai lesson berikutnya kita memakai penyederhanaan: lensa dianggap tipis, dua belokan digabung menjadi satu belokan di garis tengah. Kamu baru saja melihat bahwa hasilnya hampir sama. Ini model, bukan kenyataan, dan ia berlaku selama lensanya tipis dibanding jaraknya.',
  ],
  description: 'Tebak dulu, ganti isi lensanya, lalu bandingkan dua cara menggambar lensa.',
  latihan: [
    { kind: 'khusus', id: 'diag-dua-permukaan', judul: 'Dua Permukaan, Dua Belokan' },
    {
      kind: 'cocok',
      id: 'cocok-bentuk',
      judul: 'Bentuk dan Efeknya',
      prompt: 'Cocokkan bentuk lensa kaca (di udara) dengan efeknya pada berkas sejajar.',
      golongan: [
        { id: 'mengumpulkan', teks: 'mengumpulkan' },
        { id: 'menyebarkan', teks: 'menyebarkan' },
      ],
      butir: [
        { id: 'bikonveks', teks: 'Tebal di tengah, kedua sisi cembung', kunci: 'mengumpulkan' },
        { id: 'datar-cembung', teks: 'Datar–cembung', kunci: 'mengumpulkan' },
        { id: 'bikonkaf', teks: 'Tipis di tengah, kedua sisi cekung', kunci: 'menyebarkan' },
        { id: 'datar-cekung', teks: 'Datar–cekung', kunci: 'menyebarkan' },
        {
          id: 'sabit',
          teks: 'Melengkung seperti bulan sabit, lebih tebal di tengah',
          kunci: 'mengumpulkan',
          umpanBalik: {
            menyebarkan: 'Ukur ketebalannya, bukan lengkungannya. Lebih tebal di tengah daripada di tepi → mengumpulkan (bila kaca di udara).',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-kaca-di-air',
      judul: 'Kaca Pembesar di Akuarium',
      prompt: 'Kaca pembesar dicelupkan ke dalam akuarium. Berkas sejajar yang melewatinya di dalam air akan…',
      opsi: [
        {
          id: 'sama-kuat',
          teks: 'mengumpul sama kuat seperti di udara',
          benar: false,
          miskonsepsi: 'mis.f-sifat-kaca-saja',
          umpanBalik:
            'Kekuatan lensa tergantung selisih kaca dengan sekitarnya. Kaca 1,50 di air 1,33 berselisih jauh lebih kecil daripada kaca di udara.',
        },
        { id: 'lebih-lemah', teks: 'masih mengumpul, tapi lebih lemah (titik fokus lebih jauh)', benar: true },
        {
          id: 'menyebar',
          teks: 'menyebar',
          benar: false,
          miskonsepsi: 'mis.bentuk-menentukan-efek',
          umpanBalik: 'Menyebar terjadi bila isinya ber-n lebih kecil dari sekitarnya, seperti gelembung udara. Kaca masih lebih besar dari air.',
        },
        {
          id: 'lebih-kuat',
          teks: 'mengumpul lebih kuat',
          benar: false,
          miskonsepsi: 'mis.f-sifat-kaca-saja',
          umpanBalik: 'Air membuat selisih bahan mengecil, bukan membesar. Belokan di setiap permukaan menjadi lebih lemah, jadi titik fokus menjauh.',
        },
      ],
    },
  ],
  explanation:
    'Lensa bekerja lewat dua pembiasan: masuk dan keluar. Kaca di udara yang tebal di tengah membuat kedua belokan mengarahkan sinar ke sumbu, jadi berkas mengumpul. Bentuk yang sama berisi udara di dalam air menyebarkan berkas, dan bentuk berisi air di dalam air tidak membelokkan sama sekali. Kekuatan lensa tergantung selisih bahan lensa dengan sekitarnya. Model lensa tipis menggabung dua belokan menjadi satu di garis tengah; hasilnya hampir sama selama lensanya tipis.',
  eksperimenRumah: {
    langkah:
      'Siapkan gelas bening silinder berisi air dan kertas bertulisan panah "→". Taruh kertas 10–20 cm di belakang gelas, lalu lihat panah lewat gelas sambil memundurkan kertas pelan-pelan. Pada jarak tertentu panah berbalik arah. Catat: apakah panah berbalik, dan pada jarak berapa (wajarnya 3–15 cm untuk gelas berdiameter 6–8 cm).',
    keselamatan:
      'Gelas kaca bisa pecah; gelas plastik bening lebih aman. Jangan menaruh gelas berisi air di bawah matahari langsung di dekat kertas atau kain: gelas silinder bisa memfokuskan cahaya dan memanaskannya.',
  },
} as const satisfies KontenLesson
