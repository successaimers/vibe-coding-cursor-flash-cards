import './Flashcard.css'

type FlashcardProps = {
  german: string
  english: string
  isFlipped: boolean
  onFlip: () => void
}

export function Flashcard({ german, english, isFlipped, onFlip }: FlashcardProps) {
  return (
    <button
      type="button"
      className={`flashcard ${isFlipped ? 'flashcard--flipped' : ''}`}
      data-testid="flashcard"
      onClick={onFlip}
      aria-label={isFlipped ? 'Flashcard back' : 'Flashcard front'}
      aria-pressed={isFlipped}
    >
      <div className="flashcard__inner">
        <div className="flashcard__face flashcard__face--front">
          <p className="flashcard__label">German</p>
          <p className="flashcard__word">{german}</p>
          <p className="flashcard__hint">Tap to flip</p>
        </div>
        <div className="flashcard__face flashcard__face--back">
          <p className="flashcard__label">English</p>
          <p className="flashcard__word">{english}</p>
        </div>
      </div>
    </button>
  )
}
