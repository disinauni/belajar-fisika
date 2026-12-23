import type { KontenLesson } from '../../inti/lib/latihan.js'
import type { SpekPasangGaris } from '../lib/diag-cermin.js'

interface SoalPasangGaris {
  readonly prompt: string
  readonly judulSvg: string
  readonly spek: SpekPasangGaris
}

/**
 * Node O09: garis normal sebagai acuan yang harus dipasang sendiri, rezim
 * KE ZO-1. Lesson #8 v1. Instrumen: DIAG pasang-garis (M12-04, snap 15°)
 * dua kali + PG leksikal. Peraga: punggung sendok (normal permukaan
 * melengkung menyebar). Jembatan geo.G02 (sudut = putaran), G04 (siku).
 */
export const lessonO09 = {
  node: 'opt.O09',
  title: 'Garis Normal',
  judulLatihan: 'Latihan: Pasang Garis Normal',
  pengait:
    'Dua orang mengukur seberapa miring berkas senter yang mengenai cermin yang sama. Satu menyebut 30°, yang lain 60°. Busur derajat mereka sama-sama tidak rusak.',
  peraga: {
    label: 'Peraga: Punggung Sendok',
    pemicu: 'Di permukaan melengkung ini, kita pasang garis yang siku dengan permukaan di tiga titik berbeda. Ketiga garis itu akan…',
    opsiTebakan: [
      { id: 'sejajar-atas', teks: 'Sejajar semua, menghadap ke atas' },
      { id: 'menyebar', teks: 'Menyebar, masing-masing menjauhi bagian dalam lengkungan' },
      { id: 'berkumpul', teks: 'Berkumpul ke satu titik di depan permukaan' },
      { id: 'tidak-bisa', teks: 'Tidak bisa dipasang, karena permukaannya tidak lurus' },
    ],
    umpanBalikTebakan: {
      'sejajar-atas':
        'Di lantai yang datar, garis siku memang tegak ke atas, jadi wajar kalau "siku" dan "ke atas" terasa sama. Di permukaan miring atau melengkung, keduanya berpisah.',
      menyebar: 'Tepat. Di punggung sendok, setiap garis siku menunjuk ke arahnya sendiri, menyebar seperti jari-jari kipas.',
      berkumpul:
        'Itu terjadi di sisi dalam sendok (cekung). Kita sedang di punggungnya (cembung), jadi garisnya menjauh satu sama lain.',
      'tidak-bisa':
        'Kalau diperbesar cukup dekat, sepotong kecil lengkungan hampir lurus. Garis siku dipasang terhadap potongan kecil itu.',
    },
    tombolUngkap: 'Pasang garis siku di tiga titik',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata garisnya menyebar',
    tantangan: 'Pindahkan titik kena ke lima tempat. Di setiap tempat, putar jarum sampai siku dengan permukaan.',
    titikKiri: 'Geser titik kena ke kiri',
    titikKanan: 'Geser titik kena ke kanan',
    labelTitik: 'Titik kena',
    labelJarum: 'Jarum',
    putarKiri: 'Putar jarum berlawanan arah jarum jam',
    putarKanan: 'Putar jarum searah jarum jam',
    diputar: 'diputar {x}° dari permukaan',
    siku: 'siku, seperti pojok buku',
    perbesar: 'Perbesar titik',
    judulPerbesar: 'Diperbesar: sepotong kecil permukaan hampir lurus',
    tampilkanSemua: 'Tampilkan semua garis siku',
    sudahSiku: 'Sudah siku di titik:',
    ringkasan: {
      titik: 'Titik kena {n} dari 5.',
      jarum: 'Jarum diputar {x}° dari permukaan.',
      siku: 'Jarum siku dengan permukaan.',
    },
  },
  sesudahPeraga: [
    'Garis yang siku dengan permukaan di titik kena disebut garis normal. Hati-hati: sehari-hari "normal" berarti wajar atau biasa. Di sini artinya lain sama sekali: tegak lurus terhadap permukaan di titik itu. Bukan tegak ke langit, dan bukan garis yang sudah tergambar di cermin. Kamu yang harus memasangnya.',
    'Kenapa repot-repot? Karena sudut perlu acuan. Sudut adalah seberapa jauh sebuah garis diputar dari garis lain. Busur derajat mengukur putaran itu, dan 90° adalah putaran siku, seperti pojok buku. Dua orang di pengait mengukur dari acuan berbeda: satu dari permukaan cermin (30°), satu dari garis normal (60°). Keduanya benar, dan jumlahnya selalu 90°.',
    'Fisika sepakat memakai normal, karena normal tetap jelas bahkan di permukaan melengkung, seperti punggung sendok tadi. Mulai sekarang, setiap sudut optika diukur dari garis normal.',
  ],
  description: 'Tebak dulu, lalu putar jarum di punggung sendok sampai siku dengan permukaannya.',
  latihan: [
    { kind: 'khusus', id: 'diag-normal-datar', judul: 'Cermin Miring' },
    { kind: 'khusus', id: 'diag-normal-cekung', judul: 'Di Dalam Mangkuk' },
    {
      kind: 'pg',
      id: 'pg-arti-normal',
      judul: 'Arti Kata "Normal"',
      prompt: 'Dalam fisika, "garis normal" di sebuah titik cermin artinya…',
      opsi: [
        {
          id: 'biasa',
          teks: 'Garis yang biasa dipakai, yang wajar',
          benar: false,
          miskonsepsi: 'mis.leksikal-normal',
          umpanBalik: 'Sehari-hari memang begitu artinya. Fisika meminjam kata yang sama untuk hal yang lain: tegak lurus.',
        },
        { id: 'siku', teks: 'Garis yang tegak lurus permukaan di titik itu', benar: true },
        {
          id: 'vertikal',
          teks: 'Garis tegak ke atas',
          benar: false,
          miskonsepsi: 'mis.normal-selalu-vertikal',
          umpanBalik: 'Hanya sama kalau permukaannya mendatar.',
        },
        {
          id: 'sejajar',
          teks: 'Garis yang sejajar permukaan',
          benar: false,
          miskonsepsi: 'mis.sudut-ke-permukaan',
          umpanBalik: 'Itu permukaannya sendiri. Normal memotongnya dengan siku.',
        },
      ],
    },
  ],
  explanation:
    'Garis normal adalah garis yang tegak lurus permukaan di titik kena. Ia tidak selalu tegak ke atas: di cermin miring, normal ikut miring; di permukaan melengkung, normal di tiap titik menunjuk ke arah berbeda. Normal ditentukan oleh permukaan saja, bukan oleh cahayanya, dan digambar di sisi tempat cahaya datang. Semua sudut optika diukur dari garis ini.',
  eksperimenRumah: {
    langkah:
      'Refleksi tanpa nilai: cari tiga permukaan melengkung di rumah (sendok, galon, helm). Di satu titik pada masing-masing benda, ke mana normalnya menunjuk? Tempelkan ujung pensil tegak lurus pada permukaan untuk mengeceknya.',
    keselamatan: 'Pakai ujung pensil yang tumpul atau sisi belakangnya, dan jangan menekan permukaan kaca atau helm dengan keras.',
  },
} as const satisfies KontenLesson

/** Spek dan teks diagram pasang-garis (slot `khusus`). */
export const diagO09 = {
  umum: {
    putarKiri: 'Putar garis berlawanan arah jarum jam',
    putarKanan: 'Putar garis searah jarum jam',
    periksa: 'Periksa',
    tepat: 'Tepat! Garismu siku dengan permukaan di titik itu.',
    petunjuk: 'Busur: garismu diputar {x}° dari permukaan.',
    percobaan: 'percobaan',
    labelGaris: 'garismu',
    labelCahaya: 'cahaya',
  },
  datar: {
    prompt: 'Cermin datar dipasang miring 30° dari lantai. Seberkas cahaya mengenainya di titik P. Putar garis di P sampai menjadi garis normal.',
    judulSvg: 'Cermin miring 30° dari lantai, berkas cahaya mengenai titik P',
    spek: {
      kind: 'pasang-garis',
      langkah: 15,
      kunci: 120,
      kosakataTertutup: ['normal-di-titik-datang'],
      dimensiDinilai: ['jumlah', 'arah'],
      meleset: [
        {
          arah: 90,
          kode: 'vertikal',
          miskonsepsi: 'mis.normal-selalu-vertikal',
          pesan: 'Garismu tegak ke langit-langit. Di lantai datar itu memang normal, tapi cerminnya miring 30°, jadi normalnya ikut miring 30°.',
        },
        { arah: 30, kode: 'sepanjang-cermin', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: 'Garismu menempel di permukaan cermin. Normal justru memotong permukaan dengan siku.' },
        { arah: 210, kode: 'sepanjang-cermin', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: 'Garismu menempel di permukaan cermin. Normal justru memotong permukaan dengan siku.' },
        {
          arah: 165,
          kode: 'searah-sinar',
          miskonsepsi: 'mis.normal-sama-dengan-sinar',
          pesan: 'Garismu mengikuti berkas cahaya. Normal tidak bergantung pada cahayanya; ia hanya ditentukan oleh permukaan.',
        },
        {
          arah: 300,
          kode: 'ke-balik-cermin',
          pesan: 'Garismu sudah siku, tapi menunjuk ke balik cermin. Untuk optika, normal digambar di sisi tempat cahaya datang.',
        },
      ],
      pesanLainnya: 'Periksa busurnya: sudut antara garismu dan cermin harus 90°.',
    },
  },
  cekung: {
    prompt: 'Sekarang di bagian dalam mangkuk (cekung). Cahaya mengenai titik Q yang dekat dengan bibir mangkuk. Pasang garis normal di Q.',
    judulSvg: 'Penampang mangkuk cekung, cahaya mengenai titik Q dekat bibirnya',
    spek: {
      kind: 'pasang-garis',
      langkah: 15,
      kunci: 135,
      kosakataTertutup: ['normal-di-titik-datang'],
      dimensiDinilai: ['jumlah', 'arah'],
      meleset: [
        {
          arah: 90,
          kode: 'vertikal',
          miskonsepsi: 'mis.normal-satu-arah',
          pesan: 'Di dasar mangkuk, normal memang tegak. Di dekat bibir, permukaannya sudah miring, jadi normalnya miring juga. Bayangkan sepotong kecil permukaan di Q sebagai cermin datar kecil.',
        },
        {
          arah: 315,
          kode: 'keluar',
          pesan: 'Garisnya sudah siku, tapi menunjuk ke dalam dinding mangkuk. Untuk optika, normal digambar di sisi tempat cahaya datang.',
        },
        { arah: 45, kode: 'sepanjang-permukaan', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: 'Garismu menyinggung permukaan mangkuk. Normal justru memotong permukaan dengan siku.' },
        { arah: 225, kode: 'sepanjang-permukaan', miskonsepsi: 'mis.sudut-ke-permukaan', pesan: 'Garismu menyinggung permukaan mangkuk. Normal justru memotong permukaan dengan siku.' },
        {
          arah: 105,
          kode: 'searah-sinar',
          miskonsepsi: 'mis.normal-sama-dengan-sinar',
          pesan: 'Garismu mengikuti berkas cahaya. Normal tidak bergantung pada cahayanya; ia hanya ditentukan oleh permukaan.',
        },
      ],
      pesanLainnya: 'Periksa busurnya: sudut antara garismu dan potongan kecil permukaan di Q harus 90°.',
    },
  },
} as const satisfies { readonly umum: Readonly<Record<string, string>>; readonly datar: SoalPasangGaris; readonly cekung: SoalPasangGaris }
