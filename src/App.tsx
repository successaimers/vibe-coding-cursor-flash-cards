import './App.css'
import { flashcards } from './data/flashcards'

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">German Flashcards</h1>
        <p className="app__subtitle">Learn German vocabulary with interactive cards</p>
      </header>
      <main className="app__card">
        <p className="app__deck-count">
          {flashcards.length} cards loaded
        </p>
        <ul className="app__deck-preview">
          {flashcards.map((card) => (
            <li key={card.id}>
              <span className="app__german">{card.german}</span>
              <span className="app__english">{card.english}</span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

export default App
