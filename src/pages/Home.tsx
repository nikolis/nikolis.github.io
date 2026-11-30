import { Link } from 'react-router-dom'
import { PROJECTS } from '../projects'

function Home() {
  return (
    <main className="blog">
      <header className="masthead">
        <h1>Nikolis</h1>
        <p className="masthead-bio">
          Things I build — each project has an overview and an interactive{' '}
          <a href="https://likec4.dev">LikeC4</a> architecture diagram you can
          pan, zoom and drill into.
        </p>
      </header>

      <section className="feed" aria-label="Projects">
        {PROJECTS.map((p) => (
          <article key={p.slug} className="post">
            <h2 className="post-title">
              <Link to={`/projects/${p.slug}`}>{p.name}</Link>
            </h2>
            <p className="post-tagline">{p.tagline}</p>
            <p className="post-summary">{p.summary}</p>
            <ul className="post-tags">
              {p.tags.map((tag) => (
                <li key={tag}>#{tag}</li>
              ))}
            </ul>
            <Link className="post-readmore" to={`/projects/${p.slug}`}>
              Overview &amp; design →
            </Link>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Home
