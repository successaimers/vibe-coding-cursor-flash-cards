import { test, expect } from '@playwright/test'

test.describe('Quiz mode', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Quiz' }).click()
  })

  test('shows exactly 4 multiple choice options', async ({ page }) => {
    const options = page
      .getByRole('group', { name: 'Answer options' })
      .getByRole('button')
    await expect(options.first()).toBeVisible({ timeout: 15_000 })
    await expect(options).toHaveCount(4)
  })

  test('gives feedback on MCQ selection', async ({ page }) => {
    await page.getByRole('group', { name: 'Answer options' }).getByRole('button').first().click()
    await expect(page.getByRole('status')).toBeVisible()
  })

  test('fill in the blank accepts correct answer', async ({ page }) => {
    await page.getByRole('button', { name: 'Fill in the blank' }).click()
    await page.getByLabel('English translation').fill('hello')
    await page.getByRole('button', { name: 'Check answer' }).click()
    await expect(page.getByText('Correct!')).toBeVisible()
  })

  test('fill in the blank is case-insensitive', async ({ page }) => {
    await page.getByRole('button', { name: 'Fill in the blank' }).click()
    await page.getByLabel('English translation').fill('  HELLO  ')
    await page.getByRole('button', { name: 'Check answer' }).click()
    await expect(page.getByText('Correct!')).toBeVisible()
  })
})
