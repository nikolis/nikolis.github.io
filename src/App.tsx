import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import Home from './pages/Home'
import './App.css'

// Links shared before the site became a single page → that project on home.
function ToProject({ slug }: { slug?: string }) {
  const params = useParams()
  return <Navigate to={`/#${slug ?? params.slug}`} replace />
}

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">
          Nikolis
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug/*" element={<ToProject />} />
        <Route path="/m3hungry/*" element={<ToProject slug="m3hungry" />} />
        {/* Everything else (incl. the removed /projects and /archive) → home. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="foot">
        <span>Built with React + Vite + LikeC4</span>
        <a href="https://github.com/nikolis/nikolis.github.io">Source on GitHub</a>
      </footer>
    </div>
  )
}

export default App
