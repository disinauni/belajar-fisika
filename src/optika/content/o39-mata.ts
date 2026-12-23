import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekDiagram } from '../lib/diagram-sinar.js'

/**
 * Node O39 (lesson #29, Unit 5): mata sebagai sistem optik, akomodasi,
 * titik dekat & jauh. Rezim HM+FN. Mata model F13: satu lensa, retina
 * tetap 2,0 cm (V′ = +50 D). Langkah baru: P = V′ − V (lewat batang F11).
 * Naskah: 07-naskah-unit-3-5.md §4 #29.
 */
/** #29 L1: mata model sebagai satu lensa; f = 1/(50 + 3,33) m = 1,875 cm, retina (x′) di 2,0 cm. */
export const spekO39Retina = {
  elemen: 'lensa-cembung',
  f: 1.875,
  jarakBenda: 30,
  tinggiBenda: 4,
  minimalSinar: 2,
  nilai: ['sinar', 'jenis-garis', 'sifat'],
} as const satisfies SpekDiagram

export const lessonO39 = {
  node: 'opt.O39',
  title: 'Mata dan Akomodasi',
  judulLatihan: 'Latihan: Lensa yang Bisa Berubah',
  pengait: 'Tatap ujung jarimu, lalu pohon di luar jendela, lalu jarimu lagi. Setiap kali, sesuatu di dalam matamu berubah dalam sepersekian detik.',
  peraga: {
    label: 'Peraga: Mata di Bangku Optik',
    pemicu: 'Kartu didekatkan dari 5 m ke 25 cm. Agar huruf tetap tajam di retina, mata…',
    opsiTebakan: [
      { id: 'geser', teks: 'menggeser lensanya menjauhi retina, seperti kamera' },
      { id: 'cembung', teks: 'membuat lensanya lebih cembung, jadi lebih kuat' },
      { id: 'tetap', teks: 'tidak perlu berubah; mata selalu tajam' },
      { id: 'pancar', teks: 'memancarkan cahaya lebih kuat ke kartu' },
    ],
    umpanBalikTebakan: {
      geser: 'Kamera memang begitu (lihat #35). Tapi lensa mata terikat di tempatnya, dan jarak ke retina tidak berubah. Lihat apa yang dilakukan otot di sekelilingnya.',
      cembung: 'Ya. Lensa mata lentur; otot di sekelilingnya bisa membuatnya lebih cembung.',
      tetap: 'Terasa begitu karena perubahannya cepat dan otomatis. Kunci otot matanya, dan lihat apa yang terjadi pada huruf saat kartu mendekat.',
      pancar: 'Ingat #5: mata hanya menerima. Perhatikan panah di setiap sinar: semuanya menuju mata.',
    },
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata lensanya yang berubah bentuk',
    labelJarak: 'Jarak kartu',
    labelOtot: 'Otot mata',
    ototSantai: 'santai',
    ototKuat: 'sekuat-kuatnya',
    ototBekerja: 'bekerja',
    ototTerkunci: 'Otot mata: santai (terkunci). Dekatkan kartunya dulu.',
    labelBangku: 'Bangku optik: kartu huruf dan mata (jarak tidak berskala)',
    labelMata: 'Mata tampak samping: lensa dan retina',
    labelLensa: 'model satu lensa',
    labelRetina: 'retina',
    labelTerbalik: 'Otak membaca bayangan terbalik ini sebagai tegak; retina adalah layarnya.',
    labelTampak: 'Yang terlihat',
    temuBelakang: 'Titik temu sinar jatuh di belakang retina: huruf kabur.',
    temuDepan: 'Titik temu sinar jatuh di depan retina: huruf kabur.',
    temuTepat: 'Sinar bertemu tepat di retina: huruf tajam.',
    tantangan: 'Tajamkan huruf di tiga jarak: 1 m, 25 cm, dan 15 cm.',
    sudahTajam: 'Sudah dicoba:',
    titikDekat: 'titik dekat: 25 cm',
    batasLensa: 'Lebih dekat dari ini, lensa sudah sekuat-kuatnya.',
    judulVergensi: 'Pengukur vergensi: retina selalu menuntut V′ = +50 D',
    barisMata: 'mata',
    labelTarget: 'tuntutan retina',
    ringkasan: {
      jarak: 'Kartu',
      dariMata: 'dari mata.',
      tajam: 'Huruf tajam.',
      kabur: 'Huruf kabur.',
    },
    khusus: {
      'diag-retina': {
        prompt: 'Mata model: satu lensa, retina 2,0 cm di belakangnya. Sebuah pensil berdiri 30 cm di depan mata, dan mata sudah menajamkannya. Pasang dua sinar istimewa dari ujung pensil, lalu pilih sifat bayangan di retina.',
        umpanBalik: {
          'sifat-salah.tegak': 'Sinar dari ujung atas pensil menyeberangi sumbu di dalam mata dan mendarat di bagian bawah retina, seperti di lubang jarum #7. Bayangan di retina terbalik; otak yang membacanya tegak.',
          'sifat-salah.jenis': 'Sinar-sinar benar-benar bertemu di retina; retina menangkapnya seperti layar. Itu bayangan nyata.',
          'perpanjangan-tak-perlu': 'Sinar di sini benar-benar bertemu di kanan lensa, jadi garisnya penuh, bukan putus-putus.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Mata adalah bangku optik kecil. Cahaya masuk dari benda; mata tidak memancarkan apa pun. Kornea dan lensa membelokkan cahaya ke retina, layar di dinding belakang mata. Bayangan di retina nyata, kecil, dan terbalik; otaklah yang membacanya sebagai tegak. Jarak lensa ke retina tetap, jadi lensa tidak bisa digeser seperti kamera. Untuk benda dekat, otot di sekitar lensa membuatnya lebih cembung, lebih kuat. Inilah akomodasi.',
    'Dalam bahasa batang: retina selalu menuntut V′ = +50 D, jadi makin dekat benda (V makin negatif), makin besar P yang dibutuhkan. Lensa punya batas terkuat. Jarak terdekat yang masih tajam disebut titik dekat; yang terjauh, titik jauh. Model satu lensa ini menyederhanakan: kornealah yang menyumbang sekitar dua pertiga kekuatan mata, tetapi hanya lensa yang bisa berubah.',
  ],
  description: 'Tebak dulu, dekatkan kartunya dengan otot mata terkunci, lalu tajamkan huruf dengan otot mata.',
  latihan: [
    { kind: 'khusus', id: 'diag-retina', judul: 'Diagram Sinar di Dalam Mata' },
    {
      kind: 'num-satuan',
      id: 'num-kekuatan-dekat',
      judul: 'Kekuatan untuk Benda Dekat',
      prompt: 'Mata model (retina 2,0 cm di belakang lensa) menatap huruf 20 cm jauhnya. Berapa kekuatan lensanya saat huruf tampak tajam?',
      soal: {
        nilai: 55,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 50, toleransiRelatif: 0.001, miskonsepsi: 'mis.mata-tak-berakomodasi', pesan: 'Itu kekuatan mata santai, untuk benda jauh. Benda 20 cm membuat berkas datang menyebar, jadi lensa harus menambah 5 D.' },
          { nilai: 45, toleransiRelatif: 0.001, miskonsepsi: 'mis.tanda-V', pesan: 'Tanda V terbalik. Berkas dari huruf menyebar, V = −5 D, dan lensa harus menutup selisihnya: 50 − (−5) = 55.' },
          { nilai: 5, toleransiRelatif: 0.001, miskonsepsi: 'mis.tambahan-saja', pesan: 'Itu hanya tambahan dari otot. Kekuatan seluruh lensa termasuk 50 D yang sudah ada.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-titik-dekat',
      judul: 'Titik Dekat Kakek',
      prompt: 'Lensa mata model milik seorang kakek paling kuat 51,5 D (retina tetap 2,0 cm). Berapa jarak terdekat di depan matanya yang masih bisa ia lihat tajam?',
      soal: {
        nilai: 66.67,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        terimaDuaTanda: true,
        jebakan: [
          { nilai: 1.942, toleransiRelatif: 0.02, miskonsepsi: 'mis.f-bukan-jarak-benda', pesan: 'Itu panjang fokus lensanya. Soal menanyakan letak benda: cari dulu V = 50 − 51,5.' },
          { nilai: 150, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: '−1,5 adalah V dalam dioptri. Jaraknya kebalikannya: 1/1,5 m.' },
          { nilai: 1.5, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: '−1,5 adalah V dalam dioptri. Jaraknya kebalikannya: 1/1,5 m.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-melihat-jauh',
      judul: 'Dari Layar ke Gunung',
      prompt: 'Kamu mengangkat mata dari layar HP ke gunung di kejauhan. Yang berubah di matamu…',
      opsi: [
        { id: 'pipih', teks: 'lensa mata menjadi lebih pipih, lebih lemah', benar: true },
        {
          id: 'lensa-geser',
          teks: 'lensa bergeser mendekati retina',
          benar: false,
          miskonsepsi: 'mis.mata-menggeser-lensa',
          umpanBalik: 'Jarak lensa–retina tetap. Yang berubah adalah kekuatan lensa: benda jauh butuh P lebih kecil (50 D), jadi otot mengendur dan lensa memipih.',
        },
        {
          id: 'retina-mundur',
          teks: 'retina bergerak mundur',
          benar: false,
          miskonsepsi: 'mis.mata-menggeser-lensa',
          umpanBalik: 'Jarak lensa–retina tetap. Yang berubah adalah kekuatan lensa: benda jauh butuh P lebih kecil (50 D), jadi otot mengendur dan lensa memipih.',
        },
        {
          id: 'pancar-jauh',
          teks: 'mata memancarkan cahaya lebih jauh',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik: 'Cahaya datang dari gunung ke matamu, bukan sebaliknya. Mata yang tertutup tidak membuat gunung gelap.',
        },
      ],
    },
  ],
  explanation:
    'Mata memfokus dengan mengubah kekuatan lensanya, bukan jaraknya: retina selalu menuntut V′ = +50 D, jadi P = V′ − V = 50 + 1/jarak. Benda jauh butuh 50 D, benda 1 m butuh 51 D, benda 25 cm butuh 54 D. Kekuatan terbesar yang bisa dicapai lensa menentukan titik dekat; makin tua, lensa makin kaku dan titik dekat menjauh.',
  eksperimenRumah: {
    langkah:
      'Siapkan penggaris atau meteran jahit dan tulisan kecil (komposisi di bungkus obat, atau teks kecil di HP). Tutup satu mata. Dekatkan tulisan pelan-pelan sampai huruf mulai kabur, lalu ukur jarak tulisan ke mata dengan ujung penggaris menempel di tulang pipi, bukan di mata. Ulangi 3 kali, lalu minta anggota keluarga yang berbeda usia melakukan hal yang sama. Hitung "cadangan kekuatan" 1/d dalam dioptri (10 cm → 10 D). Titik dekat biasanya menjauh seiring usia. Pemakai kacamata mengukur dengan kacamata dan mencatatnya.',
    keselamatan: 'Jangan menekan atau menyentuh bola mata; ujung penggaris di tulang pipi. Jangan menatap lampu terang atau matahari. Anak didampingi orang dewasa.',
  },
} as const satisfies KontenLesson
