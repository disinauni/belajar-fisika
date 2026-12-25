<div align="center">

  <img src="public/favicon.svg" width="64" height="64" alt="Belajar Fisika Logo" />

  <h1>Belajar Fisika</h1>

  <p>Platform belajar fisika gratis, interaktif, dan bilingual, mulai dari nol prasyarat.</p>

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
  [![Version](https://img.shields.io/badge/version-v0.1.0--beta.1-orange)](./CHANGELOG.md)
  [![CI](https://github.com/disinauni/belajar-fisika/actions/workflows/ci.yml/badge.svg)](https://github.com/disinauni/belajar-fisika/actions/workflows/ci.yml)
  [![Deploy](https://img.shields.io/badge/Live-belajar--fisika.disinauni.my.id-black?logo=vercel)](https://belajar-fisika.disinauni.my.id)
  [![Astro](https://img.shields.io/badge/Astro-v7-FF5D01?logo=astro&logoColor=white)](https://astro.build)
  [![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
  [![Tests](https://img.shields.io/badge/unit%20tests-327%20passing-brightgreen?logo=vitest)](./src/__tests__)
  [![E2E](https://img.shields.io/badge/e2e-17%20passing-brightgreen?logo=playwright)](./src/__tests__/e2e)
  [![KaTeX](https://img.shields.io/badge/KaTeX-math-329894)](https://katex.org)

</div>

---

## Tentang Project

**Belajar Fisika** adalah jalur belajar mandiri yang dimulai dari **nol prasyarat**: tidak perlu tahu apa pun sebelumnya, dan tidak ada syarat usia atau jenjang sekolah. Situs ini sengaja **bukan** pendamping kurikulum sekolah mana pun; urutan materinya mengikuti graf prasyarat konsep hasil riset kurikulum, sehingga setiap pelajaran hanya memakai apa yang sudah dibangun di pelajaran sebelumnya.

Rilis pertama berisi **satu rantai vertikal utuh: optika geometris**, dari kamar gelap dan kamera lubang jarum (#1, #7) sampai teleskop dua lensa (#36) yang menutup lingkaran kembali ke lubang jarum. Setiap pelajaran dibangun dan diuji dulu di [riset-prototype](https://github.com/disinauni/riset-prototype) sebelum dibawa ke sini.

Seperti Belajar Matematika, situs ini tidak menjalankan kode. Latihannya berupa **peraga cahaya interaktif**: mematikan lampu dan memutar senter, menggeser cermin, memiringkan laser di kolam, memindah lilin di depan lensa. Setiap sinar dihitung oleh penelusur sinar 2D sendiri dengan hukum yang sama dengan yang dipelajari, dan semuanya berjalan 100% di browser.

Bagian dari [ekosistem disinauni](https://disinauni.my.id) bersama [Belajar C++](https://github.com/disinauni/belajar-cpp), [Belajar Python](https://github.com/disinauni/belajar-python), [Belajar SQL](https://github.com/disinauni/belajar-sql), [Belajar Golang](https://github.com/disinauni/belajar-golang), [Belajar Rust](https://github.com/disinauni/belajar-rust), [Belajar Matematika](https://github.com/disinauni/belajar-matematika), [Belajar Logika](https://github.com/disinauni/belajar-logika), dan [Belajar Algoritma](https://github.com/disinauni/belajar-algoritma).

---

## Fitur

- **Tebak dulu, baru coba**: setiap peraga dibuka dengan tebakan. Kontrolnya baru terbuka sesudah itu, lalu cahayanya yang menjawab, dan bagian "Yang barusan terjadi" merujuk ke apa yang baru dilihat
- **Penelusur sinar sendiri**: pantulan, pembiasan Snell, pemantulan sempurna, lensa tipis, cermin lengkung, dispersi warna; deterministik, tanpa mesin fisika permainan
- **Besaran bersatuan**: isian angka memeriksa satuan dan awalan (cm, m, °, dioptri), desimal koma/titik menurut bahasa, dan mengenali kekeliruan khas (tanda terbalik, faktor 10, faktor dua) dengan umpan balik sendiri
- **Diagram sinar yang dinilai pasti**: pelajar memilih aturan dari palet tertutup, bukan menggambar bebas
- **Persamaan lensa sebagai penjumlahan**: bentuk vergensi V′ = V + P dalam dioptri, langsung tersambung ke resep kacamata
- **Eksperimen rumah** opsional di setiap lesson, dengan catatan keselamatan yang selalu tampil
- **Bilingual**: seluruh pelajaran tersedia dalam Bahasa Indonesia dan English, dijaga oleh tipe `Terjemahan<T>` sehingga angka jawaban tidak bisa berubah diam-diam saat menerjemahkan
- **Gratis**: tanpa akun, tanpa iklan; progres tersimpan di browser (localStorage)
- **Mobile-friendly**: diuji di layar 390 px, mode terang dan gelap

---

## Kurikulum

| Unit | Topik | Lessons | Status |
|------|-------|:-------:|--------|
| 1 | Cahaya Berjalan Lurus | 7 | ✅ Tersedia |
| 2 | Normal, Sudut, dan Cermin Datar | 7 | ✅ Tersedia |
| 3 | Pembiasan | 7 | ✅ Tersedia |
| 4 | Lensa | 7 | ✅ Tersedia |
| 5 | Mata, Cermin Lengkung, dan Alat Optik | 8 | ✅ Tersedia |

**36 lessons tersedia** (rantai optika geometris lengkap) · ~16-21 jam belajar

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | [Astro v7](https://astro.build) + React islands |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Notasi rumus | [KaTeX](https://katex.org) |
| Simulasi | Penelusur sinar 2D sendiri (SVG), tanpa mesin fisika |
| Konten | MDX bilingual (frontmatter + satu island lesson per halaman) |
| Unit Testing | Vitest + jsdom |
| E2E Testing | Playwright |
| Deployment | Vercel (static) |

---

## Memulai Development

### Prerequisites

- Node.js 22+

### Instalasi

```bash
git clone https://github.com/disinauni/belajar-fisika.git
cd belajar-fisika
npm install
npm run dev
```

Buka **http://localhost:4321** di browser.

### Scripts

```bash
npm run dev        # Development server (localhost:4321)
npm run build      # Production build (static)
npm run preview    # Preview production build
npm run typecheck  # TypeScript type checking
npm test           # Unit tests (vitest)
npm run test:e2e   # E2E tests (playwright) — auto-start dev server (lokal) / preview build (CI)
```

---

## Struktur Project

```
belajar-fisika/
├── public/
│   ├── images/               # Ilustrasi SVG (lensa dan fokus di beranda)
│   ├── favicon.svg
│   ├── og-default.svg
│   └── og-default.png        # Versi PNG untuk social preview
├── src/
│   ├── __tests__/
│   │   ├── inti/             # Unit tests pemeriksa besaran & satuan (dibawa dari riset-prototype)
│   │   ├── optika/           # Unit tests penelusur sinar & logika peraga
│   │   ├── lib/              # Unit tests — progress, i18n, penjaga sisa nama lama
│   │   └── e2e/              # E2E smoke tests (Playwright)
│   ├── inti/                 # Generik lintas topik: bahasa, besaran/satuan, latihan bergerbang, panggung tebakan
│   ├── optika/               # Rantai optika, satu sumber dengan riset-prototype
│   │   ├── lib/              # Penelusur sinar, vergensi, logika peraga
│   │   ├── components/       # Meja optik SVG, peraga, diagram sinar
│   │   ├── content/          # Teks lesson Indonesia (sumber kebenaran) + en/ (terjemahan)
│   │   └── lessons/          # LessonONN: island yang dipasang di halaman MDX
│   ├── content/
│   │   ├── lessons-id/       # Halaman lesson Bahasa Indonesia (MDX: frontmatter + island)
│   │   └── lessons-en/       # Halaman lesson English
│   ├── components/           # Layout, navigasi, toggle tema & bahasa
│   ├── layouts/              # BaseLayout, PageLayout, LessonLayout
│   ├── lib/                  # i18n, progress, curriculum
│   ├── pages/[lang]/         # /id/* dan /en/* — beranda, kurikulum, lesson, progres, tentang
│   ├── styles/               # global.css
│   └── types/
├── vitest.config.ts
├── playwright.config.ts
└── tailwind.config.ts
```

### Menambah lesson

Lesson **tidak ditulis langsung di sini**. Alurnya:

1. Bangun dan uji lesson di [riset-prototype](https://github.com/disinauni/riset-prototype) (`peraga-fisika/`), termasuk terjemahan `content/en/` yang wajib `satisfies Terjemahan<typeof lessonONN>`.
2. Salin `src/inti/` dan `src/optika/` (beserta tesnya) apa adanya; isinya harus identik dengan prototipe.
3. Tambah dua halaman MDX (`lessons-id/` dan `lessons-en/`) berisi frontmatter dan satu baris island:

```mdx
---
title: "Judul dari lessonONN.title"
unit: 3
lesson: 18
description: "Deskripsi singkat"
objectives:
  - "Tujuan pembelajaran"
estimatedTime: 35
node: "opt.O27"
---

import { LessonO27 } from '@/optika/lessons/LessonO27'

<LessonO27 client:load lang="id" />
```

4. Daftarkan lesson di `src/lib/curriculum.ts` dan buka unitnya (`isAvailable: true`).

---

## Deployment

Live di **[belajar-fisika.disinauni.my.id](https://belajar-fisika.disinauni.my.id)**. Setiap push ke `main` akan trigger deployment otomatis via Vercel.

Project ini fully static (tidak ada server/SSR, semua pemeriksaan latihan berjalan client-side), dan tidak ada environment variable atau secret yang perlu diset. `vercel.json` sudah menyiapkan cache immutable untuk aset build dan security headers (CSP, X-Frame-Options, dll).

---

## Lisensi

Dirilis di bawah [MIT License](./LICENSE). Bebas digunakan, dimodifikasi, dan didistribusikan.

---

<div align="center">
  <sub>Dibuat dengan ❤️ untuk pelajar Indonesia &middot; <a href="https://belajar-fisika.disinauni.my.id">belajar-fisika.disinauni.my.id</a> &middot; bagian dari <a href="https://disinauni.my.id">disinauni</a></sub>
</div>
