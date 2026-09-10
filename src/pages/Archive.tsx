import { useNavigate, useParams } from 'react-router-dom'
import { LikeC4View } from 'likec4:react'
import { ARCHIVE } from '../archive'

function Archive() {
  const { viewId } = useParams()
  const navigate = useNavigate()

  const activeId = ARCHIVE.some((e) => e.id === viewId) ? viewId! : 'index'
  const active = ARCHIVE.find((e) => e.id === activeId)!

  return (
    <main className="archive-layout">
      <nav className="archive-list" aria-label="Reference architectures">
        {ARCHIVE.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className={entry.id === activeId ? 'card active' : 'card'}
            aria-pressed={entry.id === activeId}
            onClick={() => navigate(`/archive/${entry.id}`)}
          >
            <span className="card-name">{entry.name}</span>
            <span className="card-tagline">{entry.tagline}</span>
          </button>
        ))}
      </nav>

      <section className="viewer" aria-label={active.name}>
        {/* Built-in browser overlay handles node drill-down; the sidebar
            switches between the top-level archived architectures. */}
        <LikeC4View
          key={active.id}
          viewId={active.id}
          pannable
          zoomable
          controls
          background="dots"
        />
      </section>
    </main>
  )
}

export default Archive
