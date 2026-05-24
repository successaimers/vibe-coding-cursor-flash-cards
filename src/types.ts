export type Flashcard = {
  id: string
  german: string
  english: string
}

export type CardProgress = {
  [cardId: string]: {
    correct: number
    incorrect: number
  }
}

export type AppMode = 'learn' | 'retry' | 'quiz' | 'stats'

export type QuizType = 'mcq' | 'fill'

export type AppState = {
  mode: AppMode
  currentCardIndex: number
  progress: CardProgress
  quizType: QuizType
}

export type Action =
  | { type: 'MARK_CORRECT'; cardId: string }
  | { type: 'MARK_INCORRECT'; cardId: string }
  | { type: 'RESET_PROGRESS' }
  | { type: 'SET_MODE'; mode: AppMode }
  | { type: 'SET_QUIZ_TYPE'; quizType: QuizType }
  | { type: 'NEXT_CARD'; deckLength: number }
  | { type: 'SET_CARD_INDEX'; index: number }
  | { type: 'HYDRATE_PROGRESS'; progress: CardProgress }
