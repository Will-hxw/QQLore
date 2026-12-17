# `@qqlore/ai-model` — AI Model & Agentic Retrieval Service

Core intelligence microservice powering QQLore's knowledge distillation, hybrid vector indexing, RAG RPC, periodic report synthesis, interest scoring, and **LangGraph** autonomous agent execution.

## Responsibilities

- **Multimodal Enrichment** — Asynchronous OCR + Vision image understanding and ASR audio transcription with preprocessed context write-back.
- **Structured Topic Distillation** — Extracts structured, contributor-attributed topic units from sealed chat sessions with JSON repair and candidate model fallback.
- **Embedding & Vector Indexing** — Generates `bge-m3` (1024-dim) topic embeddings via Ollama with pre-indexing contributor anonymization and vector index lifecycle management (`Qdrant` / embedded `sqlite-vec`).
- **Agentic & Corrective Retrieval** — Executes a `LangGraph StateGraph` loop encapsulating semantic search (`rag_search`), read-only SQL filtering (`sql_query`), topic tracking, and summarization, backed by a SQLite checkpointer (`thread_id = conversationId`) and dual-layer `enabledTools` enforcement.
- **Interest Scoring & Intelligence Briefings** — Computes deterministic `scoreV1` ratings against positive/negative semantic profiles, LLM interest evaluation/email alerts, and scheduled Half-Daily / Weekly / Monthly reports with stable `[Topic N]` citation mapping.

## Key Technologies

- **LangGraph & LangChain** — Stateful tool-calling graph execution and LLM abstraction
- **LangGraph SQLite Checkpointer** — Persistent multi-turn thread memory and HITL foundation
- **BGE-M3 / Ollama** — 1024-dim semantic embedding generation
- **tRPC & TSyringe** — Typed RPC interface (`:7979`) and dependency injection
- **Zod** — Runtime input/output schema validation

## Directory Structure

```text
src/
├── agent-langgraph/  # LangGraph StateGraph executor, ToolCatalog & checkpointer
├── context/          # Prompt stores (stateless) & context builders (DB-aware)
│   ├── ctxBuilders/
│   └── prompts/
├── di/               # TSyringe container bindings
├── embedding/        # Embedding client & vector DB lifecycle management
├── generators/       # OpenAI-compatible text generation with retry & fallback
├── rag/              # Multi-Query rewriter & RAG RPC implementation
├── rpc/              # tRPC service entry points
├── services/         # Domain & notification services
├── tasks/            # Agenda workers (summarize, embedding, interest, reports, media)
└── utils/            # Anonymization & helper utilities
```

## Development Commands

```bash
# Build
pnpm run build

# Run in development mode
pnpm run dev

# Type check
npx tsc --noEmit
```

## Architecture Notes

- Consumes shared contracts, configuration, and DB access services from `common/` via `TSyringe`.
- Never run `pnpm install` inside this directory; manage dependencies from the monorepo root.
- See the root [README](../../README.md) and [Technical Whitepaper](../../docs/QQLore核心技术架构与数据流.md) for full system context.
