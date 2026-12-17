# QQLore Public Roadmap

This roadmap tracks upcoming architectural milestones and community-requested capabilities for **QQLore**. Priorities evolve based on maintainer bandwidth and community feedback — feel free to open a [Feature Request](https://github.com/Will-hxw/QQLore/issues/new?template=feature_request.yml) to propose or discuss items.

## Recently Completed (`v1.0.0`)

- Isolated 8-service TypeScript monorepo with `TSyringe` DI, `tRPC`, and Zod-validated configuration
- Three-tier knowledge distillation pipeline (`Message -> Event -> Topic`) with `AccumulativeSplitter` (LevelDB) and `TimeoutSplitter`
- Multimodal enrichment pipeline: asynchronous OCR + Vision image understanding and ASR audio transcription
- BGE-M3 semantic indexing, Multi-Query RAG Q&A, and LangGraph `StateGraph` agent (`rag_search` + guarded `sql_query`, SQLite checkpointer, SSE streaming trace)
- Deterministic `scoreV1` interest scoring and scheduled Half-Daily / Weekly / Monthly intelligence briefings
- Docker Compose deployment with optional bundled Ollama profile and visual configuration mode

## Near-Term Milestones

### Retrieval & Evaluation
- **Retrieval Benchmark Suite**: Reproducible offline evaluation harness measuring recall@K, citation faithfulness, and multi-hop corrective retrieval accuracy on synthetic multi-topic chat datasets.
- **URL & External Link Context Middleware**: Optional context-enrichment middleware that fetches and summarizes shared web links/articles referenced inside group discussions prior to topic distillation.
- **Fine-Grained Temporal & Group Vector Filtering**: Pre-filtered hybrid retrieval combining metadata constraints directly with vector candidate selection.

### Knowledge Graph & Analytics
- **Interactive Topic Evolution Timeline**: Visual timeline linking related topics across sessions and days, with direct drill-down from high-level digests to exact underlying message provenance.
- **Participant Activity & Interest Analytics**: Group participation leaderboards, activity heatmaps, and opt-in contributor discussion profiles generated strictly from local data.

## Medium-Term Milestones

### Connectors & Data Sources
- **Direct Message (C2C) Ingestion**: Extend `data-provider` and session slicing beyond group chats to support 1-on-1 direct message threads with isolated privacy controls.
- **Pluggable IM Provider Ecosystem**: Stabilize the `IIMProvider` SDK contract to make community adapters for additional messaging platforms (e.g., Discord, Telegram, Slack exports) straightforward to implement.

### Storage & Operations
- **Turnkey PostgreSQL & Qdrant Deployment Profiles**: First-class Docker Compose profiles and automated migration scripts for scaling beyond single-node embedded SQLite/`sqlite-vec` into dedicated PostgreSQL + Qdrant clusters.
- **Automated CI Verification**: GitHub Actions workflows for cross-package TypeScript checks, linting, schema validation, and unit/integration test suites on every PR.
