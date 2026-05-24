import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import { flashcards } from '../data/flashcards'
import type { Action, AppMode, AppState, QuizType } from '../types'
import { getRetryDeck } from '../utils/deck'
import { loadProgress, saveProgress } from '../utils/storage'

const initialState: AppState = {
  mode: 'learn',
  currentCardIndex: 0,
  progress: {},
  quizType: 'mcq',
}

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE_PROGRESS':
      return { ...state, progress: action.progress }
    case 'SET_MODE':
      return {
        ...state,
        mode: action.mode,
        currentCardIndex: 0,
      }
    case 'SET_QUIZ_TYPE':
      return { ...state, quizType: action.quizType, currentCardIndex: 0 }
    case 'SET_CARD_INDEX':
      return { ...state, currentCardIndex: action.index }
    case 'NEXT_CARD':
      return {
        ...state,
        currentCardIndex:
          action.deckLength === 0
            ? 0
            : (state.currentCardIndex + 1) % action.deckLength,
      }
    case 'MARK_CORRECT': {
      const prev = state.progress[action.cardId] ?? { correct: 0, incorrect: 0 }
      return {
        ...state,
        progress: {
          ...state.progress,
          [action.cardId]: { ...prev, correct: prev.correct + 1 },
        },
      }
    }
    case 'MARK_INCORRECT': {
      const prev = state.progress[action.cardId] ?? { correct: 0, incorrect: 0 }
      return {
        ...state,
        progress: {
          ...state.progress,
          [action.cardId]: { ...prev, incorrect: prev.incorrect + 1 },
        },
      }
    }
    case 'RESET_PROGRESS':
      return { ...state, progress: {}, currentCardIndex: 0 }
    default:
      return state
  }
}

type AppContextValue = {
  state: AppState
  allCards: typeof flashcards
  activeDeck: typeof flashcards
  setMode: (mode: AppMode) => void
  setQuizType: (quizType: QuizType) => void
  markCorrect: (cardId: string) => void
  markIncorrect: (cardId: string) => void
  nextCard: () => void
  resetProgress: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    dispatch({ type: 'HYDRATE_PROGRESS', progress: loadProgress() })
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (!isHydrated) return
    saveProgress(state.progress)
  }, [state.progress, isHydrated])

  const activeDeck = useMemo(() => {
    if (state.mode === 'retry') {
      return getRetryDeck(flashcards, state.progress)
    }
    if (state.mode === 'quiz') {
      return flashcards
    }
    return flashcards
  }, [state.mode, state.progress])

  const setMode = useCallback((mode: AppMode) => {
    dispatch({ type: 'SET_MODE', mode })
  }, [])

  const setQuizType = useCallback((quizType: QuizType) => {
    dispatch({ type: 'SET_QUIZ_TYPE', quizType })
  }, [])

  const markCorrect = useCallback((cardId: string) => {
    dispatch({ type: 'MARK_CORRECT', cardId })
    console.log('[flashcards] marked correct:', cardId)
  }, [])

  const markIncorrect = useCallback((cardId: string) => {
    dispatch({ type: 'MARK_INCORRECT', cardId })
    console.log('[flashcards] marked incorrect:', cardId)
  }, [])

  const nextCard = useCallback(() => {
    dispatch({ type: 'NEXT_CARD', deckLength: activeDeck.length })
  }, [activeDeck.length])

  const resetProgress = useCallback(() => {
    dispatch({ type: 'RESET_PROGRESS' })
    saveProgress({})
  }, [])

  const value = useMemo(
    () => ({
      state,
      allCards: flashcards,
      activeDeck,
      setMode,
      setQuizType,
      markCorrect,
      markIncorrect,
      nextCard,
      resetProgress,
    }),
    [
      state,
      activeDeck,
      setMode,
      setQuizType,
      markCorrect,
      markIncorrect,
      nextCard,
      resetProgress,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider')
  }
  return ctx
}
