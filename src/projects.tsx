import type { ComponentType } from 'react'
// Each project is its own LikeC4 project (diagrams/<dir>/likec4.config.json
// "name" → likec4:react/<name>), so its model stays isolated. Projects without
// a diagram simply omit `design`; the home page then shows only the overview.
import { LikeC4View as M3HungryView } from 'likec4:react/m3hungry'
import { LikeC4View as BeamScopeView } from 'likec4:react/beamscope'
import { LikeC4View as FactMinerView } from 'likec4:react/factminer'
import { LikeC4View as EgragView } from 'likec4:react/egrag'

type ViewProps = {
  viewId: string
  pannable?: boolean
  zoomable?: boolean
  controls?: boolean
  background?: 'dots' | 'lines' | 'cross' | 'transparent' | 'solid'
}

export type ProjectView = { id: string; name: string; tagline: string }

export type Project = {
  slug: string
  name: string
  tagline: string
  summary: string
  highlights: string[]
  tags: string[]
  /** The project's C4 design, if it has one. */
  design?: {
    View: ComponentType<ViewProps>
    views: ProjectView[]
    /** View shown first when the design is opened. */
    defaultView: string
  }
}

// Add an entry to `views` whenever you declare a new `view` in that project.
const M3HUNGRY_VIEWS: ProjectView[] = [
  { id: 'index', name: 'System context', tagline: 'Actors and the external systems around m3hungry' },
  { id: 'mehungry_containers', name: 'Containers', tagline: 'Umbrella apps, database and the mobile client' },
  { id: 'core_components', name: 'Backend core', tagline: 'Contexts, AI agents and Oban pipelines' },
  { id: 'mobile_components', name: 'Mobile app', tagline: 'Screens, offline layer, API and realtime clients' },
]

export const PROJECTS: Project[] = [
  {
    slug: 'm3hungry',
    name: 'm3hungry — platform backend',
    tagline: 'A nutritionist-led nutrition platform on USDA food data, built as an Elixir/Phoenix umbrella',
    summary:
      'm3hungry connects people who need to watch their diet with professional nutritionists. ' +
      'Nutritionists get indexable public profiles and a workspace for clients, appointments and ' +
      'AI-drafted meal plans; everyone gets USDA-backed recipes, meal plans, shopping baskets and ' +
      'social features — on the web through LiveView and on mobile through a JSON API.',
    highlights: [
      'Umbrella of a core domain app, a Phoenix/LiveView web app and a seasonality bounded context',
      'Tool-use AI agents generate recipes and meal plans; a nightly bot drafts posts for admin review',
      'Oban pipelines import USDA data, crawl PubMed and mine cited facts via biomed-fact-miner',
      'Postgres with pgvector on Supabase; clustered on Fly.io; PromEx + Prometheus/Grafana + BeamScope',
    ],
    tags: ['elixir', 'phoenix-liveview', 'nutrition', 'ai-agents'],
    design: {
      View: M3HungryView,
      views: M3HUNGRY_VIEWS,
      defaultView: 'index',
    },
  },
  {
    slug: 'm3hungry-mobile',
    name: 'm3hungry — mobile app',
    tagline: 'Offline-capable React Native client for the m3hungry nutrition and recipe platform',
    summary:
      'An Expo + TypeScript app for iOS and Android: a social recipe feed, weekly meal planning ' +
      '(including AI plans), shopping baskets, food and diet discovery, a progress journal and a ' +
      'nutritionist directory. Previously viewed data stays readable offline, and a curated set of ' +
      'writes is queued and replayed on reconnect.',
    highlights: [
      'Versioned REST API plus Phoenix Channels websockets for live feed, recipe and meal-plan updates',
      'TanStack Query with a persisted cache and a write outbox replayed oldest-first on reconnect',
      'On-device barcode scanning and ML Kit OCR for nutrition labels and paper shopping lists',
      'EAS Build/Submit/Updates for Android, Codemagic for iOS; English and Greek',
    ],
    tags: ['react-native', 'expo', 'typescript', 'offline-first'],
    design: {
      View: M3HungryView,
      views: M3HUNGRY_VIEWS,
      defaultView: 'mobile_components',
    },
  },
  {
    slug: 'beamscope',
    name: 'BeamScope',
    tagline: 'A BEAM-native observability runtime for Elixir/OTP',
    summary:
      'A library that runs inside every node of an Elixir cluster and keeps a live, queryable model ' +
      'of the whole cluster — VM, schedulers, top processes, ETS tables, mailboxes, Phoenix requests, ' +
      'LiveView and Oban jobs. Nodes gossip small versioned snapshots over Phoenix.PubSub, so there is ' +
      'no central aggregator. It complements Prometheus/Grafana rather than replacing them.',
    highlights: [
      'Pluggable domain providers fed by :telemetry and :telemetry_poller',
      'Per-provider aggregators fold events into ETS and emit snapshots on each tick',
      'Every node holds an ETS replica of the cluster state, merged from peer snapshots',
      'Prometheus /metrics and a self-refreshing HTML dashboard via a mountable Plug router',
    ],
    tags: ['elixir', 'observability', 'distributed-systems', 'otp'],
    design: {
      View: BeamScopeView,
      views: [
        { id: 'index', name: 'System context', tagline: 'Host app, peers, Prometheus and developers' },
        { id: 'beamscope_containers', name: 'Containers', tagline: 'Runtime, HTTP endpoint and gossip topic' },
        { id: 'runtime_components', name: 'Runtime', tagline: 'Providers → aggregators → ClusterState' },
      ],
      defaultView: 'index',
    },
  },
  {
    slug: 'egrag',
    name: 'egrag — evidence-grounded biomedical RAG',
    tagline: 'Biomedical question answering that only answers when it has evidence',
    summary:
      'A question-answering pipeline over PubMed/PMC literature. An LLM drafts using only the ' +
      'retrieved passages, every claim is checked against the structured effect extracted from its ' +
      'cited study, and a separate deterministic gate decides whether the answer is released — ' +
      'otherwise the system abstains with a specific, machine-readable reason.',
    highlights: [
      'LangGraph state machine: triage → plan → retrieve → extract → appraise → draft → verify → gate',
      'Structured effects per study (direction, measure, CI, population) and GRADE-style appraisal',
      'Gate rules R1–R9 run over structured records only — no LLM in the release decision',
      'One LLM seam with schema-constrained JSON; Ollama locally or DeepSeek hosted',
    ],
    tags: ['rag', 'biomedical', 'llm-safety', 'langgraph'],
    design: {
      View: EgragView,
      views: [
        { id: 'index', name: 'System context', tagline: 'Researchers, literature sources and LLM backends' },
        { id: 'egrag_containers', name: 'Containers', tagline: 'Pipeline, CLI runners and sufficiency policy' },
        { id: 'pipeline_components', name: 'Pipeline', tagline: 'Every stage from triage to the gate' },
      ],
      defaultView: 'index',
    },
  },
  {
    slug: 'biomed-fact-miner',
    name: 'biomed-fact-miner',
    tagline: 'Recall-first biomedical fact mining, verified by the egrag evidence gate',
    summary:
      'Given a broad query — "all the facts about acerola" — it searches PubMed/PMC widely, extracts ' +
      'atomic facts, keeps only those whose quote appears verbatim in the source, and runs each through ' +
      'egrag’s verifier and deterministic gate. The output is an auditable fact sheet where every fact ' +
      'is VERIFIED, CONTRADICTED or UNVERIFIED, with its PMID, quote, span and study design.',
    highlights: [
      'Scope → entity resolution → discovery → licensing → extraction → verification → report',
      'Commercial-license filter: full text only when the license allows, otherwise abstract only',
      'FastAPI service with in-flight dedup, TTL cache and cooperative cancel; used by m3hungry',
      'Shared NCBI rate limiter and on-disk response cache',
    ],
    tags: ['rag', 'biomedical', 'fact-extraction', 'llm'],
    design: {
      View: FactMinerView,
      views: [
        { id: 'index', name: 'System context', tagline: 'Clients, egrag, NCBI and vocabularies' },
        { id: 'factminer_containers', name: 'Containers', tagline: 'REST API, CLI, pipeline and cache' },
        { id: 'pipeline_components', name: 'Pipeline', tagline: 'Mining stages end to end' },
      ],
      defaultView: 'index',
    },
  },
]
