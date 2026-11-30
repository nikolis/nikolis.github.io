import { Link, Navigate, NavLink, Route, Routes, useParams } from 'react-router-dom'
import Home from './pages/Home'
import Archive from './pages/Archive'
import Projects from './pages/Projects'
import Project from './pages/Project'
import './App.css'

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
        <nav className="topnav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/archive">Archive</NavLink>
          <NavLink to="/projects">Projects</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/archive/:viewId" element={<Archive />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<Project />} />
        <Route path="/projects/:slug/:viewId" element={<Project />} />
        {/* Old m3hungry URLs (already shared) → its project page. */}
        <Route path="/m3hungry" element={<Navigate to="/projects/m3hungry" replace />} />
        <Route path="/m3hungry/:viewId" element={<LegacyM3Hungry />} />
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
