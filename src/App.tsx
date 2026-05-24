import './App.css'
import { AppProvider, useApp } from './context/AppContext'
import { Learn } from './pages/Learn'
import { QuizPage } from './pages/Quiz'
import { Retry } from './pages/Retry'
import { StatsPage } from './pages/Stats'
import type { AppMode } from './types'

const MODES: { id: AppMode; label: string }[] = [
  { id: 'learn', label: 'Learn' },
  { id: 'retry', label: 'Retry' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'stats', label: 'Stats' },
]

function AppContent() {
  const { state, setMode } = useApp()

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">German Flashcards</h1>
        <p className="app__subtitle">Learn German vocabulary with interactive cards</p>
        <nav className="app__nav" aria-label="Main navigation">
          {MODES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`app__nav-btn ${state.mode === id ? 'app__nav-btn--active' : ''}`}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>
      <main className="app__main">
        {state.mode === 'learn' && <Learn />}
        {state.mode === 'retry' && <Retry />}
        {state.mode === 'quiz' && <QuizPage />}
        {state.mode === 'stats' && <StatsPage />}
      </main>
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}

export default App
