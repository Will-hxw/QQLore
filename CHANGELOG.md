# Changelog

All notable changes to **QQLore** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-17

### Added

- **Core Monorepo Architecture**: Eight isolated TypeScript microservices (`data-provider`, `preprocessing`, `ai-model`, `orchestrator`, `webui-backend`, `webui-frontend`, `webui-forwarder`, `db-cli`) sharing contracts, DI container (`TSyringe`), configuration schemas (`Zod`), and `tRPC` interfaces via `common/`.
- **Three-Tier Knowledge Pipeline**: Incremental ingestion from QQNT local databases (Windows x86_64 & macOS Apple Silicon via SQLCipher VFS plugins + recursive Protobuf decoding), stateful session slicing (`AccumulativeSplitter` with LevelDB & `TimeoutSplitter`) with sealed-session immutability, and structured LLM topic distillation.
- **Multimodal Enrichment**: Optional asynchronous OCR + Vision image understanding and ASR audio transcription with context write-back into preprocessed sessions.
- **Agentic & Corrective Retrieval**: BGE-M3 semantic indexing, Multi-Query RAG Q&A with `[Topic N]` citations, and a LangGraph `StateGraph` agent orchestrating `rag_search`, guarded read-only `sql_query`, SSE streaming tool-call traces, and persistent SQLite checkpointer state.
- **Interest Scoring & Periodic Briefings**: Deterministic `scoreV1` interest scoring against configurable positive/negative semantic profiles and scheduled Half-Daily, rolling 7-day Weekly, and rolling 30-day Monthly intelligence reports.
- **WebUI & Visual Configuration**: Self-contained React 18 + Vite + HeroUI + ECharts SPA with dark/light modes, URL-synchronized filters, streaming Agent chat, and dedicated `pnpm dev:config` schema-driven configuration editor.
- **Containerized Deployment**: Multi-service `docker-compose.yml` with Nginx frontend serving, optional `--profile ollama` container, persistent volume mounts, and host-side `data-provider` bridging.
- **Open-Source Governance & Brand Identity**: Bilingual documentation (`README.md`, `README_zh.md`, `docs/README.md`, `docs/ROADMAP.md`), all-English sub-package READMEs, `SECURITY.md` with GitHub Private Vulnerability Reporting, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, GitHub YAML Issue Forms, PR template, and refreshed snow-white Arctic Kitsune mascot assets.

[1.0.0]: https://github.com/Will-hxw/QQLore/releases/tag/v1.0.0
