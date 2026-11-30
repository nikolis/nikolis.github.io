import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PROJECTS, type Project } from '../projects'

// The whole site is this one page: every project with its overview, and — when
// the project has one — its C4 design opened inline. `/#<slug>` deep-links to a
// project and opens its design.
function Home() {
  const { hash } = useLocation()
  const [open, setOpen] = useState<string | null>(() => hash.slice(1) || null)

  useEffect(() => {
    const slug = hash.slice(1)
    if (slug) document.getElementById(slug)?.scrollIntoView()
  }, [hash])

  return (
    <main className="blog">
      <header className="masthead">
        <h1>Nikolis</h1>
        <p className="masthead-bio">
          Things I build. Where a project has a C4 architecture design, open it
          to pan, zoom and drill into the interactive{' '}
          <a href="https://likec4.dev">LikeC4</a> diagrams.
        </p>
      </header>

      <section className="feed" aria-label="Projects">
        {PROJECTS.map((p) => (
          <ProjectEntry
            key={p.slug}
            project={p}
            isOpen={open === p.slug}
            onToggle={() => setOpen(open === p.slug ? null : p.slug)}
          />
        ))}
      </section>
    </main>
  )
}

function ProjectEntry({
  project: p,
  isOpen,
  onToggle,
}: {
  project: Project
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <article id={p.slug} className="post">
      <h2 className="post-title">{p.name}</h2>
      <p className="post-tagline">{p.tagline}</p>
      <p className="post-summary">{p.summary}</p>
      {p.highlights.length > 0 && (
        <ul className="project-highlights">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <ul className="post-tags">
        {p.tags.map((tag) => (
          <li key={tag}>#{tag}</li>
        ))}
      </ul>

      {p.design && (
        <button
          type="button"
          className="design-toggle"
          aria-expanded={isOpen}
          onClick={onToggle}
        >
          {isOpen ? 'Hide C4 design ↑' : 'View C4 design →'}
        </button>
      )}
      {p.design && isOpen && <Design design={p.design} label={p.name} />}
    </article>
  )
}

function Design({ design, label }: { design: NonNullable<Project['design']>; label: string }) {
  const { View, views, defaultView } = design
  const [activeId, setActiveId] = useState(defaultView)
  const active = views.find((v) => v.id === activeId) ?? views[0]

  return (
    <div className="design">
      <div className="design-tabs" role="tablist" aria-label={`${label} views`}>
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={v.id === active.id}
            className={v.id === active.id ? 'card active' : 'card'}
            onClick={() => setActiveId(v.id)}
          >
            <span className="card-name">{v.name}</span>
            <span className="card-tagline">{v.tagline}</span>
          </button>
        ))}
      </div>
      <section className="viewer" aria-label={active.name}>
        <View key={active.id} viewId={active.id} pannable zoomable controls background="dots" />
      </section>
    </div>
  )
}

export default Home
