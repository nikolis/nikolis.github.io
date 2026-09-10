export type Entry = {
  id: string
  name: string
  tagline: string
  /** Optional blog-style metadata shown on the home feed. */
  date?: string
  summary?: string
  tags?: string[]
}

// One entry per archived reference architecture. `id` maps to a LikeC4 view id
// declared in diagrams/views.c4. `index` is the top-level landscape (not a post).
export const ARCHIVE: Entry[] = [
  {
    id: 'index',
    name: 'Landscape',
    tagline: 'How the archived systems relate to each other',
  },
  {
    id: 'pipeline',
    name: 'Real-time Data Pipeline',
    tagline: 'Streaming ingestion → broker → stream processing → OLAP → live UI',
    date: '2026-08-14',
    tags: ['streaming', 'realtime', 'analytics'],
    summary:
      'A reference architecture for ingesting high-volume events over a durable ' +
      'broker, aggregating them in a stream processor, and serving live metrics ' +
      'from a columnar store to a real-time dashboard.',
  },
  {
    id: 'cluster',
    name: 'Distributed BEAM Cluster',
    tagline: 'Auto-clustering, a global process registry and a live console',
    date: '2026-07-02',
    tags: ['elixir', 'distributed', 'otp'],
    summary:
      'Self-forming BEAM nodes that discover each other, distribute processes ' +
      'through a global registry, and expose cluster topology and control through ' +
      'a live console.',
  },
]

/** Posts shown on the blog home feed (everything except the landscape view). */
export const POSTS = ARCHIVE.filter((e) => e.id !== 'index')
