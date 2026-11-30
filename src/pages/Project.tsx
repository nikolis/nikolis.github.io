import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { PROJECTS } from '../projects'

// One page per project: an overview header, then the project's LikeC4 views
// (sidebar to switch views, interactive diagram on the right).
function Project() {
  const { slug, viewId } = useParams()
  const navigate = useNavigate()

  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) return <Navigate to="/projects" replace />

  const { View, views } = project
  const activeId = views.some((v) => v.id === viewId) ? viewId! : project.defaultView
  const active = views.find((v) => v.id === activeId)!

  return (
    <main className="project">
      <header className="project-head">
        <p className="project-crumb">
          <Link to="/projects">← All projects</Link>
        </p>
        <h1>{project.name}</h1>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-summary">{project.summary}</p>
        {project.highlights.length > 0 && (
          <ul className="project-highlights">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul className="post-tags">
          {project.tags.map((tag) => (
            <li key={tag}>#{tag}</li>
          ))}
        </ul>
      </header>

      <div className="archive-layout">
        <nav className="archive-list" aria-label={`${project.name} views`}>
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              className={view.id === activeId ? 'card active' : 'card'}
              aria-pressed={view.id === activeId}
              onClick={() => navigate(`/projects/${project.slug}/${view.id}`)}
            >
              <span className="card-name">{view.name}</span>
              <span className="card-tagline">{view.tagline}</span>
            </button>
          ))}
        </nav>

        <section className="viewer" aria-label={active.name}>
          <View
            key={`${project.slug}:${active.id}`}
            viewId={active.id}
            pannable
            zoomable
            controls
            background="dots"
          />
        </section>
      </div>
    </main>
  )
}

export default Project
