import { test, expect } from '@playwright/test'

test.describe('Retry mode', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.removeItem('flashcard-progress'))
    await page.reload()
  })

  test('shows empty state when no incorrect cards', async ({ page }) => {
    await page.getByRole('button', { name: 'Retry' }).click()
    await expect(page.getByText('Nothing to retry')).toBeVisible()
  })

  test('shows only incorrect cards after marking incorrect', async ({ page }) => {
    await page.getByRole('button', { name: 'Learn' }).click()
    await page.getByTestId('flashcard').click()
    await page.getByTestId('btn-incorrect').click()

    await page.getByRole('button', { name: 'Retry' }).click()
    await expect(page.getByText('Retry 1 of 1')).toBeVisible()
  })
})
