# `@qqlore/webui-frontend` — React Web Interface

Self-contained React 18 Single-Page Application providing QQLore's interactive workspace for topic exploration, periodic intelligence briefings, semantic search, Multi-Query RAG Q&A, streaming Agent chat, and visual configuration.

## Capabilities

- **Latest Topics Feed** — Filter by time window, group, keyword, read/bookmark status, and sort by recency or deterministic interest score (`scoreV1`), with full URL state synchronization.
- **Intelligence Reports Center** — Browse Half-Daily, Weekly, and Monthly briefings with Markdown rendering, interactive `[Topic N]` citation highlights, citation heatmaps, and dual-layer report/topic bookmarking.
- **AI Search, RAG & Agent Workspace** — Switch seamlessly between pure Semantic Search, Multi-Query RAG Q&A, and Autonomous Agent chat with live SSE tool-call traces (`rag_search` / `sql_query`), token telemetry, and persistent conversation history.
- **Visual Configuration Panel** — Schema-driven editor backed by `webui-backend` Zod validation.
- **Responsive Light & Dark UI** — Compact mobile-friendly layout built with HeroUI, Tailwind CSS 4, Framer Motion, and ECharts.

## Key Technologies

- **React 18 + TypeScript + Vite** (default port `:3011`)
- **HeroUI & Tailwind CSS 4** — Component system and styling
- **ECharts** — Analytics and citation visualizations
- **React Router, Framer Motion & Lucide React**

## Directory Structure

```text
src/
├── components/    # Reusable UI components & topic citation cards
├── hooks/         # Custom React hooks
├── pages/         # Route views (latest-topics, reports, ai-chat, config, groups)
├── router/        # Client-side routing
├── utils/         # Frontend helpers
└── main.tsx       # SPA bootstrap entry
```

## Development Commands

> Always install dependencies from the **monorepo root** (`pnpm install`), never inside this directory.

```bash
# Start Vite dev server
pnpm dev

# Start dev server with mock data
pnpm dev:mock

# Production build
pnpm build

# Preview production build
pnpm preview

# Lint & type check
pnpm lint
npx tsc --noEmit
```

## Architecture Notes

- **Strictly Self-Contained** — Never imports from `common/` or other services under `applications/`.
- Communicates exclusively with `webui-backend` over HTTP/REST and SSE.
- Mirrors user filters, active views, and search parameters into URL state for shareable, reload-safe navigation.
