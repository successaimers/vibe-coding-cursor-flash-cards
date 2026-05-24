import type { CardProgress } from '../types'

export type StatsSummary = {
  totalAttempted: number
  correct: number
  incorrect: number
  accuracy: number
  cardsStudied: number
}

export function calculateStats(progress: CardProgress): StatsSummary {
  let correct = 0
  let incorrect = 0
  let cardsStudied = 0

  for (const entry of Object.values(progress)) {
    const c = entry.correct ?? 0
    const i = entry.incorrect ?? 0
    if (c + i > 0) cardsStudied += 1
    correct += c
    incorrect += i
  }

  const totalAttempted = correct + incorrect
  const accuracy =
    totalAttempted > 0 ? Math.round((correct / totalAttempted) * 100) : 0

  return { totalAttempted, correct, incorrect, accuracy, cardsStudied }
}
