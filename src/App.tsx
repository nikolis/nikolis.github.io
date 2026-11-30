import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import Home from './pages/Home'
import { PROFILE } from './profile'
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
          {PROFILE.name}
        </Link>
        <nav className="topnav" aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href={PROFILE.links.cv} target="_blank" rel="noopener">
            CV
          </a>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug/*" element={<ToProject />} />
        <Route path="/m3hungry/*" element={<ToProject slug="m3hungry" />} />
        {/* Everything else (incl. the removed /projects and /archive) → home. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="foot">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        <a href="https://github.com/nikolis/nikolis.github.io">Source of this site</a>
      </footer>
    </div>
  )
}

export default App
