import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O33 (lesson #23): titik fokus & panjang fokus; mengukur f dengan
 * pengulangan, rata-rata, dan rentang. Node keselamatan (lup & matahari).
 * Naskah: 07-naskah-unit-3-5.md §3 #23.
 */
export const lessonO33 = {
  node: 'opt.O33',
  title: 'Titik Fokus dan Cara Mengukurnya',
  judulLatihan: 'Latihan: Mengukur Panjang Fokus',
  pengait: 'Ada dua kaca pembesar: satu tipis dan landai, satu tebal dan melengkung. Keduanya mengumpulkan cahaya dari lampu yang jauh.',
  peraga: {
    label: 'Peraga: Bangku Fokus',
    pemicu: 'Lensa dibuat lebih tebal dan lebih melengkung. Titik tempat berkas mengumpul akan bergeser…',
    opsiTebakan: [
      { id: 'lebih-dekat', teks: 'lebih dekat ke lensa' },
      { id: 'lebih-jauh', teks: 'lebih jauh dari lensa' },
      { id: 'tetap', teks: 'tidak bergeser, karena berkasnya sama' },
      { id: 'hilang', teks: 'titik itu hilang; lensa tebal menyebarkan' },
    ],
    umpanBalikTebakan: {
      'lebih-dekat': 'Tepat. Lensa yang lebih melengkung membelokkan lebih tajam, jadi sinar bertemu lebih cepat.',
      'lebih-jauh':
        'Wajar mengira lensa tebal "lebih panjang" jangkauannya. Tapi lihat sinarnya: permukaan yang lebih melengkung membelokkan lebih tajam, jadi sinar bertemu lebih dekat.',
      tetap: 'Berkasnya memang sama, tapi lensanya tidak. Belokan di setiap permukaan bergantung pada kemiringan permukaan itu.',
      hilang: 'Lensa ini tetap tebal di tengah dan tipis di tepi, kaca di udara: ia tetap mengumpulkan, hanya lebih kuat.',
    },
    labelKenop: 'Kelengkungan lensa',
    landai: 'landai',
    melengkung: 'melengkung',
    lebihLandai: 'Buat lebih landai',
    lebihMelengkung: 'Buat lebih melengkung',
    ajakanGeser: 'Sekarang geser kenop kelengkungan dan perhatikan titik kumpulnya.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata titik kumpulnya mendekat',
    labelF: 'f',
    labelTitikF: 'F′',
    ajakanMaks: 'Geser sampai paling melengkung untuk mulai mengukur.',
    tantangan: 'Ukur f lensa ini 5 kali. Geser layar sampai bercak cahaya paling kecil, lalu tekan "Catat".',
    tombolMulai: 'Pasang layar',
    labelLayar: 'Posisi layar',
    layarKiri: 'Geser layar mendekati lensa',
    layarKanan: 'Geser layar menjauhi lensa',
    judulBercak: 'Bercak di layar',
    catat: 'Catat',
    ulanganKe: 'Ulangan',
    kolomUlangan: 'Ulangan',
    kolomJarak: 'Jarak lensa–layar',
    rata: 'Rata-rata',
    rentang: 'Rentang',
    labelModel: 'Model: setiap ulangan diberi gangguan kecil yang disengaja (berkas tidak sempurna sejajar, bercak tidak pernah jadi titik), seperti pengukuran sungguhan.',
    tahapKedua: 'Satu hal lagi: bagaimana kalau lampunya tidak jauh?',
    tombolDekat: 'Bawa lampu ke dekat lensa (40 cm)',
    sesudahDekat: 'Bercak tajam sekarang terbentuk lebih jauh dari F′. Penanda F′ tidak bergerak: f milik lensa, bukan milik lampu.',
    labelLampu: 'lampu',
    labelLayarSvg: 'layar',
    judulGambar: 'Bangku fokus: berkas cahaya, lensa, dan layar',
    ringkasan: {
      kumpul: 'Berkas sejajar mengumpul di kanan lensa.',
      layar: 'Layar dipasang. Lebar bercak:',
      dekat: 'Lampu dibawa ke 40 cm dari lensa. Bercak tajam pindah lebih jauh dari F′.',
    },
  },
  sesudahPeraga: [
    'Berkas sejajar dari lampu yang sangat jauh berkumpul di satu titik di belakang lensa: titik fokus. Jaraknya dari lensa adalah panjang fokus, f. Lensa yang lebih melengkung membelokkan lebih tajam, jadi f-nya lebih pendek. Lima ukuranmu tidak sama persis. Itu wajar: bercak tidak pernah benar-benar menjadi titik. Laporkan rata-ratanya dan rentangnya.',
    'Lalu, saat lampu dibawa dekat, bercak tajam pindah lebih jauh, tetapi f tidak berubah. f adalah sifat lensa, dan hanya terukur langsung kalau sumbernya jauh. Jarak lensa ke layar dalam situasi lain bukan f. Hati-hati juga dengan kata "fokus". Sehari-hari artinya "konsentrasi". Di sini artinya tempat yang tetap, milik lensa. Jangan pernah mengukur f dengan matahari sambil melihat ke lensa: titik fokus matahari bisa membakar kertas, kulit, dan merusak mata.',
  ],
  description: 'Tebak dulu, ubah kelengkungan lensa, lalu ukur panjang fokusnya lima kali.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-rata',
      judul: 'Rata-rata Lima Ukuran',
      prompt:
        'Seorang pelajar memfokuskan bayangan jendela yang jauh ke kertas dan mencatat jarak lensa–kertas lima kali: 9,8 cm; 10,3 cm; 10,1 cm; 9,9 cm; 10,4 cm. Berapa panjang fokus terbaiknya?',
      soal: {
        nilai: 10.1,
        satuan: 'cm',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 10.4, toleransiRelatif: 0.001, miskonsepsi: 'mis.satu-ukuran-cukup', pesan: 'Itu satu ukuran saja (yang paling besar). Pakai kelimanya.' },
          { nilai: 9.8, toleransiRelatif: 0.001, miskonsepsi: 'mis.satu-ukuran-cukup', pesan: 'Itu satu ukuran saja (yang paling kecil). Pakai kelimanya.' },
          { nilai: 50.5, toleransiRelatif: 0.001, miskonsepsi: 'mis.rata-rata-jumlah', pesan: 'Itu jumlahnya. Bagi dengan banyaknya ukuran.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-rentang',
      judul: 'Rentang',
      prompt: 'Dari data yang sama, berapa rentangnya (terbesar dikurangi terkecil)?',
      soal: {
        nilai: 0.6,
        satuan: 'cm',
        toleransiMutlak: 0.05,
        pesanBenar: 'Jadi hasilnya bisa ditulis f = 10,1 cm ± 0,3 cm (setengah rentang).',
      },
    },
    {
      kind: 'pg',
      id: 'pg-bukan-jarak-layar',
      judul: 'Lilin yang Dekat',
      prompt: 'Lensa yang sama dipakai untuk memfokuskan nyala lilin yang hanya 30 cm jauhnya. Bayangan tajam lilin jatuh 15 cm di belakang lensa. Berapa f lensa ini?',
      opsi: [
        {
          id: '15',
          teks: '15 cm',
          benar: false,
          miskonsepsi: 'mis.f-jarak-layar',
          umpanBalik:
            '15 cm itu jarak bayangan untuk lilin yang dekat. Di peraga, membawa lampu dekat membuat bercak tajam pindah lebih jauh dari F′, jadi F′ ada di bawah 15 cm.',
        },
        {
          id: '30',
          teks: '30 cm',
          benar: false,
          miskonsepsi: 'mis.f-jarak-benda',
          umpanBalik: '30 cm itu jarak lilin ke lensa, milik susunan ini, bukan milik lensa. f diukur dari sumber yang sangat jauh.',
        },
        { id: 'kurang-15', teks: 'kurang dari 15 cm; jarak 15 cm belum f karena lilinnya dekat', benar: true },
        {
          id: '45',
          teks: '45 cm (dijumlahkan)',
          benar: false,
          miskonsepsi: 'mis.f=s+s′',
          umpanBalik: 'Menjumlahkan dua jarak tidak memberi f. Ingat tahap kedua peraga: sumber dekat membuat bercak tajam jatuh lebih jauh dari F′, jadi F′ lebih dekat dari 15 cm.',
        },
      ],
    },
  ],
  explanation:
    'Berkas sejajar (sumber sangat jauh) berkumpul di titik fokus F′; jaraknya dari lensa adalah panjang fokus f, sifat milik lensa. Lensa yang lebih melengkung punya f lebih pendek. Ukuran berulang tidak pernah sama persis, jadi laporkan rata-rata dan rentang, mis. 10,1 cm ± 0,3 cm. Bila sumbernya dekat, bayangan tajam jatuh lebih jauh dari F′, jadi jarak lensa–layar saat itu bukan f.',
  eksperimenRumah: {
    langkah:
      'Bahan: kaca pembesar (lup), kertas putih, penggaris, dan jendela terang atau lampu di ujung ruangan minimal 3 m jauhnya. Pegang kertas di dinding seberang jendela, gerakkan lup sampai bayangan jendela (terbalik!) tajam di kertas, lalu ukur jarak lup–kertas. Ulangi 5 kali dan catat kelima angkanya. Wajarnya 3–30 cm, dengan rentang tidak lebih dari 15% rata-rata; kalau lebih, apakah jendelanya cukup jauh? Catatan jujur: dengan jendela 3 m dan f = 10 cm, bayangan jatuh di 10,3 cm, jadi hasilmu sedikit terlalu panjang; makin jauh sumbernya makin baik.',
    keselamatan:
      'Jangan pernah melihat matahari melalui lup, dan jangan mengarahkan lup ke matahari untuk eksperimen ini; pakai jendela atau lampu. Titik fokus matahari dapat membakar kertas, kain, dan kulit dalam hitungan detik, dan merusak retina secara permanen tanpa rasa sakit. Anak di bawah 12 tahun hanya dengan pengawasan orang dewasa. Simpan lup jauh dari jendela yang terkena matahari, karena bisa memicu kebakaran.',
  },
} as const satisfies KontenLesson
