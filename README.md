# nikolis.github.io

Personal portfolio of projects, served at the root domain and built with
**React + Vite + [LikeC4](https://likec4.dev)**. The home page lists every
project; each project page has an overview and interactive C4 diagrams. Deployed for free to **GitHub Pages**.

🔗 Live: **https://nikolis.github.io/**

## Structure

- `/` — home: lists all projects.
- `/projects/:slug` — project overview + its diagrams (opens the project's default view).
- `/projects/:slug/:viewId` — deep link to a specific view of a project.

Routing uses `react-router-dom` (`BrowserRouter`). Because this is a user site at
the root, `base` is `'/'`. The build copies `dist/index.html` → `dist/404.html`
so deep links survive a hard refresh on GitHub Pages (SPA fallback).

## Stack

- **React + Vite** (`react-ts`) with `react-router-dom`.
- **LikeC4 Vite plugin** — imports `.c4` sources as virtual modules
  (`likec4:react/<project>`) with **HMR**; no pre-build / codegen step.
- **GitHub Actions → GitHub Pages** — every push to `main` builds and deploys.

## Develop

```bash
npm install
npm run dev       # the site itself, http://localhost:5173/ (edit .c4 → embedded views hot-reload)
npm run diagrams  # LikeC4 authoring studio, http://localhost:5173/ (full diagram browser, edit .c4 → instant reload)
npm run build     # type-check + build + SPA 404 fallback
npm run preview   # serve the production build
```

### Editing diagrams with instant visual feedback

Run `npm run diagrams` — this launches LikeC4's own live studio (`likec4 start diagrams`),
a rich diagram explorer for all views. Edit any file under `diagrams/` and the rendered
diagram updates immediately (hot reload), so you can author the model visually without
touching the React app. `npm run dev` also hot-reloads, but shows the diagrams as embedded
in the actual site.

## Project layout

```
diagrams/            one LikeC4 project per folder
  <dir>/likec4.config.json   { "name": "<project>" } → likec4:react/<project>
  <dir>/specification.likec4 element kinds / tags
  <dir>/model.likec4         the model
  <dir>/views.*              named views rendered by the app
src/
  projects.tsx       the project registry (overview text + views)
  App.tsx            top bar + routes
  pages/Home.tsx     lists all projects
  pages/Project.tsx  overview + sidebar + <LikeC4View viewId=… />
vite.config.ts       base: '/' + LikeC4VitePlugin
.github/workflows/   Pages deploy workflow
```

## Add a new project

1. Create `diagrams/<dir>/` with a `likec4.config.json` (`{ "name": "<project>" }`),
   a specification, a model and views (copy an existing folder as a starting point).
2. In `src/projects.tsx`, import `LikeC4View` from `likec4:react/<project>` and add an
   entry to `PROJECTS` (slug, overview text, tags, the views and a default view).
   It automatically appears on the home page and at `/projects/<slug>`.
