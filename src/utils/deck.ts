import type { CardProgress, Flashcard } from '../types'

export function getRetryDeck(
  cards: Flashcard[],
  progress: CardProgress,
): Flashcard[] {
  return cards.filter((card) => {
    const entry = progress[card.id]
    if (!entry) return false
    return entry.incorrect > entry.correct
  })
}

export function isCardNeedsRetry(
  cardId: string,
  progress: CardProgress,
): boolean {
  const entry = progress[cardId]
  if (!entry) return false
  return entry.incorrect > entry.correct
}
