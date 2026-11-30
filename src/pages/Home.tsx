import { Link } from 'react-router-dom'
import { POSTS } from '../archive'

function formatDate(iso?: string) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function Home() {
  return (
    <main className="blog">
      <header className="masthead">
        <h1>Nikolis</h1>
        <p className="masthead-bio">
          Notes and reference architectures from things I build — each entry is
          an interactive <a href="https://likec4.dev">LikeC4</a> diagram you can
          pan, zoom and drill into.
        </p>
        <p className="masthead-links">
          <Link to="/projects">Projects →</Link>{' · '}
          <Link to="/archive">Browse the full archive →</Link>
        </p>
      </header>

      <section className="feed" aria-label="Posts">
        {POSTS.map((post) => (
          <article key={post.id} className="post">
            {post.date && (
              <time className="post-date" dateTime={post.date}>
                {formatDate(post.date)}
              </time>
            )}
            <h2 className="post-title">
              <Link to={`/archive/${post.id}`}>{post.name}</Link>
            </h2>
            <p className="post-tagline">{post.tagline}</p>
            {post.summary && <p className="post-summary">{post.summary}</p>}

            {post.tags && (
              <ul className="post-tags">
                {post.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
            )}

            <Link className="post-readmore" to={`/archive/${post.id}`}>
              View diagram →
            </Link>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Home
