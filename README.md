# nikolis.github.io

Personal portfolio and living **architecture archive**, served at the root domain
and built with **React + Vite + [LikeC4](https://likec4.dev)**. A landing page
introduces the work and links into an interactive archive of reference
architectures. Deployed for free to **GitHub Pages**.

🔗 Live: **https://nikolis.github.io/**

## Structure

- `/` — landing / portfolio home page.
- `/archive` — interactive LikeC4 diagram browser (defaults to the landscape).
- `/archive/:viewId` — deep link to a specific architecture (`pipeline`, `cluster`, …).

Routing uses `react-router-dom` (`BrowserRouter`). Because this is a user site at
the root, `base` is `'/'`. The build copies `dist/index.html` → `dist/404.html`
so deep links survive a hard refresh on GitHub Pages (SPA fallback).

## Stack

- **React + Vite** (`react-ts`) with `react-router-dom`.
- **LikeC4 Vite plugin** — imports `.c4` sources as virtual modules
  (`likec4:react`) with **HMR**; no pre-build / codegen step.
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
diagrams/            LikeC4 sources (the archive content)
  specification.c4     shared element kinds / tags
  model.c4             the reference architectures (one `system` each)
  views.c4             named views rendered by the app
src/
  archive.ts         shared list of archived architectures
  App.tsx            top bar + routes
  pages/Home.tsx     landing page (links into the archive)
  pages/Archive.tsx  sidebar + <LikeC4View viewId=… />
vite.config.ts       base: '/' + LikeC4VitePlugin
.github/workflows/   Pages deploy workflow
```

## Add a new reference architecture

1. Add a `system` (with its containers/relationships) to `diagrams/model.c4`.
2. Add a `view <id> of <system>` to `diagrams/views.c4`.
3. Add an entry `{ id: '<id>', name, tagline }` to `ARCHIVE` in `src/archive.ts`.
   It automatically appears on the home page and at `/archive/<id>`.
