import './Controls.css'

type ControlsProps = {
  onCorrect: () => void
  onIncorrect: () => void
  onNext: () => void
  showGradeButtons: boolean
}

export function Controls({
  onCorrect,
  onIncorrect,
  onNext,
  showGradeButtons,
}: ControlsProps) {
  return (
    <div className="controls">
      {showGradeButtons && (
        <div className="controls__grade">
          <button
            type="button"
            className="controls__btn controls__btn--correct"
            data-testid="btn-correct"
            onClick={onCorrect}
          >
            Correct
          </button>
          <button
            type="button"
            className="controls__btn controls__btn--incorrect"
            data-testid="btn-incorrect"
            onClick={onIncorrect}
          >
            Incorrect
          </button>
        </div>
      )}
      <button
        type="button"
        className="controls__btn controls__btn--next"
        data-testid="btn-next"
        onClick={onNext}
      >
        Next card
      </button>
    </div>
  )
}
