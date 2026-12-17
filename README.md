<div align="center">

<img src="./applications/webui-frontend/public/logo.webp" width="132" alt="QQLore Logo" />

<h1>QQLore</h1>

<p><strong>Ephemeral Chat Streams. Durable Traceable Knowledge.</strong></p>

<p>
  QQLore is an agentic retrieval and knowledge synthesis engine for instant messaging.<br />
  It distills fragmented, topic-interleaved group chats into versioned <strong>Message &rarr; Event &rarr; Topic</strong> knowledge structures—enabling hybrid recall, corrective multi-step reasoning, and verifiable citations across time.
</p>

<p>
  <a href="#quick-start">Quick Start</a> &nbsp;&middot;&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;&middot;&nbsp;
  <a href="#agentic-retrieval">Agentic Retrieval</a> &nbsp;&middot;&nbsp;
  <a href="#knowledge-pipeline">Knowledge Pipeline</a> &nbsp;&middot;&nbsp;
  <a href="#docker-deployment">Docker</a> &nbsp;&middot;&nbsp;
  <a href="#api-reference">API</a> &nbsp;&middot;&nbsp;
  <a href="./docs/README.md">Docs</a> &nbsp;&middot;&nbsp;
  <a href="./docs/ROADMAP.md">Roadmap</a> &nbsp;&middot;&nbsp;
  <a href="#contributing">Contributing</a>
</p>

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-0969da?style=flat" alt="License: MIT" /></a>
  <a href="https://github.com/Will-hxw/QQLore/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/version-1.0.0-2563eb?style=flat" alt="Version: 1.0.0" /></a>
  <a href="./.nvmrc"><img src="https://img.shields.io/badge/node-%3E%3D20.0.0-334155?style=flat" alt="Node.js >= 20.0.0" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%20x86__64%20%7C%20macOS%20ARM64%20%7C%20Docker-334155?style=flat" alt="Platform Support" />
  <img src="https://img.shields.io/badge/stack-TypeScript%20%C2%B7%20LangGraph%20%C2%B7%20BGE--M3-4f46e5?style=flat" alt="Stack: TypeScript, LangGraph, BGE-M3" />
</p>

<p>
  <strong>English</strong> &nbsp;|&nbsp; <a href="./README_zh.md">简体中文</a>
</p>

</div>

## Why QQLore

Instant messaging streams are inherently hostile to conventional search and naive RAG:

- **Fragmented & Colloquial** — Meaning is spread across short utterances, reply chains, screenshots, voice notes, and forwarded threads that lose all semantics when chunked by fixed token windows.
- **Topic-Interleaved** — Multiple discussions unfold concurrently within the same channel without explicit topic boundaries.
- **Cross-Temporal Blind Spots** — High-value insights are scattered across weeks and groups. Keyword matching misses semantic intent, while single-pass vector lookup fails at precise aggregation, temporal reasoning, and tracking how a topic evolves over time.

QQLore solves this with a dual-plane design: an **offline three-tier knowledge distillation pipeline** (`Message -> Event -> Topic`) paired with an **online Agentic & Corrective Retrieval engine** that combines hybrid dense/sparse recall, reranking, and structured querying into traceable, source-grounded answers.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Four-Stage Hybrid Retrieval</h3>
      <p>
        <strong>Query Planning &rarr; Hybrid Recall &rarr; Reranking &rarr; Context Assembly.</strong>
        Agents parse temporal, group, and topic constraints; execute parallel <strong>BM25</strong>, <strong>BGE-M3 dense &amp; sparse</strong> recall; fuse candidates with <strong>RRF</strong> and <strong>Reranker</strong> scoring; and cluster cross-temporal evidence along timelines and topics.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Corrective Agentic Reasoning</h3>
      <p>
        Semantic retrieval, structured SQL filtering, topic evolution tracking, and summarization are exposed as first-class <strong>LangGraph</strong> tools. Built-in <strong>evidence sufficiency checks</strong> trigger <strong>Corrective Retrieval</strong> whenever evidence is incomplete or conflicting, producing answers traceable back to source messages.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Three-Tier Knowledge System</h3>
      <p>
        Raw messages are normalized (including OCR/Vision and ASR), sliced into immutable event sessions, and distilled into versioned topic knowledge units—backed by relational metadata &amp; versioning (<strong>PostgreSQL</strong> / embedded SQLite) and hybrid vector indices (<strong>Qdrant</strong> / <code>sqlite-vec</code>).
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Briefings, Scoring &amp; Streaming UI</h3>
      <p>
        Deterministic interest scoring (<code>scoreV1</code>) ranks topics against positive/negative semantic profiles. Automated <strong>Half-Daily, Weekly, and Monthly intelligence reports</strong> and a React 18 SPA provide real-time SSE agent traces, interactive citation cards, and visual configuration.
      </p>
    </td>
  </tr>
</table>

---

## Architecture

QQLore is engineered as an isolated **TypeScript monorepo of independent microservices** communicating over strongly typed contracts (`tRPC`, REST/SSE, and MongoDB-backed `Agenda` jobs), with dependency injection managed via `TSyringe`.

<p align="center">
  <img src="./QQLore架构参考图.png" alt="QQLore System Architecture" width="92%" />
  <br />
  <em>QQLore layered architecture overview — from multi-source ingestion and preprocessing to AI knowledge distillation and serving.</em>
</p>

### Service Topology

| Service | Default Port | Responsibility |
| --- | --- | --- |
| `data-provider` | — | Host-side QQNT local database ingestion via SQLCipher/VFS extensions (`win_x86`, `mac_arm64`), recursive Protobuf unpacking, and cursor-based reconciliation |
| `preprocessing` | — | Message normalization, reply-chain resolution, multimodal text injection, and stateful session slicing (`AccumulativeSplitter` / `TimeoutSplitter`) |
| `ai-model` | `7979` | Multimodal enrichment (OCR/Vision, ASR), structured topic distillation, BGE-M3 embedding & indexing, interest scoring, report synthesis, RAG RPC, and LangGraph Agent execution |
| `orchestrator` | — | Serialized pipeline coordinator scheduling incremental ingestion, preprocessing, indexing, and periodic report generation via MongoDB Agenda |
| `webui-backend` | `3002` | Express 5 RESTful & SSE gateway with Zod schema validation, AI RPC forwarding, reading/bookmark state management, and visual config APIs |
| `webui-frontend` | `3011` | Self-contained React 18 + Vite + HeroUI SPA delivering topic feeds, intelligence reports, semantic search, Multi-Query RAG, and streaming Agent chat |
| `webui-forwarder` | — | Optional ngrok reverse-proxy tunnel manager for remote/mobile preview |
| `db-cli` | — | Interactive CLI utility for database inspection, migrations, and ad-hoc SQL queries |

---

## Agentic Retrieval

### Retrieval & Corrective Reasoning Loop

Rather than relying on a single static retrieval pass, QQLore pairs a four-stage hybrid retrieval pipeline with a **LangGraph `StateGraph`** execution loop that continuously validates evidence quality before synthesizing an answer.

```mermaid
flowchart TD
    Q["User Query"] --> Plan["1. Query Planning<br/>(Intent + Time / Group / Topic Constraints)"]
    Plan --> Choice{"Agent Tool Routing"}

    Choice -->|"Semantic / Thematic Discovery"| Hybrid["2. Parallel Hybrid Recall<br/>BM25 Lexical + BGE-M3 Dense / Sparse"]
    Choice -->|"Exact Counts / Filtering / Aggregation"| SQL["Structured SQL Filtering<br/>(Read-Only SELECT with Guardrails)"]
    Choice -->|"Cross-Window Evolution"| Track["Topic Tracking / Summarization Tools"]

    Hybrid --> Rank["3. RRF Fusion + Relevance Reranking"]
    Rank --> Context["4. Context Assembly<br/>(Timeline and Topic-Clustered Evidence)"]
    SQL --> Context
    Track --> Context

    Context --> Judge{"Evidence Sufficiency and<br/>Conflict Verification"}
    Judge -->|"Insufficient or Conflicting<br/>(within round budget)"| Rewrite["Corrective Retrieval<br/>(Rewrite Query / Adjust Constraints)"]
    Rewrite --> Choice
    Judge -->|"Sufficient Evidence"| Answer["Grounded Synthesis<br/>(Traceable Answers with Source Citations)"]
```

### Key Retrieval & Agent Mechanics

- **Constraint-Aware Query Planning** — Parses natural-language requests into structured temporal windows, group scopes, and semantic facets, supporting both multi-query expansion and complex constrained lookups.
- **Hybrid Recall, RRF & Reranking** — Executes parallel **BM25 lexical search** alongside **BGE-M3 dense (1024-dim) and sparse representations**, unifying exact entity matches with colloquial semantic equivalents via **Reciprocal Rank Fusion (RRF)** and neural **Reranker** scoring before assembling chronologically ordered evidence.
- **Corrective Retrieval & Tool Isolation** — Encapsulates semantic search, structured SQL filtering, topic tracking, and digest generation behind an explicit `AgentToolCatalog` with dual-layer `enabledTools` enforcement (hidden from model binding and blocked at runtime). When retrieved context is sparse or contradictory, the agent inspects the gap, rewrites its query or pivots between vector recall and SQL verification, and iterates until evidence is sufficient.
- **Dual-Layer Persistence & Streaming Observability** — Streams `token`, `tool_call`, `tool_result`, and `done` events over SSE (with heartbeats and abort propagation), while separating UI conversation history from the **LangGraph Checkpointer** (`thread_id = conversationId`) for reliable multi-turn reasoning.

### Online Knowledge Access Modes

QQLore exposes three complementary online access patterns over the same knowledge substrate:

| Dimension | Semantic Search | Multi-Query RAG Q&A | Autonomous Agent |
| --- | --- | --- | --- |
| **Primary Goal** | Rapid thematic recall & evidence browsing | Synthesized answers grounded in retrieved topics | Autonomous multi-step investigation & exact verification |
| **Query Planning** | Direct query embedding | LLM query expansion (original + multi-angle rewrites) | Dynamic planning, constraint extraction & corrective rewrites |
| **Retrieval Substrate** | Topic vector index (BGE-M3) | Multi-query parallel recall with deduplicated fusion | Hybrid RAG + read-only SQL over raw messages + topic tools |
| **Refinement Loop** | Single-pass ranked retrieval | Multi-query fusion & structured context injection | Iterative sufficiency check & Corrective Retrieval (`StateGraph`) |
| **Traceability** | Relevance-scored topic cards | Inline `[Topic N]` citations & interactive evidence cards | Live SSE tool-call trace, SQL rows & source-grounded citations |
| **Statefulness** | URL query parameters | Persistent Q&A history with pinning | LangGraph checkpointer + persistent conversation log |

---

## Knowledge Pipeline

### Three-Tier Knowledge Organization

QQLore avoids flat message indexing in favor of a versioned three-tier hierarchy that progressively compresses noise while preserving complete data lineage:

```text
  Tier 1: Message (Raw Fact)
    │  QQNT Protobuf / Reply Chains / OCR & Vision / Audio ASR
    ▼
  Tier 2: Event (Immutable Session Slice)
    │  AccumulativeSplitter (char/msg budget) or TimeoutSplitter (inactivity gap)
    ▼
  Tier 3: Topic (Structured Knowledge Unit)
       ├── Title, Contributors & Structured Digest
       ├── Dense & Sparse Embeddings (BGE-M3, 1024d) with Anonymized Entities
       ├── Deterministic Interest Score (scoreV1 ∈ [-1, 1])
       └── Lineage & Version Links (Half-Daily / Weekly / Monthly Reports)
```

### Offline Incremental Pipeline

The `orchestrator` drives an ordered, idempotent incremental pipeline on a configurable interval (default every 240 minutes over a rolling 24-hour window, complemented by cursor-based historical backfill):

```mermaid
sequenceDiagram
    participant O as Orchestrator
    participant J as Agenda (MongoDB)
    participant D as Data Provider
    participant P as Preprocessing
    participant A as AI Model Service
    participant S as Relational / Vector Stores

    O->>J: 1. ProvideData
    J->>D: Incremental QQNT sync + Protobuf decode
    D->>S: Idempotent message + media upsert

    O->>J: 2. ImageUnderstanding
    J->>A: Async OCR + Vision text extraction
    A->>S: Persist multimodal descriptions

    O->>J: 3. Preprocess
    J->>P: Session slicing + reply-context assembly
    P->>S: Assign immutable sessionId + formatted text

    O->>J: 4. AudioTranscription
    J->>A: ASR transcription + context write-back
    A->>S: Refresh preprocessed message text

    O->>J: 5. AISummarize
    J->>A: Structured topic extraction (with JSON repair + fallback)
    A->>S: Transactional topic + session state commit

    O->>J: 6. GenerateEmbedding + 7. InterestScore
    J->>A: BGE-M3 indexing + positive/negative scoreV1 rating
    A->>S: Sync dense/sparse vector index + interest scores
```

### Core Architectural Properties

- **Sealed-Session Immutability** — Once a `sessionId` enters the summarization lifecycle (`processing` &rarr; `success` / `empty`), splitters seal it against future appends so existing topics, vectors, and report citations never silently drift.
- **Storage & Indexing Layer** — Designed around relational entity, lineage, and version tracking (**PostgreSQL**; zero-setup local-first **SQLite WAL** default) paired with dense & sparse vector retrieval (**Qdrant**; embedded **`sqlite-vec`** local default), **LevelDB** for stateful window capacities, and **MongoDB Agenda** for cross-process job locks and heartbeats.
- **Deterministic Interest Ranking (`scoreV1`)** — Computes Top-5 cosine similarity contrast between anonymized topic embeddings and user-configured positive vs. negative interest profiles, scaled and clamped to `[-1, 1]` for predictable topic ranking and report filtering.
- **Scheduled Intelligence Briefings** — Independent scheduler synthesizes **Half-Daily**, rolling 7-day **Weekly**, and rolling 30-day **Monthly** briefings with strict factual grounding, activity analytics, and deterministic `[Topic N]` &rarr; `topicId` citation mapping.

---

## Quick Start

### Prerequisites

| Dependency | Requirement | Purpose |
| --- | --- | --- |
| **Node.js** | `>= 20.0.0` (baseline `v24.5.0` via `.nvmrc`; `v22 LTS` recommended if building native modules on Windows) | Runtime |
| **pnpm** | `10.15.0` | Monorepo package manager |
| **MongoDB** | `>= 7.0` | Cross-process job orchestration (`Agenda`) |
| **Ollama** | Latest | Local `bge-m3` embedding runtime |

> [!NOTE]
> `data-provider` natively supports **Windows x86_64** and **macOS Apple Silicon** (requires local QQNT desktop client). On Linux or environments without QQNT, you can skip `data-provider` and run the rest of the stack (`pnpm dev:webui`).

### 5-Step Setup

```bash
# 1. Clone the repository
git clone https://github.com/Will-hxw/QQLore.git
cd QQLore

# 2. Install dependencies from the monorepo root (never inside sub-packages)
pnpm install

# 3. Initialize configuration from template
cp QQLore_config.example.json QQLore_config.json
# Edit QQLore_config.json with your OpenAI-compatible LLM API key & group settings

# 4. Pull the BGE-M3 embedding model
ollama pull bge-m3

# 5. Launch all services
# Windows:
run.bat

# macOS / Linux:
bash run.sh
```

Once running:

- **WebUI**: [`http://localhost:3011`](http://localhost:3011)
- **Setup Diagnostics**: [`http://localhost:3002/api/setup-status`](http://localhost:3002/api/setup-status)

### Workspace Commands

| Command | Active Services | Use Case |
| --- | --- | --- |
| `pnpm dev:all` | All 6 core services | Full local development stack |
| `pnpm dev:backend` | `orchestrator`, `preprocessing`, `ai-model`, `data-provider`, `webui-backend` | Backend & pipeline development |
| `pnpm dev:webui` | `ai-model`, `webui-backend`, `webui-frontend` | Frontend, RAG & Agent development (skips `data-provider`) |
| `pnpm dev:config` | `webui-backend` (config mode), `webui-frontend` | Visual configuration editor |
| `pnpm dev:public-preview` | Full stack + static preview + ngrok tunnel | External / mobile demonstration |

> Every launch command except `pnpm dev:config` automatically verifies MongoDB reachability before starting services.

---

## Docker Deployment

QQLore ships with a multi-service `docker-compose.yml` covering MongoDB, `ai-model`, `preprocessing`, `orchestrator`, `webui-backend`, and an Nginx-served `webui-frontend` (with an optional `--profile ollama` container).

```bash
# 1. Copy the Docker configuration template
cp docker/config/QQLore_config.docker.example.json docker/config/QQLore_config.json

# 2. Set ai.models.<name>.apiKey and ai.defaultModelConfig.apiKey in the config file

# 3. Start the stack
docker compose up -d

# Optional: include the bundled Ollama container
docker compose --profile ollama up -d
docker exec -it QQLore-ollama ollama pull bge-m3
# Set "ollamaBaseURL": "http://ollama:11434" in docker/config/QQLore_config.json
```

Access the containerized WebUI at **`http://localhost:8080`** and the backend API at **`http://localhost:3002`**.

> [!IMPORTANT]
> **Host-Only Constraint for `data-provider`:** Because QQNT ingestion reads encrypted local desktop databases through platform-specific SQLite VFS plugins (`.dll` / `.dylib`), `data-provider` must run on the host machine rather than inside Docker. Bridge it to your containerized stack from the repository root:
>
> ```powershell
> $env:QQLore_CONFIG_PATH="D:\path\to\QQLore\docker\config\QQLore_config.json"
> $env:QQLore_MONGODB_URL="mongodb://localhost:27017/QQLore"
> pnpm --filter data-provider dev
> ```

<details>
<summary><strong>Container Topology & Persistent Volumes</strong></summary>

#### Containers

| Service | Container Name | Port |
| --- | --- | --- |
| MongoDB | `QQLore-mongo` | `27017` |
| AI Model | `QQLore-ai-model` | `7979` |
| WebUI Backend | `QQLore-webui-backend` | `3002` |
| WebUI Frontend (Nginx) | `QQLore-webui-frontend` | `8080` |
| Ollama (`--profile ollama`) | `QQLore-ollama` | `11434` |

#### Persistent Mounts

| Host Path | Container Path | Purpose |
| --- | --- | --- |
| `./docker/config/` | `/config` (read-only) | Configuration files |
| `./docker/data/` | `/app/data` | Databases, KV state & vector indices |
| `./docker/logs/` | `/app/logs` | Service logs |
| `./docker/volumes/mongo/` | `/data/db` | MongoDB Agenda storage |
| `./docker/volumes/ollama/` | `/root/.ollama` | Cached Ollama models |

</details>

---

## Configuration

All runtime settings are strictly validated at cold startup against the Zod schema in [`common/services/config/schemas/GlobalConfig.ts`](./common/services/config/schemas/GlobalConfig.ts). After copying `QQLore_config.example.json` to `QQLore_config.json`, you can either edit JSON directly or launch the visual editor with `pnpm dev:config`.

<details>
<summary><strong>1. LLM Providers (OpenAI &amp; OpenAI-Compatible APIs)</strong></summary>

QQLore works with **OpenAI** and any OpenAI-compatible provider (DeepSeek, Qwen/DashScope, GLM, MiMo, local vLLM, etc.), with candidate fallback ordering and rate-limit retry:

```json
{
  "ai": {
    "models": {
      "primary-model": {
        "apiKey": "sk-your-api-key-here",
        "baseURL": "https://api.openai.com/v1",
        "temperature": 0.7,
        "maxTokens": 100000,
        "reasoning": {
          "enabled": false,
          "effort": "minimal"
        }
      }
    },
    "defaultModelNames": ["primary-model"],
    "defaultModelConfig": {
      "apiKey": "sk-your-api-key-here",
      "baseURL": "https://api.openai.com/v1",
      "temperature": 0.7,
      "maxTokens": 100000,
      "reasoning": {
        "enabled": false,
        "effort": "minimal"
      }
    }
  }
}
```

Enable `reasoning.enabled` only when the target upstream model supports explicit reasoning parameters.

</details>

<details>
<summary><strong>2. Multimodal Enrichment (Optional OCR / Vision &amp; ASR)</strong></summary>

Disabled by default. When enabled, newly ingested images are processed asynchronously via OCR and a vision-language model into concise textual descriptions injected into the digest context (original image URLs and metadata are stored; raw binaries and base64 payloads are never persisted).

```json
{
  "ai": {
    "imageUnderstanding": {
      "enabled": false,
      "ocr": {
        "provider": "ocrspace",
        "apiKey": "replace-with-ocrspace-api-key",
        "endpoint": "https://api.ocr.space/parse/image",
        "language": "chs",
        "ocrEngine": 2,
        "scale": true,
        "detectOrientation": true,
        "isOverlayRequired": false,
        "maxImageBytes": 1048576
      },
      "vision": {
        "provider": "dashscope-openai-compatible",
        "apiKey": "replace-with-dashscope-api-key",
        "baseURL": "https://dashscope.aliyuncs.com/compatible-mode/v1",
        "modelName": "qwen3.6-flash-2026-04-16",
        "temperature": 0,
        "maxTokens": 2048
      },
      "maxImagesPerRun": 50,
      "retryCount": 2,
      "requestTimeoutMs": 30000,
      "processOnlyNewMessages": true
    }
  }
}
```

Audio voice messages can also be transcribed via `ai.audioTranscription` (configured in [`QQLore_config.example.json`](./QQLore_config.example.json)), automatically updating preprocessed session text upon completion.

</details>

<details>
<summary><strong>3. QQNT Data Source &amp; Group Splitters</strong></summary>

Configure `dataProviders.QQ` for automated ingestion from local QQNT databases:

```json
{
  "dataProviders": {
    "QQ": {
      "VFSExtPath": "./assets/sqlite_vfs_plugins/win_x86/sqlite_ext_ntqq_db.dll",
      "dbBasePath": "C:/Users/<username>/Documents/Tencent Files/<qq-id>/nt_qq/nt_db",
      "dbKey": "<database-key>",
      "dbPatch": { "enabled": false, "patchSQL": "" },
      "sourceReconcile": { "enabled": false, "batchSize": 50000 },
      "groupFile": { "includePathInMessageContent": true }
    }
  }
}
```

- **macOS Apple Silicon**: Set `VFSExtPath` to `./assets/sqlite_vfs_plugins/mac_arm64/libsqlite_ext_ntqq_db.dylib` and `dbBasePath` to `/Users/<username>/Library/Containers/com.tencent.qq/Data/Documents/nt_qq/nt_db`.
- **Database Key Acquisition**:
    - **Windows**: Run `QQDatabaseKey.exe` while logged into QQNT; re-login after it restarts QQ to obtain the key in `password.txt`.
    - **Other platforms**: Refer to [QQ Database Key Docs](https://docs.aaqwq.top/) and [qq-win-db-key](https://github.com/QQBackup/qq-win-db-key).
- **Group Configuration**: Map each tracked group under `groupConfigs`:

```json
{
  "groupConfigs": {
    "<group-id>": {
      "IM": "QQ",
      "groupName": "Engineering Discussions",
      "splitStrategy": "accumulative",
      "groupIntroduction": "Optional domain context injected into LLM prompts",
      "aiModels": ["primary-model"]
    }
  }
}
```

`splitStrategy` accepts `"accumulative"` (character/message budget persisted in LevelDB) or `"realtime"` (inactivity timeout gap).

</details>

<details>
<summary><strong>4. Environment Variables</strong></summary>

| Variable | Default | Description |
| --- | --- | --- |
| `QQLore_CONFIG_PATH` | `./QQLore_config.json` | Path to main configuration JSON |
| `QQLore_MONGODB_URL` | `mongodb://localhost:27017/QQLore` | MongoDB URI (takes precedence over `MONGODB_URL`) |
| `MONGODB_URL` | — | Fallback MongoDB connection URI |
| `QQLore_AI_RPC_BASE_URL` | `http://localhost:7979` | AI model tRPC service base URL |
| `CONFIG_PANEL_MODE` | `false` | Launch backend in visual config-panel mode |
| `CONFIG_PANEL_PORT` | `3002` | Backend port in config-panel mode |
| `VITE_CONFIG_PANEL_MODE` | `false` | Launch frontend in config-panel mode |
| `DEV_RUNNER_DEBUG` | `0` | Enable verbose dev-runner logs (`1` / `true`) |
| `QQLore_PUBLIC_TUNNEL_TARGET_HOST` | `127.0.0.1` | Target host for ngrok public tunnel |
| `QQLore_PUBLIC_TUNNEL_TARGET_PORT` | `3011` | Target port for ngrok public tunnel |
| `QQLore_NGROK_BIN` | — | Custom ngrok binary path (falls back to repo dependency, then `PATH`) |
| `QQLore_PUBLIC_PREVIEW_HOST` | `127.0.0.1` | Static public-preview server bind host |
| `QQLore_PUBLIC_PREVIEW_PORT` | `3012` | Static public-preview server bind port |
| `QQLore_WEBUI_BACKEND_HOST` | `127.0.0.1` | Backend host for public-preview proxy |
| `QQLore_WEBUI_BACKEND_PORT` | `3002` | Backend port for public-preview proxy |

</details>

---

## API Reference

The `webui-backend` service (default `:3002`) exposes Zod-validated REST and Server-Sent Events (SSE) endpoints.

<details>
<summary><strong>Core &amp; Configuration Endpoints</strong></summary>

#### Knowledge, Retrieval & Agent

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Service health check |
| `GET` | `/api/setup-status` | Pipeline & startup diagnostics |
| `GET` | `/api/group-details` | List configured groups and metadata |
| `GET` | `/api/chat-messages-by-group-id` | Query raw/preprocessed messages by group |
| `GET` | `/api/ai-digest-result-by-topic-id` | Fetch structured topic digest & provenance |
| `POST` | `/api/search` | Semantic topic vector search |
| `POST` | `/api/ask` | Multi-Query RAG Q&A with `[Topic N]` citations |
| `POST` | `/api/agent/ask` | Autonomous LangGraph Agent execution |
| `POST` | `/api/agent/ask/stream` | Streaming Agent execution over SSE (`token`, `tool_call`, `tool_result`, `done`) |
| `POST` | `/api/reports` | List Half-Daily / Weekly / Monthly intelligence briefings |
| `POST` | `/api/latest-topics` | Paginated topic feed with time, filter & `scoreV1` interest sorting |
| `POST` | `/api/topic/favorite/mark` | Toggle topic bookmark state |

#### Visual Configuration Panel

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/config/schema` | Retrieve JSON Schema generated from Zod config definitions |
| `GET` | `/api/config/current` | Inspect merged active configuration |
| `GET` / `POST` | `/api/config/base` | Read or update base configuration file |
| `GET` / `POST` | `/api/config/override` | Read or update local override configuration |
| `POST` | `/api/config/validate` | Dry-run schema validation against candidate config |

</details>

---

## Tech Stack & Project Structure

| Layer | Technologies |
| --- | --- |
| **Core Language & Monorepo** | TypeScript 5.9, Node.js, pnpm Workspaces, TSyringe DI, Zod |
| **Agent & Retrieval Engine** | LangGraph (`StateGraph` + Checkpointer), LangChain, BGE-M3 (Dense & Sparse, 1024d via Ollama), BM25, RRF & Reranking |
| **Storage & Indexing** | PostgreSQL / SQLite (`better-sqlite3`, WAL), Qdrant / `sqlite-vec`, LevelDB, MongoDB + Agenda |
| **Ingestion & Multimodal** | SQLCipher VFS Plugins, Protocol Buffers (`protobufjs`), OCR / Vision-Language Models, ASR |
| **Backend & RPC** | Express 5, tRPC, Server-Sent Events (SSE), Nodemailer |
| **Frontend** | React 18, Vite, HeroUI, Tailwind CSS 4, Framer Motion, ECharts |
| **Deployment** | Docker Compose, Nginx, ngrok |

<details>
<summary><strong>Monorepo Directory Layout</strong></summary>

```text
QQLore/
├── applications/
│   ├── ai-model/             # Embeddings, topic distillation, RAG RPC, LangGraph Agent, interest scoring, reports
│   ├── data-provider/        # QQNT SQLCipher/VFS adapter & Protobuf message parser (Win x86_64 / macOS ARM64)
│   ├── db-cli/               # Interactive database inspection & migration CLI
│   ├── orchestrator/         # Serialized pipeline & report scheduler (Agenda)
│   ├── preprocessing/        # Context formatting, reply resolution & session splitters
│   ├── webui-backend/        # Express 5 REST/SSE API & config-panel server
│   ├── webui-forwarder/      # Optional ngrok tunnel forwarder
│   └── webui-frontend/       # Self-contained React 18 SPA
├── common/                   # Shared contracts, TSyringe DI, tRPC definitions, Agenda utils, DB & config services
├── assets/                   # Platform-specific SQLite VFS plugins
├── docker/                   # Dockerfiles, Nginx config & Docker config templates
├── docs/                     # Source-level technical whitepaper & QQNT database analysis docs
├── scripts/                  # Monorepo dev runners, build tooling & CI checks
├── QQLore_config.example.json
├── docker-compose.yml
├── run.bat / run.sh
└── package.json
```

</details>

---

## Privacy, Security & Reliability

- **Local-First Ownership** — Chat databases, embeddings, checkpoints, and digests remain on your own infrastructure with zero mandatory vendor lock-in.
- **Credential Hygiene** — API keys, SMTP credentials, and database decryption keys live exclusively in git-ignored local config files or environment variables and are never exposed in plaintext in the frontend.
- **Anonymized Indexing** — Contributor nicknames inside topic digests are deterministically replaced with anonymized placeholders prior to vector embedding while keeping source attribution intact in relational records.
- **Guarded Agent Execution** — Agent SQL execution enforces read-only `SELECT` constraints, dangerous keyword filtering, and bounded result limits; tool catalogs enforce least-privilege exposure at both model-binding and execution time.
- **Schema-Enforced Boundaries** — Configuration files and HTTP/RPC payloads are strictly validated through shared Zod schemas before entering service execution.

For private vulnerability reporting and security scope details, see [`SECURITY.md`](./SECURITY.md).

<details>
<summary><strong>Troubleshooting &amp; Native Module Notes</strong></summary>

- **MongoDB Unreachable**: Start the local MongoDB service (`net start MongoDB` on Windows, `brew services start mongodb-community` on macOS, `sudo systemctl start mongod` on Linux) or point `QQLore_MONGODB_URL` to your instance.
- **Empty Semantic Search / RAG Results**: Ensure `ollama serve` is running and `bge-m3` is pulled (`ollama list` / `curl http://localhost:11434/api/tags`).
- **Port Conflicts**: Override default ports (`3011` frontend, `3002` backend, `7979` AI RPC) in `QQLore_config.json`.
- **Windows Native Build Failures (`better-sqlite3`, `@journeyapps/sqlcipher`, `sqlite3`)**:
    - Recommended toolchain: **Node.js 22 LTS** (if Node 24 triggers native compilation errors), `pnpm@10.15.0`, Python 3.11+, and Visual Studio Build Tools 2022 (*Desktop development with C++*, MSVC v143, Windows 10/11 SDK).
    - Always run `pnpm install` (and `pnpm rebuild better-sqlite3` or `pnpm approve-builds` if prompted) from the **monorepo root**, never inside a sub-package directory.

</details>

---

## Contributing

Contributions, architectural discussions, and pull requests are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) and [Code of Conduct](./CODE_OF_CONDUCT.md) before getting started.

1. Fork the repository and create a feature branch: `git checkout -b feat/your-feature`
2. Follow the monorepo dependency rule: add dependencies to the target package's `package.json`, then run `pnpm install` from the repository root.
3. Verify compilation before opening a PR (`pnpm run build` and `npx tsc --noEmit` in modified packages).
4. Commit using [Conventional Commits](https://www.conventionalcommits.org/): `git commit -m "feat(scope): concise summary"`
5. Push your branch and open a Pull Request.

Explore the [Documentation Hub](./docs/README.md), [Public Roadmap](./docs/ROADMAP.md), [Changelog](./CHANGELOG.md), and [Technical Architecture & Dataflow Whitepaper (ZH)](./docs/QQLore核心技术架构与数据流.md) for deeper context on QQLore's data model, state machines, and upcoming milestones.

---

## License

Released under the [MIT License](./LICENSE). &copy; 2025-present QQLore Contributors.
