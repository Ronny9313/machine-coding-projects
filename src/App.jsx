import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="brand">Machine Coding Tryouts</Link>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}

export default App
