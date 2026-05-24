import { useEffect, useState } from 'react'
import { Controls } from '../components/Controls'
import { Flashcard } from '../components/Flashcard'
import { useApp } from '../context/AppContext'
import './Learn.css'

export function Retry() {
  const { activeDeck, state, markCorrect, markIncorrect, nextCard } = useApp()
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    setIsFlipped(false)
  }, [state.currentCardIndex, activeDeck.length])

  if (activeDeck.length === 0) {
    return (
      <div className="page-empty">
        <p className="page-empty__title">Nothing to retry</p>
        <p className="page-empty__text">
          You have no cards marked incorrect, or you have mastered them all.
          Switch to Learn mode to keep practicing.
        </p>
      </div>
    )
  }

  const safeIndex = state.currentCardIndex % activeDeck.length
  const currentCard = activeDeck[safeIndex]

  const handleNext = () => {
    setIsFlipped(false)
    nextCard()
  }

  const handleGrade = (grade: 'correct' | 'incorrect') => {
    if (!currentCard) return
    if (grade === 'correct') markCorrect(currentCard.id)
    else markIncorrect(currentCard.id)
    handleNext()
  }

  return (
    <div className="learn-page">
      <p className="learn-page__counter">
        Retry {safeIndex + 1} of {activeDeck.length}
      </p>
      <Flashcard
        german={currentCard.german}
        english={currentCard.english}
        isFlipped={isFlipped}
        onFlip={() => setIsFlipped((f) => !f)}
      />
      <Controls
        showGradeButtons={isFlipped}
        onCorrect={() => handleGrade('correct')}
        onIncorrect={() => handleGrade('incorrect')}
        onNext={handleNext}
      />
    </div>
  )
}
