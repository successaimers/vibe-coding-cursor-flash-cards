import { calculateStats } from '../utils/stats'
import type { CardProgress } from '../types'
import './Stats.css'

type StatsProps = {
  progress: CardProgress
}

export function Stats({ progress }: StatsProps) {
  const stats = calculateStats(progress)

  return (
    <div className="stats">
      <div className="stats__grid">
        <div className="stats__card">
          <span className="stats__value">{stats.cardsStudied}</span>
          <span className="stats__label">Cards studied</span>
        </div>
        <div className="stats__card">
          <span className="stats__value">{stats.totalAttempted}</span>
          <span className="stats__label">Total attempts</span>
        </div>
        <div className="stats__card stats__card--correct">
          <span className="stats__value" data-testid="stats-correct">
            {stats.correct}
          </span>
          <span className="stats__label">Correct</span>
        </div>
        <div className="stats__card stats__card--incorrect">
          <span className="stats__value" data-testid="stats-incorrect">
            {stats.incorrect}
          </span>
          <span className="stats__label">Incorrect</span>
        </div>
      </div>
      <div className="stats__accuracy">
        <div className="stats__accuracy-header">
          <span>Accuracy</span>
          <strong>{stats.accuracy}%</strong>
        </div>
        <div className="stats__bar" role="progressbar" aria-valuenow={stats.accuracy}>
          <div
            className="stats__bar-fill"
            style={{ width: `${stats.accuracy}%` }}
          />
        </div>
      </div>
    </div>
  )
}
