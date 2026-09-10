export type Entry = {
  id: string
  name: string
  tagline: string
}

// One entry per archived reference architecture. `id` maps to a LikeC4 view id
// declared in diagrams/views.c4. `index` is the top-level landscape.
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
  },
  {
    id: 'cluster',
    name: 'Distributed BEAM Cluster',
    tagline: 'Auto-clustering, a global process registry and a live console',
  },
]
