import { test, expect } from '@playwright/test'
import { flashcards } from '../src/data/flashcards'

async function flipCard(page: import('@playwright/test').Page) {
  await page.getByTestId('flashcard').click()
  await expect(page.getByLabel('Flashcard back')).toBeVisible()
}

test.describe('Learn mode flashcard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.removeItem('flashcard-progress'))
    await page.reload()
    await page.getByRole('button', { name: 'Learn' }).click()
  })

  test('renders flashcard with German word', async ({ page }) => {
    await expect(page.getByTestId('flashcard')).toBeVisible()
    await expect(page.getByText(flashcards[0].german)).toBeVisible()
  })

  test('flips to show English translation', async ({ page }) => {
    await flipCard(page)
    await expect(
      page.getByText(flashcards[0].english.split('/')[0].trim()),
    ).toBeVisible()
  })

  test('shows grade buttons after flip', async ({ page }) => {
    await flipCard(page)
    await expect(page.getByTestId('btn-correct')).toBeVisible()
    await expect(page.getByTestId('btn-incorrect')).toBeVisible()
  })

  test('navigates to next card', async ({ page }) => {
    await page.getByTestId('btn-next').click()
    await expect(page.getByText(flashcards[1].german)).toBeVisible()
  })

  test('marks correct and advances', async ({ page }) => {
    await flipCard(page)
    await page.getByTestId('btn-correct').click()
    await expect(page.getByText(flashcards[1].german)).toBeVisible()
  })
})

test.describe('Flashcard data', () => {
  test('deck has 10–20 cards with required fields', () => {
    expect(flashcards.length).toBeGreaterThanOrEqual(10)
    expect(flashcards.length).toBeLessThanOrEqual(20)
    for (const card of flashcards) {
      expect(card.id).toBeTruthy()
      expect(card.german).toBeTruthy()
      expect(card.english).toBeTruthy()
    }
  })
})
