import { useNavigate, useParams } from 'react-router-dom'
// Separate LikeC4 project (diagrams/mehungry/likec4.config.json → "m3hungry").
// Its own virtual module keeps it isolated from the archive's default project.
import { LikeC4View } from 'likec4:react/m3hungry'

// Views declared in diagrams/mehungry/views.c4. Add an entry here when you
// declare a new `view` in that project.
const VIEWS = [
  {
    id: 'index',
    name: 'm3hungry',
    tagline: 'Architecture design for the m3hungry app',
  },
  {
    id: 'mehungry',
    name: 'Mehungry System',
    tagline: 'The Nutrition and Food Utilities system in context',
  },
]

function M3Hungry() {
  const { viewId } = useParams()

  const navigate = useNavigate()

  const activeId = VIEWS.some((v) => v.id === viewId) ? viewId! : 'index'
  const active = VIEWS.find((v) => v.id === activeId)!

  return (
    <main className="archive-layout">
      <nav className="archive-list" aria-label="m3hungry views">
        {VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            className={view.id === activeId ? 'card active' : 'card'}
            aria-pressed={view.id === activeId}
            onClick={() => navigate(`/m3hungry/${view.id}`)}
          >
            <span className="card-name">{view.name}</span>
            <span className="card-tagline">{view.tagline}</span>
          </button>
        ))}
      </nav>

      <section className="viewer" aria-label={active.name}>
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

export default M3Hungry
