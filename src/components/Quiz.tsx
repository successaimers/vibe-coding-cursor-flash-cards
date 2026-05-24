import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useApp } from '../context/AppContext'
import { buildMcqOptions } from '../utils/quiz'
import { isAnswerCorrect } from '../utils/answerValidation'
import './Quiz.css'

type Feedback = 'correct' | 'incorrect' | null

export function Quiz() {
  const {
    activeDeck,
    state,
    allCards,
    markCorrect,
    markIncorrect,
    nextCard,
    setQuizType,
  } = useApp()

  const [feedback, setFeedback] = useState<Feedback>(null)
  const [fillInput, setFillInput] = useState('')

  const safeIndex =
    activeDeck.length === 0 ? 0 : state.currentCardIndex % activeDeck.length
  const currentCard = activeDeck[safeIndex]

  const mcqOptions = useMemo(() => {
    if (!currentCard) return []
    return buildMcqOptions(currentCard, allCards)
  }, [currentCard, allCards, state.currentCardIndex])

  useEffect(() => {
    setFeedback(null)
    setFillInput('')
  }, [state.currentCardIndex, state.quizType])

  if (activeDeck.length === 0) {
    return (
      <div className="page-empty">
        <p>No flashcards available for quiz.</p>
      </div>
    )
  }

  const handleAnswer = (isCorrect: boolean) => {
    if (!currentCard) return
    if (isCorrect) markCorrect(currentCard.id)
    else markIncorrect(currentCard.id)
    setFeedback(isCorrect ? 'correct' : 'incorrect')
  }

  const handleMcqSelect = (option: string) => {
    if (feedback) return
    handleAnswer(option === currentCard.english)
    setTimeout(() => {
      setFeedback(null)
      nextCard()
    }, 900)
  }

  const handleFillSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (feedback) return
    const isCorrect = isAnswerCorrect(fillInput, currentCard.english)
    handleAnswer(isCorrect)
    if (isCorrect) {
      setTimeout(() => {
        setFeedback(null)
        setFillInput('')
        nextCard()
      }, 900)
    }
  }

  return (
    <div className="quiz">
      <div className="quiz__type-toggle">
        <button
          type="button"
          className={`quiz__type-btn ${state.quizType === 'mcq' ? 'quiz__type-btn--active' : ''}`}
          onClick={() => setQuizType('mcq')}
        >
          Multiple choice
        </button>
        <button
          type="button"
          className={`quiz__type-btn ${state.quizType === 'fill' ? 'quiz__type-btn--active' : ''}`}
          onClick={() => setQuizType('fill')}
        >
          Fill in the blank
        </button>
      </div>

      <p className="quiz__counter">
        Question {safeIndex + 1} of {activeDeck.length}
      </p>

      <div className="quiz__prompt">
        <p className="quiz__label">Translate this word</p>
        <p className="quiz__german">{currentCard.german}</p>
      </div>

      {state.quizType === 'mcq' ? (
        <div className="quiz__options" role="group" aria-label="Answer options">
          {mcqOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={`quiz__option ${
                feedback && option === currentCard.english
                  ? 'quiz__option--correct'
                  : ''
              } ${
                feedback === 'incorrect' && option !== currentCard.english
                  ? ''
                  : ''
              }`}
              onClick={() => handleMcqSelect(option)}
              disabled={!!feedback}
            >
              {option}
            </button>
          ))}
        </div>
      ) : (
        <form className="quiz__fill" onSubmit={handleFillSubmit}>
          <input
            type="text"
            className="quiz__input"
            placeholder="Type the English translation"
            value={fillInput}
            onChange={(e) => setFillInput(e.target.value)}
            disabled={feedback === 'correct'}
            aria-label="English translation"
          />
          <button
            type="submit"
            className="quiz__submit"
            disabled={!fillInput.trim() || feedback === 'correct'}
          >
            Check answer
          </button>
        </form>
      )}

      {feedback && (
        <p
          className={`quiz__feedback quiz__feedback--${feedback}`}
          role="status"
        >
          {feedback === 'correct' ? 'Correct!' : 'Incorrect — try again.'}
        </p>
      )}
    </div>
  )
}
