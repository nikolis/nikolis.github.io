import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import Home from './pages/Home'
import Project from './pages/Project'
import './App.css'

// Old /m3hungry/:viewId links (already shared) → its project page.
function LegacyM3Hungry() {
  const { viewId } = useParams()
  return <Navigate to={`/projects/m3hungry/${viewId ?? ''}`} replace />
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
        <Route path="/projects/:slug" element={<Project />} />
        <Route path="/projects/:slug/:viewId" element={<Project />} />
        <Route path="/m3hungry" element={<Navigate to="/projects/m3hungry" replace />} />
        <Route path="/m3hungry/:viewId" element={<LegacyM3Hungry />} />
        {/* Unknown paths (incl. the removed /projects and /archive) → home. */}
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
