import { Link } from 'react-router-dom'
import { ARCHIVE } from '../archive'

function Home() {
  const architectures = ARCHIVE.filter((e) => e.id !== 'index')

  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">Portfolio · Architecture Archive</p>
        <h1>Nikolis</h1>
        <p className="lead">
          A personal portfolio and living archive of reference architectures —
          authored in <a href="https://likec4.dev">LikeC4</a> and rendered as
          interactive diagrams you can pan, zoom and drill into.
        </p>
        <Link className="cta" to="/archive">
          Explore the archive →
        </Link>
      </section>

      <section className="grid" aria-label="Reference architectures">
        {architectures.map((entry) => (
          <Link key={entry.id} to={`/archive/${entry.id}`} className="tile">
            <h3>{entry.name}</h3>
            <p>{entry.tagline}</p>
            <span className="tile-cta">View diagram →</span>
          </Link>
        ))}
      </section>
    </main>
  )
}

export default Home
