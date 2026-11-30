import { Suspense, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PROJECTS, SLUG_ALIASES, type Project } from '../projects'
import { EDUCATION, EXPERIENCE, PROFILE } from '../profile'

// The whole site is this one page: who I am, every project with its overview
// and (when it has one) its C4 design opened inline, then experience.
// `/#<slug>` deep-links to a project and opens its design.
function Home() {
  const { hash } = useLocation()
  const target = resolveSlug(hash.slice(1))
  const [open, setOpen] = useState<string | null>(target)
  // A new deep link opens its project (state adjusted during render, not in an effect).
  const [seenTarget, setSeenTarget] = useState(target)
  if (target !== seenTarget) {
    setSeenTarget(target)
    if (target) setOpen(target)
  }

  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView()
  }, [target])

  const { links } = PROFILE

  return (
    <main className="blog">
      <header className="masthead">
        <h1>{PROFILE.name}</h1>
        <p className="masthead-role">{PROFILE.role}</p>
        <p className="masthead-focus">
          {PROFILE.focus} · {PROFILE.location}
        </p>
        {PROFILE.pitch.map((line) => (
          <p key={line} className="masthead-bio">
            {line}
          </p>
        ))}
        <ul className="contact">
          <li>
            <a className="contact-primary" href={links.cv} target="_blank" rel="noopener">
              Download CV (PDF)
            </a>
          </li>
          <li>
            <a href={`mailto:${links.email}`}>{links.email}</a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={links.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
        </ul>
      </header>

      <section id="projects" className="feed" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="section-heading">
          Projects
        </h2>
        <p className="section-intro">
          The four projects form one system: m3hungry calls biomed-fact-miner, every mined
          fact passes egrag’s evidence gate, and BeamScope came out of a production incident on
          m3hungry’s cluster.
        </p>
        {PROJECTS.map((p) => (
          <ProjectEntry
            key={p.slug}
            project={p}
            isOpen={open === p.slug}
            onToggle={() => setOpen(open === p.slug ? null : p.slug)}
          />
        ))}
      </section>

      <section id="experience" className="experience" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="section-heading">
          Experience
        </h2>
        <ol className="jobs">
          {EXPERIENCE.map((job) => (
            <li key={job.company} className="job">
              <div className="job-head">
                <h3>
                  {job.role} · <span className="job-company">{job.company}</span>
                </h3>
                <span className="job-period">{job.period}</span>
              </div>
              <p className="job-context">{job.context}</p>
              <ul>
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="education">{EDUCATION}</p>
        <p>
          <a href={links.cv} target="_blank" rel="noopener">
            Full CV (PDF) →
          </a>
        </p>
      </section>
    </main>
  )
}

function resolveSlug(raw: string): string | null {
  if (!raw) return null
  const slug = SLUG_ALIASES[raw] ?? raw
  return PROJECTS.some((p) => p.slug === slug) ? slug : null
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
      <div className="post-head">
        <img className="post-icon" src={p.icon} alt="" width={56} height={56} />
        <div>
          <h3 className="post-title">{p.name}</h3>
          <p className="post-tagline">{p.tagline}</p>
        </div>
      </div>
      <p className="post-role">{p.role}</p>
      {p.outcomes && <p className="post-outcomes">{p.outcomes}</p>}
      <p className="post-summary">{p.problem}</p>

      <h4 className="post-subheading">Key decisions</h4>
      <ul className="project-highlights">
        {p.decisions.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <h4 className="post-subheading">Under the hood</h4>
      <ul className="project-highlights">
        {p.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <ul className="post-tags">
        {p.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      {(p.links.length > 0 || p.design) && (
        <div className="post-actions">
          {p.links.map((l) => (
            <a key={l.href} className="post-link" href={l.href} target="_blank" rel="noopener">
              {l.label} ↗
            </a>
          ))}
          {p.design && (
            <button
              type="button"
              className="design-toggle"
              aria-expanded={isOpen}
              onClick={onToggle}
            >
              {isOpen ? 'Hide architecture ↑' : 'View architecture (C4) →'}
            </button>
          )}
        </div>
      )}
      {p.design && isOpen && <Design design={p.design} label={p.name} />}
    </article>
  )
}

function Design({ design, label }: { design: NonNullable<Project['design']>; label: string }) {
  const { View, views, defaultView } = design
  const [activeId, setActiveId] = useState(defaultView)
  const active = views.find((v) => v.id === activeId) ?? views[0]
  // On touch screens the diagram would capture page scrolling; let the visitor opt in.
  const [interactive, setInteractive] = useState(
    () => !window.matchMedia('(pointer: coarse)').matches,
  )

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
        <Suspense fallback={<div className="viewer-loading">Loading diagram…</div>}>
          <View key={active.id} viewId={active.id} pannable zoomable controls background="dots" />
        </Suspense>
        {!interactive && (
          <button type="button" className="viewer-shield" onClick={() => setInteractive(true)}>
            Tap to pan and zoom
          </button>
        )}
      </section>
      <p className="design-note">
        Interactive <a href="https://likec4.dev">LikeC4</a> diagram: drag to pan, scroll or pinch to
        zoom, click an element to drill in.
      </p>
    </div>
  )
}

export default Home
