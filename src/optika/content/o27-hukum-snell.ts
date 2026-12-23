import type { KontenLesson } from '../../inti/lib/latihan.js'

/**
 * Lesson #18 v1: node O27 (naskah 07 §2 #18). Hukum Snell; sinus dinamai
 * sebagai jarak ke normal pada lingkaran berjari-jari 1 (J), arcsin lewat
 * alat "sudut dari sinus" (A, F3). Peraga: gandakan sudutnya (40° -> 80°).
 */
export const lessonO27 = {
  node: 'opt.O27',
  title: 'Hukum Snell',
  judulLatihan: 'Latihan: Memakai Hukum Snell',
  pengait: 'Laser yang masuk ke air dengan sudut 40° berbelok menjadi sekitar 29°. Kalau sudut datangnya dijadikan dua kali lipat, apa yang terjadi?',
  peraga: {
    label: 'Peraga: Gandakan Sudutnya',
    pemicu: 'Sudut datang dari 40° menjadi 80°. Sudut biasnya menjadi…',
    opsiTebakan: [
      { id: 'dua-kali', teks: 'Tepat dua kali lipat, ±58°' },
      { id: 'kurang', teks: 'Naik, tapi kurang dari dua kali lipat (±48°)' },
      { id: 'lebih', teks: 'Naik lebih dari dua kali lipat' },
      { id: 'tetap', teks: 'Tetap ±29°' },
    ],
    umpanBalikTebakan: {
      'dua-kali': 'Dugaan yang paling sering: kalau sudut datang berlipat dua, sudut bias juga. Busur menunjukkan 47,8°, bukan 58°. Yang berlipat sama adalah jarak ke normal di lingkaran, bukan sudutnya.',
      kurang: 'Tepat. Sudut bias naik ke 47,8°, kurang dari dua kali 28,9°.',
      lebih: 'Sudut bias memang naik, tapi justru kurang dari dua kali lipat: 47,8°. Makin dekat ke 90°, sudut makin sulit bertambah.',
      tetap: 'Sudut bias ikut naik, dari 28,9° ke 47,8°. Hanya saja tidak berlipat dua.',
    },
    labelSudut: 'Sudut datang',
    belumTebak: 'Tebak dulu, baru ubah sudutnya.',
    judulHasilTepat: 'Tebakanmu tepat',
    judulHasilMeleset: 'Kurang dari dua kali lipat',
    labelModel: 'Model: jari-jari lingkaran dibuat 1, jadi jarak ke normal langsung terbaca sebagai sinus.',
    labelAtas: 'udara',
    labelBawah: 'air (n = 1,33)',
    labelNormal: 'normal',
    sudahDicoba: 'Sudah dicoba:',
    judulBanding: 'Dari 40° ke 80°',
    barisSudutBias: 'sudut bias',
    tahapDua: 'Sekarang balik arahnya: dari jarak ke normal, cari sudutnya. Ketik 0,7405 (jarak sinar bias di 80°) ke alat di bawah.',
    contohSinus: 'mis. 0,7405',
    syaratSelesai: 'Coba 40° dan 80°, lalu pakai alat "sudut dari sinus" sekali.',
    diagram: {
      'sb-berlian-air': {
        prompt: 'Pada gambar, laser keluar dari balok berlian ke air. Pasang normal dan pilih sinar bias.',
        asal: 'berlian',
        tujuan: 'air',
        sudut: 30,
        kunci: 'menjauhi-normal',
        arah: 'turun',
        umpanBalik: {
          'mendekati-normal': 'Air membelokkan lebih lemah dari berlian. Pindah ke bahan ber-n lebih kecil berarti menjauhi normal.',
          lurus: 'n berlian 2,42 dan n air 1,33 berbeda jauh, jadi di batasnya pasti ada belokan.',
          'tidak-ada': 'Pada sudut sekecil ini sinar masih bisa keluar ke air. Hitung n₁ sin θ₁ / n₂: hasilnya kurang dari 1.',
        },
      },
    },
  },
  sesudahPeraga: [
    'Sudut datang dilipatgandakan, tetapi sudut bias tidak. Yang ikut berlipat dengan faktor yang sama adalah jarak ke normal di lingkaran. Kalau jari-jari lingkaran dibuat 1, jarak itu diberi nama: sinus sudutnya, ditulis sin θ. Jadi sinus bukan tombol misterius di kalkulator. Ia jarak sebuah titik di lingkaran berjari-jari 1 ke garis normal. Lesson sebelumnya menemukan bahwa jarak di udara dibagi jarak di bahan selalu n. Ditulis untuk dua bahan sembarang, hasilnya hukum Snell:',
    'n₁ · sin θ₁ = n₂ · sin θ₂',
    'Untuk mencari sudut dari sinusnya, pakai alat "sudut dari sinus": ia menaruh titik di lingkaran lalu membaca busurnya. Di kalkulator, tombol yang sama bernama sin⁻¹. Satu peringatan: sin tidak boleh dicoret dari kedua sisi. Kalau boleh, sudut 80° akan menghasilkan 58°, bukan 48°.',
  ],
  description: 'Tebak dulu, coba 40° lalu 80°, lalu cari sudut dari sinusnya dengan alat lingkaran.',
  latihan: [
    {
      kind: 'num-satuan',
      id: 'num-udara-kaca',
      judul: 'Udara ke Kaca',
      prompt: 'Laser dari udara (n = 1,00) masuk ke kaca (n = 1,50) dengan sudut datang 50°. Berapa sudut biasnya? Pakai alat "sudut dari sinus" di peraga atau tombol sin⁻¹.',
      placeholder: 'mis. 25,0°',
      soal: {
        nilai: 30.71,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 33.33,
            toleransiRelatif: 0.02,
            miskonsepsi: 'mis.sin-dicoret',
            pesan: 'Kamu membagi sudutnya langsung, seolah sin bisa dicoret. Yang dibagi 1,50 adalah sin 50° = 0,766, baru dicari sudutnya.',
          },
          { nilai: 0.5107, toleransiRelatif: 0.05, miskonsepsi: 'mis.sinus-dianggap-sudut', pesan: '0,51 itu sinusnya. Satu langkah lagi: ubah ke sudut.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-keluar-air',
      judul: 'Keluar dari Air',
      prompt: 'Seberkas cahaya dari lampu di dasar kolam (n air = 1,33) mengenai permukaan dengan sudut 30° terhadap normal. Berapa sudutnya di udara?',
      placeholder: 'mis. 25,0°',
      soal: {
        nilai: 41.68,
        satuan: '°',
        toleransiMutlak: 0.5,
        jebakan: [
          {
            nilai: 22.08,
            toleransiRelatif: 0.025,
            miskonsepsi: 'mis.indeks-tertukar',
            pesan: 'Itu sudut untuk cahaya yang masuk ke air. Di sini cahaya keluar dari air, jadi n = 1,33 menempel pada 30°.',
          },
          {
            nilai: 39.9,
            toleransiRelatif: 0.015,
            miskonsepsi: 'mis.sin-dicoret',
            pesan: 'Kamu mengalikan sudutnya langsung, seolah sin bisa dicoret. Yang dikali 1,33 adalah sin 30° = 0,5, baru dicari sudutnya.',
          },
          { nilai: 15, toleransiRelatif: 1, miskonsepsi: 'mis.selalu-mendekati', pesan: 'Keluar ke udara berarti menjauhi normal, jadi sudutnya harus lebih besar dari 30°.' },
        ],
      },
    },
    { kind: 'khusus', id: 'sb-berlian-air', judul: 'Berlian ke Air' },
  ],
  explanation:
    'Hukum Snell: n₁ · sin θ₁ = n₂ · sin θ₂, dengan sudut diukur dari normal dan sin θ = jarak titik di lingkaran berjari-jari 1 ke garis normal. Yang sebanding adalah sinusnya, bukan sudutnya, jadi sin tidak boleh dicoret. Langkahnya: hitung sin θ₂ = n₁ · sin θ₁ / n₂, lalu cari sudutnya dengan "sudut dari sinus" (sin⁻¹). Setiap n berpasangan dengan sudut di bahannya sendiri.',
  eksperimenRumah: {
    langkah:
      'Pakai perlengkapan yang sama dengan lesson lingkaran Snell: laser mainan, wadah bening berdinding datar berisi air, kertas busur derajat. Ukur tiga pasang sudut (sudut datang, sudut di dalam air) dari busur kertas, selalu dari garis normal. Hitung sin θ₁ / sin θ₂ untuk tiap pasang: untuk air hasilnya sekitar 1,25–1,40. Kalau jauh di luar itu, periksa: apakah sudut diukur dari normal atau dari permukaan?',
    keselamatan:
      'Jangan pernah mengarahkan laser ke mata siapa pun, termasuk lewat pantulan permukaan air atau dinding wadah. Pakai hanya laser mainan kelas 1–2 (≤1 mW). Anak di bawah 12 tahun dengan pengawasan orang dewasa.',
  },
} as const satisfies KontenLesson
