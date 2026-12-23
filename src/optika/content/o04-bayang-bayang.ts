import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Node O04: bayang-bayang, umbra dan penumbra (rezim FN, lapisan sin).
 * Lesson #4 v1. Instrumen: DIAG sinar-tepi (M12-02, slot `khusus`),
 * NUM+satuan, PG, PG leksikal (isi ID dan EN sengaja berbeda, 03 checklist H).
 * Peraga: lampu batang yang bisa dipanjangkan + inset "yang dilihat semut".
 */
const umpanLeksikal =
  'Bayang-bayang adalah tempat yang tidak kebagian cahaya (pohon, tiang, tangan di bawah lampu). Bayangan adalah gambar benda yang dibentuk cahaya (di cermin, di layar kamera lubang jarum). Sehari-hari keduanya memang sering tertukar.'

export const lessonO04 = {
  node: 'opt.O04',
  title: 'Bayang-bayang: Gelap Pekat dan Gelap Samar',
  judulLatihan: 'Latihan: Menggambar Batas Bayang-bayang',
  pengait: 'Angkat tanganmu di atas meja, di bawah lampu. Bayang-bayangnya punya bagian yang gelap pekat dan pinggiran yang lebih samar.',
  peraga: {
    label: 'Peraga: Lampu yang Bisa Melebar',
    pemicu: 'Lampu dipanjangkan dari sebesar kelereng menjadi sepanjang penggaris. Apa yang terjadi pada bayang-bayang bola di dinding?',
    opsiTebakan: [
      { id: 'gelap-tajam', teks: 'Makin gelap dan makin tajam' },
      { id: 'pekat-mengecil', teks: 'Bagian gelap pekat mengecil, dikelilingi pinggiran samar yang melebar' },
      { id: 'tetap', teks: 'Tidak berubah; bayang-bayang selalu seukuran bola' },
      { id: 'hilang', teks: 'Bayang-bayang hilang karena lampu besar menerangi semuanya' },
    ],
    umpanBalikTebakan: {
      'gelap-tajam':
        'Masuk akal kalau lampu besar dibayangkan "lebih kuat". Tapi tajamnya bayang-bayang ditentukan oleh ukuran lampu: lampu kecil memberi tepi tajam, lampu panjang memberi tepi samar.',
      'pekat-mengecil': 'Tepat. Lampu makin panjang, bagian gelap pekat menyempit dan pinggiran samar melebar.',
      tetap:
        'Dengan lampu kecil, bayang-bayang memang terlihat seperti jiplakan bola. Tapi bayang-bayang bukan benda yang ikut bola. Ia tempat yang tidak kebagian cahaya, dan tempat itu berubah kalau lampunya berubah.',
      hilang:
        'Untuk lampu yang jauh lebih lebar dari bola dan sangat dekat, bagian pekat memang bisa lenyap. Di sini belum: masih ada tempat yang tidak bisa melihat lampu sama sekali.',
    },
    labelSlider: 'Panjang lampu',
    panjangkan: 'Sekarang panjangkan lampunya dengan slider, sampai minimal 10 cm, dan lihat dindingnya.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Ternyata bagian gelap pekat mengecil',
    labelModel: 'Model: lampu berupa batang lurus; terang dinding = bagian panjang lampu yang terlihat dari titik itu.',
    tantangan: 'Taruh semut di tiga tempat: tempat ia melihat lampu utuh, sebagian lampu, dan tidak sama sekali.',
    syaratPanjang: 'Panjang lampu minimal 10 cm untuk tantangan ini.',
    labelSemut: 'Semut',
    naik: 'Pindahkan semut naik 1 cm',
    turun: 'Pindahkan semut turun 1 cm',
    judulInset: 'Yang dilihat semut',
    daerah: {
      utuh: 'lampu utuh',
      sebagian: 'sebagian lampu',
      tidak: 'tidak sama sekali',
    },
    semutMelihat: 'Semut melihat',
    sudahDicoba: 'Sudah dicoba:',
    labelLampu: 'lampu',
    labelBola: 'bola',
    labelDinding: 'dinding',
    ringkasan: {
      lampu: 'Panjang lampu',
      semut: 'Semut di',
    },
    diag: {
      prompt:
        'Lampu LED batang sepanjang 6 cm dan sebuah kotak setinggi 12 cm berpusat pada garis yang sama. Kotak berada 30 cm dari lampu, layar 60 cm dari lampu. Pasang dua sinar yang membatasi bagian gelap pekat di layar.',
      label: 'Diagram: lampu batang, kotak, dan layar (tampak samping)',
      aturan: {
        'atas-atas': 'atas lampu → atas kotak',
        'bawah-bawah': 'bawah lampu → bawah kotak',
        'atas-bawah': 'atas lampu → bawah kotak',
        'bawah-atas': 'bawah lampu → atas kotak',
      },
      palet: 'Palet sinar (pasang dua):',
      periksa: 'Periksa',
      pesanBenar:
        'Tepat! Dua sinar itu membatasi bagian gelap pekat. Mesin menambahkan dua sinar bersilang (abu) yang membatasi pinggiran samar. Layar kini diwarnai, dengan kisi 1 cm.',
      umpanBalik: {
        bersilang:
          'Sinar bersilang ini memang menandai batas, tapi batas luar pinggiran samar. Di luar garis ini, semut melihat lampu utuh. Untuk bagian gelap pekat, cari garis yang menandai tempat lampu tepat tertutup seluruhnya.',
        satu: 'Bagian gelap punya dua tepi, atas dan bawah. Satu sinar hanya menandai salah satunya.',
        kosong: 'Pasang dulu sinar dari palet.',
      },
      labelLampu: 'lampu',
      labelKotak: 'kotak',
      labelLayar: 'layar',
    },
  },
  sesudahPeraga: [
    'Dari tempat semut berdiri, ceritanya sederhana. Di bagian gelap pekat, bola menutupi seluruh lampu, jadi tidak ada cahaya yang sampai. Bagian ini disebut umbra. Di pinggiran samar, bola hanya menutupi sebagian lampu, jadi sebagian cahaya masih datang. Bagian ini disebut penumbra. Lampu sebesar kelereng hampir tidak punya "sebagian", karena itu bayang-bayangnya tajam.',
    'Jadi bayang-bayang bukan benda, bukan pula jiplakan bola yang menempel di dinding. Bayang-bayang adalah tempat yang tidak kebagian cahaya. Batasnya bisa dicari dengan sinar yang menyerempet tepi bola dari ujung-ujung lampu.',
    'Gerhana matahari bekerja persis begini. Orang di umbra Bulan melihat Matahari tertutup penuh; orang di penumbra melihatnya tertutup sebagian.',
    'Satu catatan bahasa: bayang-bayang (tempat gelap) berbeda dengan bayangan, gambar benda di cermin atau lensa. Keduanya sering tertukar, padahal maksudnya hampir berlawanan.',
  ],
  description: 'Tebak dulu, panjangkan lampunya, lalu bawa semut ke tempat yang melihat lampu utuh, sebagian, dan tidak sama sekali.',
  latihan: [
    { kind: 'khusus', id: 'diag-tepi', judul: 'Sinar Tepi Bagian Gelap Pekat' },
    {
      kind: 'num-satuan',
      id: 'num-lebar-umbra',
      judul: 'Lebar Bagian Gelap Pekat',
      prompt: 'Dari diagrammu, berapa lebar bagian gelap pekat di layar?',
      soal: {
        nilai: 18,
        satuan: 'cm',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 12,
            miskonsepsi: 'mis.bayang-seukuran-benda',
            pesan: 'Itu tinggi kotaknya. Bagian gelap pekat di layar lebih lebar daripada kotak, karena sinar tepinya menyebar setelah melewati kotak.',
          },
          { nilai: 30, miskonsepsi: 'mis.umbra-penumbra-tertukar', pesan: 'Itu seluruh bayang-bayang, termasuk pinggiran samar. Pertanyaannya hanya bagian yang gelap pekat.' },
          { nilai: 6, miskonsepsi: 'mis.bayang-seukuran-sumber', pesan: 'Itu panjang lampunya.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-dua-lampu',
      judul: 'Dua Lampu',
      prompt: 'Dua lampu kecil tergantung di langit-langit, berjauhan sedikit. Sebuah bola digantung di bawahnya. Apa yang tampak di lantai?',
      opsi: [
        {
          id: 'satu-gelap',
          teks: 'Satu bayang-bayang yang dua kali lebih gelap',
          benar: false,
          miskonsepsi: 'mis.dua-sumber-satu-bayang',
          umpanBalik:
            'Masuk akal kalau bayang-bayang dianggap "dibuat" oleh bola, makin banyak lampu makin pekat. Pakai cara semut: dari tiap titik lantai, berapa lampu yang masih terlihat?',
        },
        { id: 'dua-tumpang', teks: 'Dua bayang-bayang yang sebagian bertumpuk: bagian bertumpuk gelap pekat, sisanya samar', benar: true },
        {
          id: 'tidak-ada',
          teks: 'Tidak ada bayang-bayang, karena lampu satu menerangi bayang-bayang lampu lain',
          benar: false,
          umpanBalik:
            'Separuh benar: tempat yang hanya terhalang dari satu lampu memang tetap diterangi lampu lainnya, jadi hanya samar. Tapi di tempat yang terhalang dari keduanya, tidak ada cahaya sama sekali.',
        },
        {
          id: 'dua-pekat',
          teks: 'Dua bayang-bayang terpisah yang sama-sama gelap pekat',
          benar: false,
          miskonsepsi: 'mis.bayang-sebagai-benda',
          umpanBalik: 'Setiap bayang-bayang dari satu lampu masih disinari lampu yang lain, jadi tidak pekat, kecuali di bagian yang bertumpuk.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-kata',
      judul: 'Kata yang Tepat',
      prompt: 'Kalimat mana yang memakai kata dengan TEPAT?',
      opsi: [
        { id: 'a', teks: '"Bayang-bayang wajahku terlihat jelas di cermin."', benar: false, miskonsepsi: 'mis.bayangan-bayang-bayang', umpanBalik: umpanLeksikal },
        { id: 'b', teks: '"Siang bolong, bayangan tiang listrik hampir tidak ada."', benar: false, miskonsepsi: 'mis.bayangan-bayang-bayang', umpanBalik: umpanLeksikal },
        { id: 'c', teks: '"Bayang-bayang pohon memanjang menjelang magrib."', benar: true },
        { id: 'd', teks: '"Bayangan dan bayang-bayang sama artinya."', benar: false, miskonsepsi: 'mis.bayangan-bayang-bayang', umpanBalik: umpanLeksikal },
      ],
    },
  ],
  explanation:
    'Bayang-bayang adalah tempat yang tidak kebagian cahaya. Dari umbra, sumber cahaya tertutup seluruhnya; dari penumbra, hanya sebagian. Batas umbra ditemukan dengan sinar dari ujung atas sumber ke tepi atas benda dan dari ujung bawah ke tepi bawah; batas luar penumbra dengan dua sinar yang bersilang. Makin besar sumbernya, makin sempit umbra dan makin lebar penumbra, sehingga tepi bayang-bayang makin samar.',
  eksperimenRumah: {
    langkah:
      'Pegang tanganmu 10 cm di atas meja, sekali di bawah senter HP (lampu kecil) dan sekali di bawah lampu neon atau LED panjang. Tebak dulu: di bawah lampu mana tepi bayang-bayang lebih tajam? Lalu angkat tanganmu pelan-pelan makin tinggi. Apa yang terjadi pada bagian pekat? Bonus gerhana: bola plastik kecil, senter, dan dinding.',
    keselamatan:
      'Jangan menatap lampu atau Matahari secara langsung. Kalau ingin mengamati gerhana sungguhan, pakai cara di lesson #7, jangan kacamata hitam biasa.',
  },
} as const satisfies KontenLesson
