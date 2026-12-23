import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O37 (lesson #28): lensa cekung selalu maya, tegak, diperkecil.
 * Peraga −4 D; latihan −5 D / 30 cm (cek kebocoran naskah).
 * Naskah: 07-naskah-unit-3-5.md §3 #28.
 */
export const spekO37Cekung = {
  elemen: 'lensa-cekung',
  f: -20,
  jarakBenda: 30,
  tinggiBenda: 3,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'wilayah', 'sifat'],
  pilihanWilayah: ['antara-F-dan-lensa-sisi-benda', 'di-luar-F-sisi-benda', 'antara-F-2F', 'di-luar-2F', 'tak-hingga'],
} as const satisfies SpekDiagram

export const lessonO37 = {
  node: 'opt.O37',
  title: 'Lensa Cekung',
  judulLatihan: 'Latihan: Lensa Cekung',
  pengait: 'Lensa kacamata minus, lilin, dan layar. Kamu boleh menaruh lilin di mana saja.',
  peraga: {
    label: 'Peraga: Cari Bayangannya',
    pemicu: 'Adakah posisi lilin yang membuat lensa cekung ini membentuk bayangan tajam di layar?',
    opsiTebakan: [
      { id: 'dekat', teks: 'ya, kalau lilin sangat dekat dengan lensa' },
      { id: 'jauh', teks: 'ya, kalau lilin sangat jauh' },
      { id: '2F', teks: 'ya, kalau lilin tepat di 2F' },
      { id: 'tidak-ada', teks: 'tidak ada posisi seperti itu' },
    ],
    umpanBalikTebakan: {
      dekat: 'Itu aturan lensa cembung, dan untuk lensa cembung pun lilin yang terlalu dekat justru tidak memberi bayangan nyata. Lensa cekung tidak pernah memberi titik temu di kanan, di mana pun lilinnya.',
      jauh: 'Dari lilin yang sangat jauh, berkas hampir sejajar. Lensa cekung tetap menyebarkannya, seolah dari F di kiri. Tidak ada titik tajam di layar.',
      '2F': '2F istimewa untuk lensa cembung. Lensa cekung menyebarkan berkas dari posisi mana pun, termasuk dari 2F.',
      'tidak-ada': 'Tepat. Berkas dari lilin sudah menyebar, dan lensa cekung membuatnya menyebar lebih kuat. Tidak ada titik temu di kanan.',
    },
    labelLilin: 'Jarak lilin',
    geserKiri: 'Jauhkan lilin',
    geserKanan: 'Dekatkan lilin',
    cari: 'Cari otomatis',
    menyapu: 'Layar menyapu 0–300 cm…',
    tidakAda: 'Tidak ada titik tajam (0–300 cm).',
    ajakanCari: 'Geser lilin ke mana saja, lalu tekan "Cari otomatis".',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata tidak ada posisi seperti itu',
    tantangan: 'Coba cari di tiga daerah: lilin lebih dekat dari F, di antara F dan 2F, dan lebih jauh dari 2F.',
    sudahDicoba: 'Daerah yang sudah dicari:',
    daerah: {
      'dalam-F': 'lebih dekat dari F',
      'F-2F': 'antara F dan 2F',
      'luar-2F': 'lebih jauh dari 2F',
    },
    labelLayar: 'layar',
    labelSemu: 'perpanjangan bertemu di sini',
    keJauh: 'jauh',
    judulGambar: 'Lilin, lensa cekung −4 D, dan layar yang bisa menyapu',
    meter: {
      judul: 'Pengukur vergensi',
      V: 'V',
      P: 'P',
      VAksen: 'V′',
      menyebar: 'menyebar',
      mengumpul: 'mengumpul',
      xAksen: 'x′',
      takHingga: 'tak hingga (sejajar)',
    },
    ringkasan: {
      lilin: 'Lilin di',
      maya: 'Tidak ada titik temu di kanan; perpanjangan bertemu di',
    },
    khusus: {
      'diag-cekung': {
        prompt: 'Gambar dua sinar istimewa untuk lensa cekung (f = −20 cm), benda 30 cm di kiri. Tandai perpanjangan maya dan pilih letak bayangan.',
        umpanBalik: {
          'perpanjangan-hilang': 'Sinar-sinar di kanan lensa menyebar dan tidak pernah bertemu. Telusuri baliknya dengan garis putus-putus; titik temu perpanjangannya adalah bayangan maya.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Lensa cekung menyebarkan berkas apa pun yang datang. Berkas dari lilin sudah menyebar; lensa membuatnya menyebar lebih kuat. Di bahasa batang: V negatif ditambah P negatif selalu negatif, jadi tidak pernah ada titik temu di kanan, dan tidak ada layar yang bisa menangkap apa-apa.',
    'Tetapi kalau kamu melihat lewat lensa itu, kamu melihat lilin: tegak, lebih kecil, dan tampak lebih dekat dari sebenarnya. Itu bayangan maya, selalu di antara titik fokus dan lensa, di sisi lilin. Ke mana pun lilin digeser, bayangannya hanya bergeser di dalam daerah sempit itu. Kata "cekung" di sini berarti "menyebarkan" hanya karena lensanya kaca di udara. Ingat lensa di akuarium: bentuk saja tidak menentukan. Nanti cermin cekung akan melakukan kebalikannya.',
  ],
  description: 'Tebak dulu, cari bayangan tajam di tiga daerah, lalu baca batang vergensinya.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-letak-cekung',
      judul: 'Letak Bayangan',
      prompt: 'Lensa −5,0 D (f = −20 cm). Benda 30 cm di kiri lensa. Di mana bayangannya (jarak bertanda)?',
      soal: {
        nilai: -0.12,
        satuan: 'm',
        toleransiRelatif: 0.02,
        jebakan: [{ nilai: 0.6, miskonsepsi: 'mis.f-negatif-dianggap-salah', pesan: 'Lensa minus punya P negatif: −5, bukan +5.' }],
        pesanKode: { 'tanda-terbalik': 'V′ negatif → bayangan di kiri, maya.' },
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-m-cekung',
      judul: 'Perbesaran',
      prompt: 'Untuk soal sebelumnya, berapa m = V/V′?',
      placeholder: 'mis. 0,5',
      soal: {
        nilai: 0.4,
        satuan: '',
        toleransiRelatif: 0.02,
        jebakan: [
          {
            nilai: -0.4,
            miskonsepsi: 'mis.tanda-m',
            pesan: 'Dua bilangan negatif dibagi hasilnya positif. Positif berarti tegak, seperti yang kamu lihat lewat kacamata minus.',
          },
        ],
        pesanBenar: 'Positif berarti tegak; 0,4 berarti 0,4 kali ukuran benda.',
      },
    },
    { kind: 'khusus', id: 'diag-cekung', judul: 'Diagram Sinar Lensa Cekung' },
    {
      kind: 'pg',
      id: 'pg-kacamata-minus',
      judul: 'Kacamata Minus',
      prompt: 'Kamu membaca koran lewat kacamata minus yang dipegang 10 cm di atas kertas. Huruf-hurufnya tampak…',
      opsi: [
        { id: 'kecil-tegak', teks: 'lebih kecil dan tegak', benar: true },
        {
          id: 'besar-tegak',
          teks: 'lebih besar dan tegak',
          benar: false,
          miskonsepsi: 'mis.kacamata-memperbesar',
          umpanBalik: 'Itu kaca pembesar (lensa plus). Lensa minus menyebarkan, bayangan mayanya lebih kecil.',
        },
        { id: 'terbalik', teks: 'terbalik', benar: false, umpanBalik: 'Bayangan lensa cekung selalu tegak: m = V/V′, negatif dibagi negatif, positif.' },
        {
          id: 'tak-terlihat',
          teks: 'tidak terlihat, lensa cekung tidak membentuk bayangan',
          benar: false,
          miskonsepsi: 'mis.cekung-tak-berbayangan',
          umpanBalik: 'Bayangan maya tetap terlihat oleh mata, hanya tidak bisa ditangkap layar.',
        },
      ],
    },
  ],
  explanation:
    'Lensa cekung (P negatif) membuat berkas yang sudah menyebar makin menyebar: V negatif ditambah P negatif selalu negatif, jadi tidak ada bayangan nyata. Bayangan selalu maya, tegak, diperkecil, di antara F dan lensa di sisi benda. Contoh: −5 D, benda 30 cm: V = −3,33, V′ = −8,33, x′ = −0,12 m, m = +0,40.',
  eksperimenRumah: {
    langkah:
      'Pinjam kacamata minus milik siapa pun di rumah, dan siapkan koran atau layar HP. Tebak dulu, lalu lihat tulisan lewat lensa sambil menjauhkan kacamata dari kertas: tulisannya tampak lebih kecil, lebih besar, atau sama? Lalu coba proyeksikan jendela ke kertas seperti di lesson titik fokus: bisa atau tidak bisa?',
    keselamatan: 'Jangan memakai kacamata orang lain di mata lebih dari beberapa detik. Pegang kacamata di tepinya.',
  },
} as const satisfies KontenLesson
