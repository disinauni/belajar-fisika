import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Lesson #16 v1: node O25 (naskah 07 §2 #16). Arah pembelokan diukur
 * terhadap normal dan ditentukan oleh PASANGAN bahan. Rezim KE, nol angka
 * (n belum dikenalkan). Peraga: akuarium dua lapis, laser tetap 35°.
 */
export const lessonO25 = {
  node: 'opt.O25',
  title: 'Mendekati atau Menjauhi Garis Normal?',
  judulLatihan: 'Latihan: Ke Mana Sinar Berbelok?',
  pengait: 'Seberkas cahaya laser menembus kolam air dan masuk ke lapisan bahan lain di bawahnya. Bahan bawah itu bisa kamu ganti-ganti.',
  peraga: {
    label: 'Peraga: Akuarium Dua Lapis',
    pemicu: 'Bahan bawah diganti menjadi udara (seperti gelembung besar di dasar akuarium). Dibandingkan sinar datang, sinar di udara akan…',
    opsiTebakan: [
      { id: 'mendekati', teks: 'Membelok mendekati garis normal' },
      { id: 'menjauhi', teks: 'Membelok menjauhi garis normal' },
      { id: 'lurus', teks: 'Lurus, tidak berbelok' },
      { id: 'memantul', teks: 'Memantul seluruhnya kembali ke air' },
    ],
    umpanBalikTebakan: {
      mendekati: 'Banyak yang ingat "cahaya masuk air mendekati normal" lalu memakainya untuk semua kasus. Di sini kebalikannya: dari air ke udara, sinar mekar menjauhi normal.',
      menjauhi: 'Tepat. Dari air ke udara, sinar menjauhi normal.',
      lurus: 'Udara memang terasa "bukan apa-apa". Tapi bagi cahaya, udara bahan yang berbeda dari air, dan batasnya membelokkan sinar: menjauhi normal.',
      memantul: 'Itu bisa terjadi, dan akan kamu temui di lesson lain, tapi hanya pada sudut yang jauh lebih miring. Pada 35°, sinar masih keluar ke udara, menjauhi normal.',
    },
    tombolNyala: 'Nyalakan laser',
    belumTebak: 'Tebak dulu, baru nyalakan laser.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Sinar menjauhi normal',
    labelModel: 'Model: sudut datang tetap 35°; sudut yang digambar dihitung dari bahan sungguhan.',
    labelBahan: 'Bahan lapisan bawah',
    bahan: {
      udara: 'udara',
      minyak: 'minyak goreng',
      air: 'air',
      berlian: 'berlian',
      kaca: 'kaca',
    },
    lapisanAtas: 'air',
    labelNormal: 'normal',
    labelSemula: 'arah semula',
    arah: {
      'mendekati-normal': 'sinar mendekati normal',
      'menjauhi-normal': 'sinar menjauhi normal',
      lurus: 'sinar lurus, tidak berbelok',
      'tidak-ada': 'sinar dipantulkan semua',
    },
    tantangan: 'Tantangan: temukan bahan yang membuat laser tidak berbelok sama sekali.',
    sudahDicoba: 'Bahan yang sudah dicoba:',
    syaratSelesai: 'Coba setidaknya empat bahan.',
    diagram: {
      'sb-udara-kaca': {
        prompt: 'Laser datang dari udara ke balok kaca dengan sudut datang 40°. Pasang garis normal, lalu pilih sinar bias yang benar.',
        asal: 'udara',
        tujuan: 'kaca',
        sudut: 40,
        kunci: 'mendekati-normal',
        arah: 'turun',
        umpanBalik: {
          'menjauhi-normal': 'Udara ke kaca kebalikan dari air ke udara yang tadi kamu lihat menjauhi normal. Balik arah jalannya.',
          lurus: 'Udara dan kaca adalah dua bahan berbeda, jadi di batasnya ada belokan. Di peraga, hanya air ke air yang lurus.',
          'tidak-ada': 'Cahaya selalu bisa masuk dari udara ke kaca; tidak ada yang memaksanya memantul semua.',
        },
      },
      'sb-kaca-udara': {
        prompt: 'Sinar yang sama keluar dari sisi bawah balok kaca ke udara (sudut datang di dalam kaca 25°). Pilih sinar keluarnya.',
        asal: 'kaca',
        tujuan: 'udara',
        sudut: 25,
        kunci: 'menjauhi-normal',
        arah: 'turun',
        umpanBalik: {
          'mendekati-normal': 'Pindah ke bahan yang membelokkan lebih lemah (udara) berarti menjauhi normal.',
          lurus: 'Kaca dan udara berbeda, jadi sinar berbelok di batasnya, seperti air ke udara di peraga.',
          'tidak-ada': 'Pada 25° sinar masih bisa keluar, seperti laser di peraga yang keluar dari air ke udara.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Arah belokan tidak ditentukan oleh "masuk" atau "keluar", dan tidak ditentukan oleh permukaannya. Ia ditentukan oleh pasangan bahan, dan diukur terhadap garis normal, bukan terhadap permukaan. Dari air ke udara, cahaya menjauhi normal. Dari air ke kaca atau berlian, ia mendekati normal, dan berlian membelokkannya paling banyak. Dari air ke air tidak ada belokan, karena sebenarnya tidak ada batas.',
    'Kalau laser diarahkan tegak lurus permukaan, sepanjang garis normal itu sendiri, ia juga tidak berbelok, bahan apa pun di bawahnya. Satu cara mengingat yang tidak perlu dihafal: jalannya cahaya bisa dibalik. Kalau dari air ke udara menjauhi normal, maka dari udara ke air pasti mendekati normal, lewat jalan yang sama persis.',
  ],
  description: 'Tebak dulu, nyalakan laser, lalu ganti-ganti bahan lapisan bawah.',
  latihan: [
    { kind: 'khusus', id: 'sb-udara-kaca', judul: 'Udara ke Kaca' },
    { kind: 'khusus', id: 'sb-kaca-udara', judul: 'Kaca ke Udara' },
    {
      kind: 'pg',
      id: 'pg-tegak',
      judul: 'Sinar Tegak Lurus',
      prompt: 'Senter diarahkan tegak lurus ke permukaan kolam, tepat sepanjang garis normal. Apa yang terjadi pada arah cahaya di dalam air?',
      opsi: [
        { id: 'tetap', teks: 'Tidak berubah, tetap tegak lurus', benar: true },
        {
          id: 'mendekati-permukaan',
          teks: 'Membelok sedikit mendekati permukaan',
          benar: false,
          miskonsepsi: 'mis.tegak-lurus-tetap-belok',
          umpanBalik: 'Belokan selalu dihitung terhadap normal. Sinar yang sudah tepat di normal tidak punya sisi untuk didekati atau dijauhi.',
        },
        {
          id: 'tergantung-dalam',
          teks: 'Membelok sedikit, arahnya tergantung kedalaman',
          benar: false,
          miskonsepsi: 'mis.tegak-lurus-tetap-belok',
          umpanBalik: 'Belokan selalu dihitung terhadap normal. Sinar yang sudah tepat di normal tidak punya sisi untuk didekati atau dijauhi.',
        },
        {
          id: 'berhenti',
          teks: 'Berhenti di permukaan',
          benar: false,
          umpanBalik: 'Air jernih meloloskan cahaya, dari arah mana pun ia datang. Senter yang menyorot tegak ke kolam tetap menerangi dasarnya.',
        },
      ],
    },
  ],
  explanation:
    'Saat cahaya pindah bahan, arah belokannya diukur terhadap garis normal, garis yang tegak lurus permukaan di titik datang. Pindah ke bahan yang membelokkan lebih kuat (mis. air ke kaca), sinar mendekati normal; pindah ke bahan yang membelokkan lebih lemah (mis. air ke udara), sinar menjauhi normal. Bahan yang sama di kedua sisi, atau sinar yang datang tepat sepanjang normal, tidak berbelok. Jalan cahaya selalu bisa dibalik.',
  eksperimenRumah: {
    langkah:
      'Bahan: laser pointer mainan, gelas bening berisi air, sedikit susu atau sabun (supaya berkas terlihat), dan dinding. Sorotkan laser miring dari atas ke permukaan air, lalu lihat dari samping. Apakah berkas di dalam air mendekati atau menjauhi garis tegak lurus permukaan? Lalu coba sorot tegak lurus dari atas: apakah berkasnya berbelok?',
    keselamatan:
      'Baca dulu sebelum mulai: jangan pernah mengarahkan laser ke mata siapa pun, termasuk lewat pantulan permukaan air atau gelas. Pakai hanya laser mainan kelas 1–2 (≤1 mW, merah). Anak di bawah 12 tahun dengan pengawasan orang dewasa. Arahkan laser ke bawah atau ke dinding, bukan ke jendela.',
  },
} as const satisfies KontenLesson
