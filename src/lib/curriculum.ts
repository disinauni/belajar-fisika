import type { Language } from '@/types/lesson'
import type { UnitMetadata } from '@/types/lesson'

/**
 * Rantai optika geometris v1 (riset/research/fisika-kurikulum), 36 node
 * dalam 5 unit. Unit yang belum dibuka sengaja tanpa daftar pelajaran
 * supaya tidak ada tautan ke halaman yang belum ada.
 * Berkas ini dibuat oleh skrip porting; judul diambil dari konten lesson.
 */
export const CURRICULUM_ID: UnitMetadata[] = [
  {
    id: 1,
    slug: 'unit-1',
    title: { id: 'Cahaya Berjalan Lurus', en: 'Light Travels in Straight Lines' },
    description: {
      id: 'Sumber cahaya, sinar, bayang-bayang, cara mata melihat, pemantulan baur, sampai kamera lubang jarum.',
      en: 'Light sources, rays, shadows, how eyes see, diffuse reflection, up to the pinhole camera.',
    },
    estimatedHours: '2-3',
    projectTitle: { id: 'Kamera Lubang Jarum', en: 'The Pinhole Camera' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-1/01-sumber-cahaya', title: { id: 'Yang Bersinar dan yang Disinari', en: 'Things That Shine and Things That Are Lit' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/02-cahaya-lurus', title: { id: 'Cahaya Merambat Lurus', en: 'Light Travels in a Straight Line' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/03-sinar-gambar', title: { id: 'Sinar Itu Gambar, Bukan Benda', en: 'A Ray Is a Drawing, Not a Thing' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/04-bayang-bayang', title: { id: 'Bayang-bayang: Gelap Pekat dan Gelap Samar', en: 'Shadows: Deep Dark and Soft Dark' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/05-cara-melihat', title: { id: 'Bagaimana Kita Bisa Melihat?', en: 'How Do We See?' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/06-pantulan-baur', title: { id: 'Kenapa Tembok Tidak Jadi Cermin?', en: 'Why Isn\'t a Wall a Mirror?' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/07-lubang-jarum', title: { id: 'Kamera Lubang Jarum', en: 'The Pinhole Camera' }, estimatedTime: 30, isProject: false },
    ],
  },
  {
    id: 2,
    slug: 'unit-2',
    title: { id: 'Normal, Sudut, dan Cermin Datar', en: 'Normals, Angles, and Plane Mirrors' },
    description: {
      id: 'Garis normal, mengukur sudut dan sebarannya, hukum pemantulan, bayangan maya, dan medan pandang cermin.',
      en: 'The normal line, measuring angles and their spread, the law of reflection, virtual images, and a mirror\'s field of view.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Medan Pandang Cermin Datar', en: 'A Plane Mirror\'s Field of View' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-2/08-garis-normal', title: { id: 'Garis Normal', en: 'The Normal' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-2/09-sudut-datang', title: { id: 'Sudut Datang dan Sudut Pantul', en: 'The Angle of Incidence and the Angle of Reflection' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-2/10-sebaran-ukuran', title: { id: 'Mengukur Sudut dan Sebarannya', en: 'Measuring Angles and Their Spread' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/11-hukum-pemantulan', title: { id: 'Hukum Pemantulan', en: 'The Law of Reflection' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/12-bayangan-cermin', title: { id: 'Bayangan pada Cermin Datar', en: 'The Image in a Flat Mirror' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/13-maya-nyata', title: { id: 'Bayangan Maya dan Bayangan Nyata', en: 'Virtual Images and Real Images' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/14-medan-pandang', title: { id: 'Medan Pandang Cermin Datar', en: 'Field of View of a Flat Mirror' }, estimatedTime: 30, isProject: false },
    ],
  },
  {
    id: 3,
    slug: 'unit-3',
    title: { id: 'Pembiasan', en: 'Refraction' },
    description: {
      id: 'Cahaya berbelok di batas medium, indeks bias, hukum Snell, kedalaman semu, pemantulan sempurna, dan prisma.',
      en: 'Light bending at a boundary, refractive index, Snell\'s law, apparent depth, total internal reflection, and prisms.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Prisma & Dispersi', en: 'Prisms & Dispersion' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-3/15-koin-cangkir', title: { id: 'Cahaya Berbelok di Permukaan Air', en: 'Light Bends at the Surface of Water' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-3/16-arah-belok', title: { id: 'Mendekati atau Menjauhi Garis Normal?', en: 'Towards the Normal, or Away from It?' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/17-indeks-bias', title: { id: 'Bilangan yang Tidak Berubah: Lingkaran Snell', en: 'The Number That Stays Put: Snell\'s Circle' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/18-hukum-snell', title: { id: 'Hukum Snell', en: 'Snell\'s Law' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-3/19-kedalaman-semu', title: { id: 'Kedalaman Semu', en: 'Apparent Depth' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/20-pemantulan-sempurna', title: { id: 'Saat Cahaya Tidak Bisa Keluar', en: 'When Light Cannot Get Out' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/21-prisma-dispersi', title: { id: 'Prisma dan Warna Cahaya', en: 'Prisms and the Colours of Light' }, estimatedTime: 25, isProject: false },
    ],
  },
  {
    id: 4,
    slug: 'unit-4',
    title: { id: 'Lensa', en: 'Lenses' },
    description: {
      id: 'Lensa sebagai dua permukaan bias, titik fokus, diagram sinar, dioptri, persamaan lensa bentuk vergensi, dan lensa cekung.',
      en: 'Lenses as two refracting surfaces, the focal point, ray diagrams, dioptres, the lens equation in vergence form, and diverging lenses.',
    },
    estimatedHours: '4-5',
    projectTitle: { id: 'Lensa Cekung', en: 'Diverging Lenses' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-4/22-lensa-dua-belokan', title: { id: 'Lensa Adalah Dua Belokan', en: 'A Lens Is Two Bends' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/23-titik-fokus', title: { id: 'Titik Fokus dan Cara Mengukurnya', en: 'The Focal Point and How to Measure It' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-4/24-tiga-sinar', title: { id: 'Dari Ribuan Sinar, Tiga yang Bisa Ditebak', en: 'Out of Thousands of Rays, Three You Can Predict' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/25-tutup-separuh', title: { id: 'Tutup Separuh Lensanya', en: 'Cover Half the Lens' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-4/26-kekuatan-lensa', title: { id: 'Angka di Resep Kacamata', en: 'The Number on a Glasses Prescription' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/27-persamaan-vergensi', title: { id: 'Menjumlahkan Dioptri: Di Mana Bayangan Jatuh?', en: 'Adding Dioptres: Where Does the Image Land?' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-4/28-lensa-cekung', title: { id: 'Lensa Cekung', en: 'Diverging Lenses' }, estimatedTime: 30, isProject: false },
    ],
  },
  {
    id: 5,
    slug: 'unit-5',
    title: { id: 'Mata, Cermin Lengkung, dan Alat Optik', en: 'Eyes, Curved Mirrors, and Optical Instruments' },
    description: {
      id: 'Mata dan kacamata, kaca pembesar, cermin lengkung sebagai transfer dari lensa, batas model, kamera, dan teleskop.',
      en: 'Eyes and glasses, magnifiers, curved mirrors as a transfer from lenses, the limits of the model, cameras, and the telescope.',
    },
    estimatedHours: '4-5',
    projectTitle: { id: 'Teleskop Dua Lensa', en: 'The Two-Lens Telescope' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-5/29-mata-akomodasi', title: { id: 'Mata dan Akomodasi', en: 'The Eye and Accommodation' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/30-cacat-mata', title: { id: 'Cacat Mata dan Kacamata', en: 'Eye Defects and Glasses' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-5/31-kaca-pembesar', title: { id: 'Kaca Pembesar', en: 'The Magnifying Glass' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/32-cermin-lengkung', title: { id: 'Cermin Lengkung', en: 'Curved Mirrors' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/33-cermin-cekung-cembung', title: { id: 'Cermin Cekung dan Cembung', en: 'Concave and Convex Mirrors' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/34-aberasi-sferis', title: { id: 'Aberasi Sferis', en: 'Spherical Aberration' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/35-kamera', title: { id: 'Kamera dan Kamera HP', en: 'Cameras and Phone Cameras' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/36-teleskop', title: { id: 'Teleskop', en: 'The Telescope' }, estimatedTime: 35, isProject: false },
    ],
  },
]

export function getCurriculum(_lang: Language): UnitMetadata[] {
  return CURRICULUM_ID
}

export function getUnit(slug: string): UnitMetadata | undefined {
  return CURRICULUM_ID.find(u => u.slug === slug)
}

export function getTotalLessons(): number {
  return CURRICULUM_ID.reduce((sum, unit) => sum + unit.lessons.length, 0)
}

export function getNextLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  const allLessons = CURRICULUM_ID.flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx === -1 || idx >= allLessons.length - 1) return null
  const next = allLessons[idx + 1]
  if (!next) return null
  return { slug: next.slug, unitSlug: next.unitSlug }
}

export function getPrevLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  const allLessons = CURRICULUM_ID.flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx <= 0) return null
  const prev = allLessons[idx - 1]
  if (!prev) return null
  return { slug: prev.slug, unitSlug: prev.unitSlug }
}

export function getLessonUrl(lang: Language, lessonSlug: string): string {
  const parts = lessonSlug.split('/')
  if (parts.length !== 2) return `/${lang}/curriculum`
  const [unitSlug, lessonId] = parts
  return `/${lang}/learn/${unitSlug}/${lessonId}`
}
