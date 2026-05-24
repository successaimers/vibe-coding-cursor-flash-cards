import type { Flashcard } from '../types'

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function buildMcqOptions(
  card: Flashcard,
  allCards: Flashcard[],
): string[] {
  const distractors = allCards
    .filter((c) => c.id !== card.id)
    .map((c) => c.english)

  const uniqueDistractors = shuffle(
    [...new Set(distractors)].filter((d) => d !== card.english),
  ).slice(0, 3)

  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`Option ${uniqueDistractors.length + 1}`)
  }

  return shuffle([card.english, ...uniqueDistractors.slice(0, 3)])
}
