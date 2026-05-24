import { test, expect } from '@playwright/test'

test.describe('App shell', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('loads with correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/German Flashcards/i)
  })

  test('displays navigation for all modes', async ({ page }) => {
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Learn' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Quiz' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Stats' })).toBeVisible()
  })

  test('switches between modes', async ({ page }) => {
    await page.getByRole('button', { name: 'Quiz' }).click()
    await expect(page.getByText('Multiple choice')).toBeVisible()

    await page.getByRole('button', { name: 'Stats' }).click()
    await expect(page.getByText('Cards studied')).toBeVisible()

    await page.getByRole('button', { name: 'Learn' }).click()
    await expect(page.getByTestId('flashcard')).toBeVisible()
  })
})
