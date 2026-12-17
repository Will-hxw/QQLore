# `@qqlore/webui-backend` — REST & SSE API Gateway

Express 5 backend service serving QQLore's WebUI frontend over HTTP/REST and Server-Sent Events (SSE), mediating AI RPC calls, user reading state, and visual configuration management.

## Responsibilities

- **Knowledge & Retrieval API** — Exposes Zod-validated endpoints for latest topics (`scoreV1` interest sorting, filters, pagination), group/message lookups, semantic search, Multi-Query RAG Q&A, and intelligence reports.
- **Streaming Agent Gateway (SSE)** — Proxies `LangGraph` agent executions from `ai-model` (`tRPC`), streaming real-time `token`, `tool_call`, `tool_result`, `done`, and `error` events with 15-second heartbeats, per-conversation concurrency locking, and client abort propagation.
- **Decoupled User State** — Manages topic/report read & bookmark state and persistent RAG Q&A history without mutating underlying distilled knowledge.
- **Visual Configuration Mode** — Dedicated `configPanelIndex` mode serving JSON Schema generation, live config inspection, base/override read-write, and dry-run Zod validation.

## Key Technologies

- **Express 5** — HTTP & SSE server (default port `:3002`)
- **Zod** — Strict request/response validation (`src/schemas`)
- **tRPC Client** — Typed communication with `ai-model` (`:7979`)
- **TSyringe** — Dependency injection over `common/services`

## Development Commands

```bash
# Build
pnpm run build

# Run main API server
pnpm run dev

# Run in visual config-panel mode
pnpm run dev:config-panel

# Type check
npx tsc --noEmit
```

## Architecture Notes

- Communicates with `webui-frontend` exclusively via HTTP/REST and SSE (no tRPC exposed to the browser).
- All endpoints validate parameters through schemas under `src/schemas`.
- See the root [README](../../README.md#api-reference) for the complete endpoint table.
