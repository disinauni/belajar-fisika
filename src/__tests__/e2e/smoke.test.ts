import { test, expect } from '@playwright/test'
import { CURRICULUM_ID } from '../../lib/curriculum'

// ── Smoke tests — verify the main pages are reachable and render content ──

test.describe('Home page', () => {
  test('loads and shows hero section', async ({ page }) => {
    await page.goto('/id')
    // judul persis nama situs, bukan "Belajar Fisika | Belajar Fisika"
    await expect(page).toHaveTitle('Belajar Fisika')
    await expect(page.locator('main h1').first()).toBeVisible()
  })

  test('EN version loads', async ({ page }) => {
    await page.goto('/en')
    await expect(page).toHaveTitle(/Learn Physics/)
  })

  test('skip-to-content link is present', async ({ page }) => {
    await page.goto('/id')
    const skipLink = page.locator('a[href="#main-content"]')
    await expect(skipLink).toHaveCount(1)
  })
})

test.describe('Curriculum page', () => {
  test('shows all 5 units', async ({ page }) => {
    await page.goto('/id/curriculum')
    await expect(page.locator('main h1').first()).toBeVisible()
    // unit-1 sampai unit-5 tercantum, terbuka atau belum
    const unitCards = page.locator('[data-unit-card]')
    await expect(unitCards).toHaveCount(5)
  })
})

test.describe('Lesson page', () => {
  const PERTAMA = '/id/learn/unit-1/01-sumber-cahaya'

  test('first lesson loads with its exercise', async ({ page }) => {
    await page.goto(PERTAMA)
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('[data-exercise-id="o01-sumber-cahaya"]')).toBeVisible()
  })

  test('breadcrumb navigation is present', async ({ page }) => {
    await page.goto(PERTAMA)
    await expect(page.locator('nav').filter({ hasText: 'Kurikulum' }).first()).toBeVisible()
  })

  test('mark complete button exists', async ({ page }) => {
    await page.goto(PERTAMA)
    await expect(page.getByRole('button', { name: /Tandai Selesai/i })).toBeVisible()
  })

  test('demo is interactive after hydration (guess, then lights out)', async ({ page }) => {
    await page.goto(PERTAMA, { waitUntil: 'networkidle' })
    // Panggung: lampu baru bisa dimatikan setelah pelajar menebak.
    const matikan = page.locator('[data-matikan-lampu]')
    await expect(matikan).toBeDisabled()
    await page.locator('[data-tebak-pilihan="bara"]').click()
    await matikan.click()
    await expect(page.locator('[data-jendela-pandang]')).toHaveAttribute('data-isi', 'bara')
    await expect(page.locator('[data-hasil-tebakan]')).toHaveAttribute('data-hasil-tebakan', 'tepat')
  })

  test('EN lesson renders the English exercise', async ({ page }) => {
    await page.goto('/en/learn/unit-1/01-sumber-cahaya', { waitUntil: 'networkidle' })
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('[data-exercise-id="o01-sumber-cahaya"]')).toContainText('torch')
  })

  test('every open lesson exists in both languages', async ({ page }) => {
    const slugs = CURRICULUM_ID.flatMap((u) => u.lessons.map((l) => l.slug))
    expect(slugs.length).toBeGreaterThan(0)
    for (const lang of ['id', 'en']) {
      for (const slug of slugs) {
        const res = await page.goto(`/${lang}/learn/${slug}`)
        expect(res?.status(), `${lang}/${slug}`).toBe(200)
      }
    }
  })
})

test.describe('Progress page', () => {
  test('loads correctly', async ({ page }) => {
    await page.goto('/id/progress')
    await expect(page).not.toHaveTitle(/404/)
    await expect(page.locator('main h1').first()).toBeVisible()
  })
})

test.describe('Navigation', () => {
  test('header nav links are present', async ({ page }) => {
    await page.goto('/id')
    await expect(page.locator('header').getByRole('link', { name: 'Kurikulum' })).toBeVisible()
    await expect(page.locator('header').getByRole('link', { name: 'Progres' })).toBeVisible()
  })

  test('language toggle switches to EN', async ({ page }) => {
    await page.goto('/id')
    await page.getByRole('link', { name: /Switch to English/i }).click()
    await expect(page).toHaveURL(/\/en/)
  })

  test('404 page for unknown route', async ({ page }) => {
    const response = await page.goto('/id/halaman-tidak-ada-sama-sekali')
    expect(response?.status()).toBe(404)
  })
})

test.describe('SEO', () => {
  test('canonical link is present', async ({ page }) => {
    await page.goto('/id/curriculum')
    const canonical = page.locator('link[rel="canonical"]')
    await expect(canonical).toHaveCount(1)
    const href = await canonical.getAttribute('href')
    expect(href).toContain('/id/curriculum')
  })

  test('og:title meta is present', async ({ page }) => {
    await page.goto('/id')
    const ogTitle = page.locator('meta[property="og:title"]')
    await expect(ogTitle).toHaveCount(1)
  })

  test('manifest link is present', async ({ page }) => {
    await page.goto('/id')
    const manifest = page.locator('link[rel="manifest"]')
    await expect(manifest).toHaveCount(1)
  })
})
