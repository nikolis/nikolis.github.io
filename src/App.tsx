import { Link, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Archive from './pages/Archive'
import M3Hungry from './pages/M3Hungry'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">
          Nikolis
        </Link>
        <nav className="topnav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/archive">Archive</NavLink>
          <NavLink to="/m3hungry">m3hungry</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/archive/:viewId" element={<Archive />} />
        <Route path="/m3hungry" element={<M3Hungry />} />
        <Route path="/m3hungry/:viewId" element={<M3Hungry />} />
        {/* Unknown paths fall back to the landing page. */}
        <Route path="*" element={<Home />} />
      </Routes>

      <footer className="foot">
        <span>Built with React + Vite + LikeC4</span>
        <a href="https://github.com/nikolis/nikolis.github.io">Source on GitHub</a>
      </footer>
    </div>
  )
}

export default App
