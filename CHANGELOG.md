# Changelog

Semua perubahan penting pada proyek belajar-fisika dicatat di file ini. Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added
- Live di `belajar-fisika.disinauni.my.id`; README kini menautkan domain tersebut (badge Deploy, bagian Deployment, footer).
- Kerangka situs keluarga `belajar-*` (Astro v7, React islands, TypeScript strict, Tailwind v4, i18n `/id/` + `/en/`, mode gelap, progres di localStorage), disalin dari belajar-matematika lalu diganti identitasnya: kunci localStorage `belajar-fisika-*`, URL, manifest, dan teks situs.
- **Rantai v1: Optika Geometris**, 36 lesson × ID/EN dalam 5 unit: Cahaya Berjalan Lurus (#1–#7), Normal, Sudut, dan Cermin Datar (#8–#14), Pembiasan (#15–#21), Lensa (#22–#28), serta Mata, Cermin Lengkung, dan Alat Optik (#29–#36). Lingkarannya ditutup oleh teleskop dua lensa (#36), yang kembali ke kamera lubang jarum (#7). Setiap lesson dibangun dan diuji dulu di riset-prototype (`peraga-fisika/`) lalu disalin 1:1 ke `src/inti/` dan `src/optika/`.
- Penelusur sinar 2D sendiri (`src/optika/lib/sinar.ts`): cermin datar dan lengkung, pembiasan Snell dengan pemantulan sempurna, lensa tipis ideal, dispersi per warna. Deterministik dan tanpa mesin fisika permainan, jadi setiap sinar yang tampil dihitung dengan hukum yang sama dengan yang dipelajari.
- Persamaan lensa diajarkan dalam bentuk vergensi (V′ = V + P, dalam dioptri), dengan cermin lengkung sebagai transfer dari lensa (P = 2/R).
- Isian besaran bersatuan dengan pemeriksa yang mengenali satuan, awalan, desimal koma/titik menurut bahasa, serta jawaban yang salah karena tanda, faktor 10, atau faktor dua, dan menampilkan umpan balik khusus untuk tiap kekeliruan.
- Diagram sinar terstruktur yang dinilai pasti: pelajar memilih aturan dari palet tertutup (mis. "sejajar sumbu → lewat F′"), bukan menggambar bebas.
- Eksperimen rumah opsional di setiap lesson, dengan blok keselamatan yang selalu tampil (mis. jangan memusatkan cahaya matahari dengan lensa).
- Lencana unit dan tes progres diturunkan dari kurikulum, bukan dari jumlah lesson yang ditulis tangan.
- Tes penjaga yang gagal bila masih ada rujukan situs asal (belajar-matematika, kombinatorika) di kode, manifest, atau konfigurasi.
- Branding sendiri: favicon dan og-image hijau zamrud dengan ikon lensa cembung (tiga sinar sejajar bertemu di titik fokus kuning), ilustrasi beranda lensa dan fokus.
- CI (typecheck, unit test, build, e2e) dan `vercel.json` dengan security headers.
- README: [Belajar Logika](https://github.com/disinauni/belajar-logika) ditambahkan ke daftar situs saudara di paragraf ekosistem disinauni.
- README: [Belajar Algoritma](https://github.com/disinauni/belajar-algoritma) ditambahkan ke daftar situs saudara di paragraf ekosistem disinauni.

### Fixed
- CSP `font-src` kini mengizinkan `data:`, sehingga font KaTeX yang dibundel sebagai data URI (KaTeX_Size3, untuk kurung besar) tidak lagi diblokir di produksi.
- Judul unit yang panjang di sidebar (mis. "Eyes, Curved Mirrors, and Optical Instruments") kini turun baris alih-alih mendorong tombol panah keluar dan memunculkan gulir horizontal di sidebar.
- Ikon merek di footer masih pohon pilihan milik belajar-matematika (sisa penyalinan kerangka); kini lensa cembung yang sama dengan header.
- `theme_color` di `manifest.json` masih ungu milik belajar-matematika (sisa penyalinan kerangka); kini emerald `#047857`, sama dengan `theme-color` di halaman, sehingga bilah judul saat dipasang sebagai aplikasi berwarna benar.
