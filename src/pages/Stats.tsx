import { Stats } from '../components/Stats'
import { useApp } from '../context/AppContext'

export function StatsPage() {
  const { state, resetProgress } = useApp()

  return (
    <div className="stats-page">
      <Stats progress={state.progress} />
      <button
        type="button"
        className="stats-page__reset"
        onClick={resetProgress}
      >
        Reset progress
      </button>
    </div>
  )
}
