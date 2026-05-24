import { test, expect } from '@playwright/test'

test.describe('Stats mode', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.removeItem('flashcard-progress'))
    await page.reload()
  })

  test('displays stats dashboard', async ({ page }) => {
    await page.getByRole('button', { name: 'Stats' }).click()
    await expect(page.getByText('Cards studied')).toBeVisible()
    await expect(page.getByText('Total attempts')).toBeVisible()
    await expect(page.getByText('Accuracy')).toBeVisible()
  })

  test('updates stats after marking a card correct', async ({ page }) => {
    await page.getByRole('button', { name: 'Learn' }).click()
    await page.getByTestId('flashcard').click()
    await page.getByTestId('btn-correct').click()

    await page.getByRole('button', { name: 'Stats' }).click()
    await expect(page.getByTestId('stats-correct')).toHaveText('1')
  })

  test('persists progress after refresh', async ({ page }) => {
    await page.getByRole('button', { name: 'Learn' }).click()
    await page.getByTestId('flashcard').click()
    await page.getByTestId('btn-incorrect').click()
    await page.waitForFunction(() => {
      const raw = localStorage.getItem('flashcard-progress')
      if (!raw) return false
      const data = JSON.parse(raw) as Record<string, { incorrect: number }>
      return Object.values(data).some((entry) => entry.incorrect >= 1)
    })

    await page.reload()
    await page.getByRole('button', { name: 'Stats' }).click()
    await expect(page.getByTestId('stats-incorrect')).toHaveText('1')
  })
})
