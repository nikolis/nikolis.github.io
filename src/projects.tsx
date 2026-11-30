import { lazy, type ComponentType } from 'react'

// Each project is its own LikeC4 project (diagrams/<dir>/likec4.config.json
// "name" → likec4:react/<name>), so its model stays isolated. The diagram code
// is large, so each design is loaded only when it is opened.

type ViewProps = {
  viewId: string
  pannable?: boolean
  zoomable?: boolean
  controls?: boolean
  background?: 'dots' | 'lines' | 'cross' | 'transparent' | 'solid'
}

export type ProjectView = { id: string; name: string; tagline: string }

export type ProjectLink = { label: string; href: string }

export type Project = {
  slug: string
  name: string
  /** Square icon under public/icons. */
  icon: string
  tagline: string
  /** The problem, in plain words. */
  problem: string
  role: string
  /** Verified results only; omitted when there are none. */
  outcomes?: string
  /** "Chose X because Y" — the judgment behind the design. */
  decisions: string[]
  highlights: string[]
  tags: string[]
  links: ProjectLink[]
  /** The project's C4 design, if it has one. */
  design?: {
    /** Lazy: the diagram code downloads only when the design is opened. */
    View: ComponentType<ViewProps>
    views: ProjectView[]
    /** View shown first when the design is opened. */
    defaultView: string
  }
}

export const PROJECTS: Project[] = [
  {
    slug: 'm3hungry',
    icon: '/icons/m3hungry.svg',
    name: 'm3hungry',
    tagline: 'Nutrition platform connecting people with nutritionists: web, Android and AI meal planning',
    problem:
      'People who need to watch their diet rarely get a professional in the loop. m3hungry gives ' +
      'nutritionists public profiles and a workspace for clients, appointments and meal plans, and ' +
      'gives everyone USDA-backed recipes, meal plans and shopping lists on the web and on Android.',
    role: 'Sole engineer: architecture, Elixir backend, React Native app and infrastructure',
    outcomes: '100 weekly active users · 2,000+ daily events',
    decisions: [
      'An Elixir umbrella with separate bounded contexts, so the web app (LiveView) and the mobile JSON API share one domain core',
      'USDA bulk-file parsing moved out of Elixir into a small Go tool; Elixir keeps the domain logic, Go splits the very large FoodData Central files',
      'AI agents draft recipes, meal plans and posts, but generated posts wait for admin review before they are published',
      'Mobile works offline: reads come from a persisted cache, and a chosen set of writes is queued and replayed oldest-first on reconnect',
    ],
    highlights: [
      'Oban pipelines import USDA data, crawl PubMed and mine cited facts through biomed-fact-miner',
      'Postgres with pgvector; Phoenix Channels push live feed, recipe and meal-plan updates to the app',
      'Barcode scanning and ML Kit OCR on device for nutrition labels and shopping lists; English and Greek',
      'Clustered on Fly.io with Supabase Postgres, migrated from AWS (ECS, RDS); observability with PromEx, Prometheus, Grafana and BeamScope',
    ],
    tags: ['elixir', 'phoenix-liveview', 'react-native', 'ai-agents', 'postgres'],
    links: [
      { label: 'Live site', href: 'https://www.m3hungry.com' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.mehungry.app' },
    ],
    design: {
      View: lazy(() => import('likec4:react/m3hungry').then((m) => ({ default: m.LikeC4View }))),
      views: [
        { id: 'index', name: 'System context', tagline: 'Actors and the external systems around m3hungry' },
        { id: 'mehungry_containers', name: 'Containers', tagline: 'Umbrella apps, database and the mobile client' },
        { id: 'core_components', name: 'Backend core', tagline: 'Contexts, AI agents and Oban pipelines' },
        { id: 'mobile_components', name: 'Mobile app', tagline: 'Screens, offline layer, API and realtime clients' },
      ],
      defaultView: 'index',
    },
  },
  {
    slug: 'egrag',
    icon: '/icons/egrag.svg',
    name: 'egrag: evidence-grounded biomedical RAG',
    tagline: 'Biomedical question answering that only answers when it has evidence',
    problem:
      'LLMs answer health questions fluently, including when the literature does not support the ' +
      'answer. egrag answers from PubMed/PMC studies only, checks every claim against its cited ' +
      'study, and otherwise declines with a specific reason.',
    role: 'Sole engineer: design and implementation',
    decisions: [
      'The component that writes the answer and the one that releases it are separate, and the release gate is deterministic code, not an LLM, so fluent prose cannot argue past a refusal',
      'The model may only cite passages it was given; any citation outside the retrieved pool is rejected, so invented citations are impossible rather than discouraged',
      'Claims are checked against a structured effect (direction, measure, CI, population), because text-only checks miss exactly those details',
      'Abstention is reachable from every stage with a machine-readable reason, so the system can say why it will not answer',
    ],
    highlights: [
      'LangGraph state machine: triage → plan → retrieve → extract → appraise → draft → verify → gate',
      'GRADE-style appraisal of each study and of the body of evidence',
      'One LLM interface with schema-constrained JSON: Ollama locally or DeepSeek hosted',
    ],
    tags: ['python', 'rag', 'langgraph', 'llm-safety'],
    links: [],
    design: {
      View: lazy(() => import('likec4:react/egrag').then((m) => ({ default: m.LikeC4View }))),
      views: [
        { id: 'index', name: 'System context', tagline: 'Researchers, literature sources and LLM backends' },
        { id: 'egrag_containers', name: 'Containers', tagline: 'Pipeline, CLI runners and sufficiency policy' },
        { id: 'pipeline_components', name: 'Pipeline', tagline: 'Every stage from triage to the gate' },
      ],
      defaultView: 'index',
    },
  },
  {
    slug: 'beamscope',
    icon: '/icons/beamscope.svg',
    name: 'BeamScope',
    tagline: 'A BEAM-native observability runtime for Elixir/OTP',
    problem:
      'Grafana showed one m3hungry node at 1.65 GB but could not say which process was responsible, ' +
      'and the node-level total pointed the investigation the wrong way. BeamScope keeps a live, ' +
      'queryable model of the whole cluster inside every node, down to individual processes, ETS ' +
      'tables and requests.',
    role: 'Sole engineer: open-source library',
    decisions: [
      'Nodes gossip small versioned snapshots over Phoenix.PubSub instead of reporting to a central aggregator, so there is no extra service to run or lose',
      'It complements Prometheus rather than replacing it: Prometheus keeps history and alerting, BeamScope keeps the entity-level detail Prometheus cannot store',
      'The model is a plain local function call, so application code can use it in the hot path, for example to shed load or place work on the quietest node',
    ],
    highlights: [
      'Pluggable providers fed by :telemetry; per-provider aggregators fold events into ETS',
      'Every node holds an ETS replica of the cluster state, merged from peer snapshots',
      'Prometheus /metrics and a self-refreshing dashboard through a mountable Plug router',
    ],
    tags: ['elixir', 'otp', 'observability', 'distributed-systems'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/nikolis/BeamScope' }],
    design: {
      View: lazy(() => import('likec4:react/beamscope').then((m) => ({ default: m.LikeC4View }))),
      views: [
        { id: 'index', name: 'System context', tagline: 'Host app, peers, Prometheus and developers' },
        { id: 'beamscope_containers', name: 'Containers', tagline: 'Runtime, HTTP endpoint and gossip topic' },
        { id: 'runtime_components', name: 'Runtime', tagline: 'Providers → aggregators → ClusterState' },
      ],
      defaultView: 'index',
    },
  },
  {
    slug: 'biomed-fact-miner',
    icon: '/icons/factminer.svg',
    name: 'biomed-fact-miner',
    tagline: 'Recall-first biomedical fact mining, verified by the egrag evidence gate',
    problem:
      'Where egrag answers one narrow question, m3hungry needs the opposite: everything the ' +
      'literature says about a food or condition. The fact miner searches widely and returns an ' +
      'auditable fact sheet in which every fact is VERIFIED, CONTRADICTED or UNVERIFIED, with its ' +
      'PMID, quote and study design.',
    role: 'Sole engineer: design and implementation',
    decisions: [
      'A fact is kept only if its quote appears verbatim in the source text',
      'Each mined fact maps one-to-one onto an egrag evidence record, so egrag’s verifier and gate are reused with no changes',
      'Full text is used only when its license allows commercial use; otherwise only the abstract',
    ],
    highlights: [
      'Scope → entity resolution → discovery → licensing → extraction → verification → report',
      'FastAPI service with in-flight deduplication, TTL cache and cooperative cancellation; used by m3hungry',
      'Shared NCBI rate limiter and on-disk response cache',
    ],
    tags: ['python', 'fastapi', 'rag', 'fact-extraction'],
    links: [],
    design: {
      View: lazy(() => import('likec4:react/factminer').then((m) => ({ default: m.LikeC4View }))),
      views: [
        { id: 'index', name: 'System context', tagline: 'Clients, egrag, NCBI and vocabularies' },
        { id: 'factminer_containers', name: 'Containers', tagline: 'REST API, CLI, pipeline and cache' },
        { id: 'pipeline_components', name: 'Pipeline', tagline: 'Mining stages end to end' },
      ],
      defaultView: 'index',
    },
  },
]

/** Old project anchors that now live inside another project. */
export const SLUG_ALIASES: Record<string, string> = {
  'm3hungry-mobile': 'm3hungry',
}
