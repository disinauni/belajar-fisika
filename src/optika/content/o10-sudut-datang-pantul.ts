import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SoalBesaran } from '../../inti/lib/besaran/periksa.js'
import type { SpekLabelSudut } from '../lib/diag-cermin.js'

/**
 * Node O10: sudut datang dan sudut pantul diukur dari normal, rezim KE
 * ZO-1. Lesson #9 v1. Instrumen: DIAG label-sudut (M12-05), NUM+sat (°)
 * dua kali (L3 membaca busur yang dipasang salah). Peraga: laser dan
 * busur dua skala yang menempel di normal. Jembatan geo.G03.
 */
export const lessonO10 = {
  node: 'opt.O10',
  title: 'Sudut Datang dan Sudut Pantul',
  judulLatihan: 'Latihan: Membaca Sudut dari Normal',
  pengait: 'Kamu memegang senter dan cermin kecil, dan ingin pantulannya mengenai sebuah stiker di dinding.',
  peraga: {
    label: 'Peraga: Laser dan Busur Derajat',
    pemicu: 'Laser diputar sampai berkasnya hampir menyusur permukaan cermin. Busur yang menempel di garis normal akan menunjukkan sudut datang mendekati…',
    opsiTebakan: [
      { id: 'nol', teks: '0°' },
      { id: 'empat-lima', teks: '45°' },
      { id: 'sembilan-puluh', teks: '90°' },
      { id: 'tak-terukur', teks: 'Tidak bisa diukur' },
    ],
    umpanBalikTebakan: {
      nol: 'Dari permukaan cermin, sudutnya memang mendekati 0°, dan itulah cara mata kita biasa menilai "miring". Tapi busur ini menempel di normal, dan dari normal berkas itu hampir 90°.',
      'empat-lima': 'Berkas yang hampir menyusur cermin jauh dari normal. Lihat busurnya: angkanya hampir 90°.',
      'sembilan-puluh': 'Tepat. Diukur dari normal, berkas yang hampir menyusur cermin bersudut datang hampir 90°.',
      'tak-terukur': 'Selama berkas masih mengenai cermin, sudutnya bisa diukur. Ia hanya sangat besar.',
    },
    tombolUngkap: 'Putar laser sampai hampir menyusur',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata busur menunjuk 85°',
    tantangan: '(1) Putar laser sampai sudut datangnya 40°. (2) Lalu buat sudut datangnya 0°. Apa yang terjadi dengan pantulannya?',
    labelLaser: 'Laser',
    putarKiri: 'Putar laser menjauhi normal',
    putarKanan: 'Putar laser mendekati normal',
    sasaran40: 'sudut datang 40°',
    sasaran0: 'sudut datang 0°',
    sudahTercapai: 'Sasaran:',
    balikKeLaser: 'Berkas memantul kembali ke laser.',
    labelNormal: 'normal',
    labelDatang: 'sinar datang',
    labelPantul: 'sinar pantul',
    ringkasan: 'Sudut datang {x}°, diukur dari normal.',
  },
  sesudahPeraga: [
    'Ada dua sudut yang selalu kita ukur di cermin, dan keduanya diukur dari garis normal. Sudut datang adalah sudut antara sinar yang datang dan normal. Sudut pantul adalah sudut antara sinar yang dipantulkan dan normal.',
    'Karena acuannya normal, angkanya kadang terasa terbalik dari dugaan. Berkas yang hampir menyusur cermin punya sudut datang hampir 90°. Berkas yang jatuh tegak lurus punya sudut datang nol, dan ia memantul kembali ke asalnya.',
    'Busur derajat sungguhan punya dua deret angka, satu dari kiri dan satu dari kanan. Pastikan garis nolnya menempel di normal, lalu baca deret yang mulai dari nol di garis itu. Kesalahan paling sering di optika sekolah bukan salah hitung, tetapi mengukur dari permukaan cermin dan bukan dari normal.',
  ],
  description: 'Tebak dulu, lalu putar laser dan baca sudutnya pada busur yang menempel di normal.',
  latihan: [
    { kind: 'khusus', id: 'diag-label-sudut', judul: 'Tempelkan Label Sudut' },
    {
      kind: 'num-satuan',
      id: 'num-dari-permukaan',
      judul: 'Dari Permukaan ke Normal',
      prompt: 'Seberkas cahaya mengenai cermin dengan sudut 35° terhadap permukaan cermin. Berapa sudut datangnya?',
      placeholder: 'mis. 30°',
      soal: {
        nilai: 55,
        satuan: '°',
        toleransiRelatif: 0,
        toleransiMutlak: 0.5,
        modeSatuan: 'ketat',
        satuanDiterima: ['°', 'derajat', 'deg'],
        jebakan: [
          {
            nilai: 35,
            miskonsepsi: 'mis.sudut-ke-permukaan',
            pesan: '35° itu terhadap permukaan. Dari permukaan ke normal selalu 90°, jadi berapa sisanya ke normal?',
          },
          { nilai: 145, miskonsepsi: 'mis.sudut-tumpul', pesan: 'Itu sudut tumpul di sisi lain. Sudut datang selalu antara 0° dan 90°.' },
          { nilai: 70, miskonsepsi: 'mis.sudut-digandakan', pesan: 'Kamu menggandakan 35°. Itu bukan sudut datang.' },
        ],
      },
    },
    { kind: 'khusus', id: 'num-busur-rina', judul: 'Busur Rina' },
  ],
  explanation:
    'Sudut datang adalah sudut antara sinar datang dan garis normal; sudut pantul adalah sudut antara sinar pantul dan normal. Keduanya selalu antara 0° dan 90°. Kalau yang diketahui sudut terhadap permukaan, sudut dari normal adalah 90° dikurangi sudut itu. Pada busur, baca deret angka yang dimulai dari nol tepat di garis acuan.',
  eksperimenRumah: {
    langkah:
      'Cetak atau gambar busur derajat di kertas (setengah lingkaran, garis tiap 10°). Letakkan cermin kecil tegak di garis lurusnya. Buat berkas sempit: tutup senter HP dengan kertas karton bercelah 2 mm. Arahkan berkas ke tengah cermin pada 30°, 50°, dan 70° dari normal; tandai berkas pantulnya dengan pensil. Catat ketiga sudut pantulnya. Wajarnya setiap angka ada di antara 0° dan 90°.',
    keselamatan:
      'Senter HP bercelah sudah cukup. Kalau memakai laser pointer: hanya di bawah pengawasan orang dewasa, jangan pernah ke mata, dan tutup arah pantulan dengan buku supaya tidak memantul ke wajah.',
  },
} as const satisfies KontenLesson

export const diagO10 = {
  label: {
    prompt:
      'Cermin ini dipasang miring 20°. Normal, sinar datang, dan sinar pantul sudah tergambar, dengan empat busur sudut a, b, c, d. Tempelkan label "sudut datang" dan "sudut pantul" pada busur yang tepat.',
    judulSvg: 'Cermin miring 20° dengan normal, sinar datang, sinar pantul, dan empat busur a sampai d',
    labelDatang: 'Sudut datang',
    labelPantul: 'Sudut pantul',
    periksa: 'Periksa',
    tepat: 'Tepat! Keduanya diukur dari normal.',
    spek: {
      kind: 'label-sudut',
      kosakataTertutup: ['a', 'b', 'c', 'd'],
      dimensiDinilai: ['identitas'],
      busur: ['a', 'b', 'c', 'd'],
      kunci: { datang: 'a', pantul: 'c' },
      meleset: [
        {
          untuk: 'datang',
          pilih: 'b',
          kode: 'ke-permukaan',
          miskonsepsi: 'mis.sudut-ke-permukaan',
          pesan: 'Busur b diukur dari permukaan cermin. Sudut datang selalu diukur dari normal, garis titik-strip.',
        },
        {
          untuk: 'datang',
          pilih: 'd',
          kode: 'antar-sinar',
          miskonsepsi: 'mis.sudut-datang-antar-sinar',
          pesan: 'Itu sudut di antara kedua sinar. Ia sama dengan sudut datang ditambah sudut pantul, jadi terlalu besar.',
        },
        { untuk: 'datang', pilih: 'c', kode: 'tertukar', pesan: 'Busur c ada di sisi sinar pantul. Sudut datang ada di sisi sinar yang datang.' },
        {
          untuk: 'pantul',
          pilih: 'd',
          kode: 'antar-sinar',
          miskonsepsi: 'mis.sudut-datang-antar-sinar',
          pesan: 'Itu sudut di antara kedua sinar. Ia sama dengan sudut datang ditambah sudut pantul, jadi terlalu besar.',
        },
        {
          untuk: 'pantul',
          pilih: 'b',
          kode: 'ke-permukaan',
          miskonsepsi: 'mis.sudut-ke-permukaan',
          pesan: 'Busur b diukur dari permukaan cermin, dan letaknya di sisi sinar datang. Sudut pantul diukur dari normal, di sisi sinar pantul.',
        },
        { untuk: 'pantul', pilih: 'a', kode: 'tertukar', pesan: 'Busur a ada di sisi sinar yang datang. Sudut pantul ada di sisi sinar yang dipantulkan.' },
      ],
      pesanSama: 'Satu busur tidak bisa menjadi dua sudut sekaligus. Sudut datang dan sudut pantul ada di sisi normal yang berbeda.',
      pesanBelum: 'Tempelkan kedua label dulu.',
      pesanLainnya: 'Cari busur yang diapit sinar dan garis normal.',
    },
  },
  rina: {
    prompt:
      'Rina menempelkan garis nol busurnya pada permukaan cermin, bukan pada normal. Sinar datang melewati angka 62 di busurnya. Berapa sudut datang yang sebenarnya?',
    judulSvg: 'Busur Rina dengan garis nol di permukaan cermin; sinar datang melewati 62 pada satu deret dan 118 pada deret lain',
    placeholder: 'mis. 30°',
    soal: {
      nilai: 28,
      satuan: '°',
      toleransiRelatif: 0,
      toleransiMutlak: 0.5,
      modeSatuan: 'ketat',
      satuanDiterima: ['°', 'derajat', 'deg'],
      jebakan: [
        {
          nilai: 62,
          miskonsepsi: 'mis.sudut-ke-permukaan',
          pesan: 'Itu yang terbaca di busur Rina, yang diukur dari permukaan. Dari normal, sudutnya 90° dikurangi itu.',
        },
        {
          nilai: 118,
          miskonsepsi: 'mis.salah-deret-busur',
          pesan: 'Kamu membaca deret angka yang lain. Busur punya dua deret; yang dimulai dari nol di permukaan memberi 62.',
        },
      ],
    },
  },
} as const satisfies {
  readonly label: { readonly prompt: string; readonly judulSvg: string; readonly spek: SpekLabelSudut } & Readonly<Record<string, unknown>>
  readonly rina: { readonly prompt: string; readonly judulSvg: string; readonly placeholder: string; readonly soal: SoalBesaran }
}
